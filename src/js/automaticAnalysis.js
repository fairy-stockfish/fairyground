import * as analysisutil from "./analysisUtil.js";

function AnalysisResult(Statistics, Name, DisplayAdvancedStatistics) {
  if (
    !(Statistics instanceof analysisutil.AnalysisStatistics) ||
    typeof Name != "string" ||
    typeof DisplayAdvancedStatistics != "boolean"
  ) {
    throw TypeError();
  }
  function display(number, total_moves) {
    if (number != number || number == null) {
      return total_moves ? "(Dead drawn or mate in N, not computed)" : "N/A";
    }
    return number;
  }
  let comment = `Automatic Analysis Result of ${Name}:\n`;
  comment += `Best moves: ${Statistics.BestMoves}\n`;
  comment += `Suboptimal moves: ${Statistics.SuboptimalMoves}\n`;
  comment += `Acceptable moves: ${Statistics.AcceptableMoves}\n`;
  comment += `Inaccuracies: ${Statistics.Inaccuracies}\n`;
  comment += `Mistakes: ${Statistics.Mistakes}\n`;
  comment += `Blunders: ${Statistics.Blunders}\n`;
  if (DisplayAdvancedStatistics) {
    comment += `--- Advanced Statistics ---\n`;
    comment += `Accuracy: ${display(Statistics.Accuracy * 100, Statistics.TotalMoves)}\n`;
    comment += `Average centipawn loss: ${display(Statistics.CentipawnLoss, Statistics.TotalMoves)}\n`;
    comment += `Average centipawn loss on blunders: ${display(Statistics.CentipawnLossOnBlunders)}\n`;
    comment += `Average centipawn loss on mistakes: ${display(Statistics.CentipawnLossOnMistakes)}\n`;
    comment += `Average centipawn loss on inaccuracies: ${display(Statistics.CentipawnLossOnInaccuracies)}\n`;
    comment += `Average expectation loss (Stockfish Win-Draw-Loss model): ${display(Statistics.ExpectationLossStockfish)}\n`;
    comment += `Average equal weighted expectation loss (Lichess Win-Draw-Loss model): ${display(Statistics.EqualWeightedExpectationLossLichessModel)}\n`;
    // comment += `Win rate loss mean: ${display(Statistics.WinRateLossMean)}\n`;
    // comment += `Win rate loss deviation (standard): ${display(Statistics.WinRateLossDeviation)}\n`;
    // comment += `Win rate loss skewness: ${display(Statistics.WinRateLossSkewness)}\n`;
    // comment += `Win rate loss kurtosis (excess): ${display(Statistics.WinRateLossExcessKurtosis)}\n`;
  }
  return comment;
}

// this.OnNextMoveAnalysisStartedCallback: function (eval_string: string | null, symbol_to_set: string | null, comment_text_after: string | null, best_moves: string | null, next_position_moves: string | null) -> void
export class AutomaticAnalysisHandler {
  constructor(
    TimePerMoveMilliseconds,
    InitialMover,
    MovesToAnalyze,
    AnalyzeOnMover,
    OnNextMoveAnalysisStartedCallback,
    UCIMoveToSanMoveCallback,
    OnAnalysisFinishedCallback,
  ) {
    if (
      typeof TimePerMoveMilliseconds != "number" ||
      typeof InitialMover != "string" ||
      !(MovesToAnalyze instanceof Array) ||
      typeof AnalyzeOnMover != "string" ||
      typeof OnNextMoveAnalysisStartedCallback != "function" ||
      typeof UCIMoveToSanMoveCallback != "function" ||
      typeof OnAnalysisFinishedCallback != "function"
    ) {
      throw TypeError();
    }
    this.TimePerMoveMilliseconds = TimePerMoveMilliseconds;
    this.MovesToAnalyze = MovesToAnalyze.filter(
      (value) => typeof value == "string",
    );
    this.InitialMover = InitialMover;
    this.CurrentMoveIndex = 0;
    this.PreviousEvaluation = { number: 0, is_mate: false, pv: "" };
    this.CurrentEvaluation = { number: 0, is_mate: false, pv: "" };
    this.OnNextMoveAnalysisStartedCallback = OnNextMoveAnalysisStartedCallback;
    this.UCIMoveToSanMoveCallback = UCIMoveToSanMoveCallback;
    this.OnAnalysisFinishedCallback = OnAnalysisFinishedCallback;
    this.Timer = null;
    this.AnalyzeOnMover = AnalyzeOnMover;
    this.AnnotateAllMoves = false;
    this.FinalMoveBoardResult = "*";
    this.AddAdvancedAnalysisStatistics = true;
    this._OnSingleMoveAnalysisFinished =
      this.OnSingleMoveAnalysisFinished.bind(this);
    this.StartTimeDelay = 100;
    this.FirstMoverStatistics = new analysisutil.AnalysisStatistics();
    this.SecondMoverStatistics = new analysisutil.AnalysisStatistics();
  }

  StartAnalysis() {
    const is_final_move_and_skipped =
      this.CurrentMoveIndex == this.MovesToAnalyze.length &&
      this.FinalMoveBoardResult != "*";
    this.Timer = setTimeout(
      this._OnSingleMoveAnalysisFinished,
      (is_final_move_and_skipped ? 0 : this.TimePerMoveMilliseconds) +
        this.StartTimeDelay,
    );
  }

  StopAnalysis() {
    if (this.Timer) {
      clearTimeout(this.Timer);
      this.Timer = null;
    }
  }

  OnEngineEvaluationMessage(
    EvaluationNumber,
    IsMate,
    PrincipalVariationUCIMoves,
  ) {
    if (
      typeof EvaluationNumber != "number" ||
      typeof IsMate != "boolean" ||
      typeof PrincipalVariationUCIMoves != "string"
    ) {
      throw TypeError();
    }
    this.CurrentEvaluation.number = EvaluationNumber;
    this.CurrentEvaluation.is_mate = IsMate;
    this.CurrentEvaluation.pv = PrincipalVariationUCIMoves;
  }

  OnSingleMoveAnalysisFinished() {
    function text_style(type) {
      if (type == 0) {
        // Blunder
        return "[%css color: var(--disastrous-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--disastrous-move-color); padding-left: 3px;][%mcss color: var(--disastrous-move-color);]";
      } else if (type == 1) {
        // Mistake
        return "[%css color: var(--bad-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--bad-move-color); padding-left: 3px;][%mcss color: var(--bad-move-color);]";
      } else if (type == 2) {
        // Inaccuracy
        return "[%css color: var(--dubious-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--dubious-move-color); padding-left: 3px;][%mcss color: var(--dubious-move-color);]";
      } else if (type == 3) {
        // Interesting
        return "[%css color: var(--interesting-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--interesting-move-color); padding-left: 3px;][%mcss color: var(--interesting-move-color);]";
      } else if (type == 4) {
        // Good
        return "[%css color: var(--good-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--good-move-color); padding-left: 3px;][%mcss color: var(--good-move-color);]";
      } else if (type == 5) {
        // Brilliant
        return "[%css color: var(--brilliant-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--brilliant-move-color); padding-left: 3px;][%mcss color: var(--brilliant-move-color);]";
      } else if (type == 6) {
        // Best move
        return "[%css color: var(--best-move-color); font-weight: bold; font-style: normal; border-left: 5px solid var(--best-move-color); padding-left: 3px;][%mcss color: var(--best-move-color);]";
      } else {
        return "";
      }
    }
    function move_annotation(best_move, is_first_mover) {
      return `[%cml ${is_first_mover ? 0 : 1}B${best_move}]`;
    }
    // current_mover_is_first_mover refers to the player to move currently, not the player made the move previously
    const current_mover_is_first_mover =
      ((this.InitialMover == "white" ? 0 : 1) + this.CurrentMoveIndex) % 2 == 0;
    const annotate_previous_move =
      (this.AnalyzeOnMover == "white" && !current_mover_is_first_mover) ||
      (this.AnalyzeOnMover == "black" && current_mover_is_first_mover) ||
      this.AnalyzeOnMover == "both";
    const better_side_is_first_mover = this.CurrentEvaluation.number > 0;
    const previous_moves =
      this.CurrentMoveIndex == 0
        ? ""
        : this.MovesToAnalyze.slice(0, this.CurrentMoveIndex - 1).join(" ");
    const pv_best_move = this.PreviousEvaluation.pv.trim().split(" ")[0];
    const current_move =
      this.CurrentMoveIndex == 0
        ? ""
        : this.MovesToAnalyze[this.CurrentMoveIndex - 1];
    const skip_final_move =
      this.CurrentMoveIndex == this.MovesToAnalyze.length - 1 &&
      this.FinalMoveBoardResult != "*";
    const is_final_move_and_skipped =
      this.CurrentMoveIndex == this.MovesToAnalyze.length &&
      this.FinalMoveBoardResult != "*";
    if (is_final_move_and_skipped) {
      if (this.FinalMoveBoardResult == "1/2-1/2") {
        this.OnEngineEvaluationMessage(0, false, "");
        console.log(
          this.CurrentEvaluation.number,
          this.CurrentEvaluation.is_mate,
        );
      } else if (this.FinalMoveBoardResult == "1-0") {
        this.OnEngineEvaluationMessage(+0, true, "");
        console.log(
          this.CurrentEvaluation.number,
          this.CurrentEvaluation.is_mate,
        );
      } else if (this.FinalMoveBoardResult == "0-1") {
        this.OnEngineEvaluationMessage(-0, true, "");
        console.log(
          this.CurrentEvaluation.number,
          this.CurrentEvaluation.is_mate,
        );
      }
    }
    if (this.CurrentMoveIndex <= this.MovesToAnalyze.length) {
      let move_eval;
      const next_position_moves =
        this.CurrentMoveIndex < this.MovesToAnalyze.length
          ? this.MovesToAnalyze.slice(0, this.CurrentMoveIndex + 1).join(" ")
          : null;
      if (this.CurrentMoveIndex != 0) {
        if (!current_mover_is_first_mover) {
          move_eval = this.FirstMoverStatistics.PushEvaluation(
            this.PreviousEvaluation.number,
            this.PreviousEvaluation.is_mate,
            this.CurrentEvaluation.number,
            this.CurrentEvaluation.is_mate,
            true,
            current_move == pv_best_move,
          );
        } else {
          move_eval = this.SecondMoverStatistics.PushEvaluation(
            this.PreviousEvaluation.number,
            this.PreviousEvaluation.is_mate,
            this.CurrentEvaluation.number,
            this.CurrentEvaluation.is_mate,
            false,
            current_move == pv_best_move,
          );
        }
      }
      if (this.CurrentMoveIndex == 0 || !annotate_previous_move) {
        this.OnNextMoveAnalysisStartedCallback(
          analysisutil.EvaluationToString(
            this.CurrentEvaluation.number,
            this.CurrentEvaluation.is_mate,
          ),
          null,
          null,
          null,
          next_position_moves,
        );
      } else if (move_eval == "bestmove") {
        this.OnNextMoveAnalysisStartedCallback(
          analysisutil.EvaluationToString(
            this.CurrentEvaluation.number,
            this.CurrentEvaluation.is_mate,
          ),
          this.AnnotateAllMoves ? "★" : null,
          this.AnnotateAllMoves
            ? `${text_style(6)}Best move. (Same with engine's best move)`
            : null,
          null,
          next_position_moves,
        );
      } else {
        const previous_evaluation = analysisutil.EvaluationToString(
          this.PreviousEvaluation.number,
          this.PreviousEvaluation.is_mate,
        );
        const current_evaluation = analysisutil.EvaluationToString(
          this.CurrentEvaluation.number,
          this.CurrentEvaluation.is_mate,
        );
        if (move_eval == "blunder") {
          this.OnNextMoveAnalysisStartedCallback(
            current_evaluation,
            "??",
            `${move_annotation(pv_best_move, !current_mover_is_first_mover)}${text_style(0)}Blunder. ${this.UCIMoveToSanMoveCallback(pv_best_move, previous_moves)} is the best move. (Evaluation: ${previous_evaluation} → ${current_evaluation})`,
            this.PreviousEvaluation.pv,
            next_position_moves,
          );
        } else if (move_eval == "mistake") {
          this.OnNextMoveAnalysisStartedCallback(
            current_evaluation,
            "?",
            `${move_annotation(pv_best_move, !current_mover_is_first_mover)}${text_style(1)}Mistake. ${this.UCIMoveToSanMoveCallback(pv_best_move, previous_moves)} is the best move. (Evaluation: ${previous_evaluation} → ${current_evaluation})`,
            this.PreviousEvaluation.pv,
            next_position_moves,
          );
        } else if (move_eval == "inaccuracy") {
          this.OnNextMoveAnalysisStartedCallback(
            current_evaluation,
            "?!",
            `${move_annotation(pv_best_move, !current_mover_is_first_mover)}${text_style(2)}Inaccuracy. ${this.UCIMoveToSanMoveCallback(pv_best_move, previous_moves)} is the best move. (Evaluation: ${previous_evaluation} → ${current_evaluation})`,
            this.PreviousEvaluation.pv,
            next_position_moves,
          );
        } else {
          let symbol = null;
          let comment = null;
          let pv = null;
          if (
            !this.PreviousEvaluation.is_mate &&
            this.CurrentEvaluation.is_mate &&
            better_side_is_first_mover == current_mover_is_first_mover
          ) {
            comment = `Checkmate is now inevitable for ${better_side_is_first_mover ? "second" : "first"} mover. ${this.UCIMoveToSanMoveCallback(pv_best_move, previous_moves)} is the best move. (Evaluation: ${previous_evaluation} → ${current_evaluation})`;
            pv = this.PreviousEvaluation.pv;
          }
          if (this.AnnotateAllMoves) {
            if (move_eval == "acceptable") {
              symbol = "✔";
            } else if (move_eval == "suboptimal") {
              symbol = "✦";
            }
          }
          this.OnNextMoveAnalysisStartedCallback(
            current_evaluation,
            symbol,
            comment,
            pv,
            next_position_moves,
          );
        }
      }
      if (next_position_moves) {
        this.PreviousEvaluation.number = this.CurrentEvaluation.number;
        this.PreviousEvaluation.is_mate = this.CurrentEvaluation.is_mate;
        this.PreviousEvaluation.pv = this.CurrentEvaluation.pv;
        this.Timer = setTimeout(
          this._OnSingleMoveAnalysisFinished,
          (skip_final_move ? 0 : this.TimePerMoveMilliseconds) +
            this.StartTimeDelay,
        );
      } else {
        let comment = "";
        if (this.AddAdvancedAnalysisStatistics) {
          this.FirstMoverStatistics.Calculate();
          this.SecondMoverStatistics.Calculate();
        }
        if (this.AnalyzeOnMover == "white" || this.AnalyzeOnMover == "both") {
          comment += AnalysisResult(
            this.FirstMoverStatistics,
            "First Mover",
            this.AddAdvancedAnalysisStatistics,
          );
        }
        if (this.AnalyzeOnMover == "both") {
          comment += "\n";
        }
        if (this.AnalyzeOnMover == "black" || this.AnalyzeOnMover == "both") {
          comment += AnalysisResult(
            this.SecondMoverStatistics,
            "Second Mover",
            this.AddAdvancedAnalysisStatistics,
          );
        }
        this.OnAnalysisFinishedCallback(
          this.AnalyzeOnMover == "none" ? null : `${comment}\n\n`,
        );
      }
    }
    this.CurrentMoveIndex++;
  }
}
