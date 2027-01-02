import * as moveutil from "./move.js";
import * as util from "./utility.js";
import * as gamestate from "./gamestate.js";

const MoveTextActionPartsMatcher = new RegExp("\\[.*?\\]", "g");

export class PuzzleWidget {
  constructor(ContainerDivision, PuzzlePlayerSide) {
    if (!(ContainerDivision instanceof HTMLDivElement)) {
      throw TypeError(
        "Invalid container element. Container must be a <div> element.",
      );
    }
    if (typeof PuzzlePlayerSide != "string") {
      throw TypeError();
    }
    while (ContainerDivision.childNodes.length > 0) {
      ContainerDivision.removeChild(ContainerDivision.childNodes.item(0));
    }
    this.Container = ContainerDivision;
    this.Wrapper = document.createElement("div");
    this.Wrapper.classList.add("puzzle-widget-wrapper");
    this.MoveListWrapper = document.createElement("div");
    this.MoveListWrapper.classList.add("puzzle-widget-move-list-wrapper");
    this.MoveControlWrapper = document.createElement("div");
    this.MoveControlWrapper.classList.add("puzzle-widget-move-control-wrapper");
    this.HintButton = document.createElement("button");
    this.HintButton.classList.add("puzzle-widget-hint-button");
    this.HintButton.title =
      "Show Hint\nClick to show which piece to move or drop.";
    this.HintButton.classList.add("puzzle-widget-button");
    this.AnswerButton = document.createElement("button");
    this.AnswerButton.classList.add("puzzle-widget-answer-button");
    this.AnswerButton.title =
      "Show answer\nClick to show the answer on the board.";
    this.AnswerButton.classList.add("puzzle-widget-button");
    this.RetryButton = document.createElement("button");
    this.RetryButton.classList.add("puzzle-widget-retry-button");
    this.RetryButton.title = "Retry\nClick to retry.";
    this.RetryButton.classList.add("puzzle-widget-button");
    this.ContinueButton = document.createElement("button");
    this.ContinueButton.classList.add("puzzle-widget-continue-button");
    this.ContinueButton.title = "Continue\nClick to continue the puzzle.";
    this.ContinueButton.classList.add("puzzle-widget-button");
    this.RestartButton = document.createElement("button");
    this.RestartButton.classList.add("puzzle-widget-restart-button");
    this.RestartButton.title = "Restart Puzzle\nClick to restart the puzzle.";
    this.RestartButton.classList.add("puzzle-widget-button");

    this.PuzzleNote = document.createElement("p");
    this.PuzzleNote.classList.add("puzzle-widget-note");

    this.MoveControlWrapper.appendChild(this.HintButton);
    this.MoveControlWrapper.appendChild(this.AnswerButton);
    this.MoveControlWrapper.appendChild(this.RetryButton);
    this.MoveControlWrapper.appendChild(this.ContinueButton);
    this.MoveControlWrapper.appendChild(this.RestartButton);
    this.MoveListWrapper.appendChild(this.PuzzleNote);
    this.Wrapper.appendChild(this.MoveListWrapper);
    this.Wrapper.appendChild(this.MoveControlWrapper);
    ContainerDivision.appendChild(this.Wrapper);

    this.PuzzlePlayerSide = PuzzlePlayerSide;
    this.MoveTree = new moveutil.MoveTree();
    this.CurrentMove = this.MoveTree.RootNode;
    this.MoveElementList = [];
    this.MoveListFirstElement = null;
    this.NextVariationMove = null;
    this.PreviousVariationMove = null;
    this.GoToMove = null;
    this.InitialMove = this.MoveTree.RootNode;
    this.OnPositionUpdatedCallback = null;
    this.DisableBoardMoveCallback = null;
  }

  destructor() {}

  CalculateElementSize(ContainerWidth, ContainerHeight) {
    if (
      typeof ContainerWidth != "number" ||
      typeof ContainerHeight != "number"
    ) {
      throw TypeError();
    }
    let newwidth =
      (ContainerHeight > (2 * ContainerWidth) / 7.5
        ? ContainerWidth
        : (7.5 * ContainerHeight) / 2) * 0.99;
    this.Wrapper.style.width = `${newwidth}px`;
    this.Wrapper.style.height = `${ContainerHeight}px`;
    this.Wrapper.style.borderLeftWidth = `${newwidth * 0.01}px`;
    this.Wrapper.style.borderTopWidth = `0px`;
    this.MoveControlWrapper.style.width = `${newwidth}px`;
    this.MoveControlWrapper.style.height = `${(newwidth / 7.5) * 0.99}px`;
    this.MoveControlWrapper.style.borderTopWidth = `${(newwidth / 7.5) * 0.01}px`;
    this.MoveListWrapper.style.width = `${newwidth}px`;
    this.MoveListWrapper.style.height = `${ContainerHeight - newwidth / 7.5}px`;
    this.HintButton.style.width =
      this.AnswerButton.style.width =
      this.RetryButton.style.width =
      this.ContinueButton.style.width =
      this.RestartButton.style.width =
        `${newwidth / 5}px`;
    this.HintButton.style.height =
      this.AnswerButton.style.height =
      this.RetryButton.style.height =
      this.ContinueButton.style.height =
      this.RestartButton.style.height =
        `${newwidth / 7.5}px`;
    this.HintButton.style.fontSize =
      this.AnswerButton.style.fontSize =
      this.RetryButton.style.fontSize =
      this.ContinueButton.style.fontSize =
      this.RestartButton.style.fontSize =
        `${newwidth / 15}px`;
  }

  UpdateMoveList(Text, State, MoverSide, UpdatePosition) {
    if (
      typeof Text != "string" ||
      typeof State != "string" ||
      typeof MoverSide != "string" ||
      typeof UpdatePosition != "boolean"
    ) {
      throw TypeError();
    }
    let can_move = false;
    if (State == "finished") {
      this.PuzzleNote.textContent =
        Text ||
        "Puzzle cleared. Click <Restart> button to restart this puzzle.";
      this.HintButton.disabled = true;
      this.AnswerButton.disabled = true;
      this.RetryButton.disabled = true;
      this.ContinueButton.disabled = true;
    } else if (this.PuzzlePlayerSide == MoverSide) {
      if (State == "start") {
        this.PuzzleNote.textContent =
          Text || "Click <Continue> button to start this puzzle.";
        this.HintButton.disabled = true;
        this.AnswerButton.disabled = true;
        this.RetryButton.disabled = true;
        this.ContinueButton.disabled = false;
      } else if (State == "correct") {
        this.PuzzleNote.textContent =
          Text ||
          "Correct move. Click <Continue> button to continue this puzzle.";
        this.HintButton.disabled = true;
        this.AnswerButton.disabled = true;
        this.RetryButton.disabled = true;
        this.ContinueButton.disabled = false;
      } else if (State == "wrong") {
        this.PuzzleNote.textContent =
          Text || "Wrong move. Click <Retry> button to retry.";
        this.HintButton.disabled = true;
        this.AnswerButton.disabled = true;
        this.RetryButton.disabled = false;
        this.ContinueButton.disabled = true;
      }
    } else {
      if (State == "correct") {
        this.PuzzleNote.textContent =
          Text ||
          `Find the best move in this position. (${MoverSide == "white" ? "Second" : "First"} mover to move)`;
        this.HintButton.disabled = false;
        this.AnswerButton.disabled = false;
        this.RetryButton.disabled = true;
        this.ContinueButton.disabled = true;
        can_move = true;
      } else if (State == "wrong") {
        this.PuzzleNote.textContent =
          'You browsed to somewhere else. Click "Restart" to restart the puzzle.';
        this.HintButton.disabled = true;
        this.AnswerButton.disabled = true;
        this.RetryButton.disabled = true;
        this.ContinueButton.disabled = true;
      }
    }
    if (UpdatePosition) {
      this.OnPositionUpdated(can_move);
    } else {
      if (typeof this.DisableBoardMoveCallback == "function") {
        this.DisableBoardMoveCallback();
      }
    }
  }

  PushMove(UCIMove, PlayerSide) {
    if (typeof UCIMove != "string" || typeof PlayerSide != "string") {
      throw TypeError();
    }
    const correct_moves = [];
    const recorded_moves = [];
    let i = 0;
    let index = 0;
    let index_end = 0;
    let text_after = "";
    let puzzle_action = "";
    let pointer;
    let state = "";
    for (i = 0; i < this.CurrentMove.NextNodes.length; i++) {
      pointer = this.CurrentMove.NextNodes[i];
      text_after = pointer.Move.TextAfter;
      index = text_after.indexOf("[%puzzle ");
      if (index >= 0) {
        index_end = text_after.indexOf("]", index);
        puzzle_action = text_after.slice(index + 9, index_end);
        if (puzzle_action == "true" || puzzle_action.startsWith("true;")) {
          correct_moves.push(pointer.Move.Move);
        }
      }
      recorded_moves.push(pointer.Move.Move);
    }
    text_after = "";
    if (recorded_moves.includes(UCIMove)) {
      for (i = 0; i < this.CurrentMove.NextNodes.length; i++) {
        pointer = this.CurrentMove.NextNodes[i];
        if (pointer.Move.Move == UCIMove) {
          this.CurrentMove = pointer;
          text_after = pointer.Move.TextAfter.replace(
            MoveTextActionPartsMatcher,
            "",
          );
          break;
        }
      }
      if (correct_moves.includes(UCIMove)) {
        if (this.CurrentMove.NextNodes.length) {
          state = "correct";
        } else {
          state = "finished";
        }
      } else {
        state = "wrong";
      }
    } else {
      state = "wrong";
    }
    this.UpdateMoveList(
      text_after,
      state,
      PlayerSide,
      recorded_moves.includes(UCIMove),
    );
  }

  RestartPuzzle() {
    this.CurrentMove = this.InitialMove;
    let text_after = "";
    let state = "";
    let game_state = this.CurrentMove.AdditionalInformation;
    if (!(game_state instanceof gamestate.PositionInformation)) {
      return;
    }
    const previous_mover = game_state.CurrentMoverRound ? "black" : "white";
    if (this.CurrentMove.NextNodes.length) {
      if (this.PuzzlePlayerSide == previous_mover) {
        state = "start";
      } else {
        state = "correct";
      }
    } else {
      state = "finished";
    }
    text_after = this.CurrentMove.replace(MoveTextActionPartsMatcher, "");
    this.UpdateMoveList(text_after, state, previous_mover, true);
  }

  OnPositionUpdated(CanPlayerMove) {
    if (typeof CanPlayerMove != "boolean") {
      throw TypeError();
    }
    if (typeof this.OnPositionUpdatedCallback != "function") {
      return;
    }
    let game_state = this.CurrentMove.AdditionalInformation;
    if (!(game_state instanceof gamestate.PositionInformation)) {
      return;
    }
    let currentfen = game_state.CurrentFEN;
    let moverround = game_state.CurrentMoverRound;
    this.MoveListWrapper.scrollTo({
      left: 0,
      top: 0,
      behavior: "smooth",
    });
    let lastmove = [];
    let destination_square = "";
    if (game_state.UCIMove != "") {
      let move = util.parseUCIMove(game_state.UCIMove);
      if (game_state.UCIMove.includes("@")) {
        lastmove = [move[0], util.convertSquareToChessgroundXKey(move[1])];
        destination_square = move[1];
      } else if (move[0] == move[1] && move[3] != "") {
        lastmove = [
          util.convertSquareToChessgroundXKey(move[3]),
          util.convertSquareToChessgroundXKey(move[3]),
        ];
        destination_square = move[3];
      } else {
        lastmove = [
          util.convertSquareToChessgroundXKey(move[0]),
          util.convertSquareToChessgroundXKey(move[1]),
        ];
        destination_square = move[1];
      }
    }
    let checkedsquares = game_state.CheckedSquares;
    let gameresult = game_state.GameResult;
    let hiddenpieces = game_state.HiddenPieces;
    let boardnotes = "";
    let movenotes = "";
    let index = 0,
      indexend = 0;
    index = this.CurrentMove.Move.TextAfter.indexOf("[%cal ");
    if (index >= 0) {
      indexend = this.CurrentMove.Move.TextAfter.indexOf("]", index + 6);
      if (indexend >= 0) {
        boardnotes = this.CurrentMove.Move.TextAfter.substring(
          index + 6,
          indexend,
        ).trim();
      }
    }
    index = this.CurrentMove.Move.TextAfter.indexOf("[%csl ");
    if (index >= 0) {
      indexend = this.CurrentMove.Move.TextAfter.indexOf("]", index + 6);
      if (indexend >= 0) {
        boardnotes += `,${this.CurrentMove.Move.TextAfter.substring(index + 6, indexend).trim()}`;
      }
    }
    index = this.CurrentMove.Move.TextAfter.indexOf("[%cml ");
    if (index >= 0) {
      indexend = this.CurrentMove.Move.TextAfter.indexOf("]", index + 6);
      if (indexend >= 0) {
        movenotes = this.CurrentMove.Move.TextAfter.substring(
          index + 6,
          indexend,
        ).trim();
      }
    }
    let whitetime = "",
      blacktime = "",
      evaluation = "";
    let evalsubstring = "";
    let i = 0;
    let element;
    for (i = 0; i < this.MoveElementList.length; i++) {
      element = this.MoveElementList[i];
      if (element instanceof MoveStateInformation) {
        if (element.MoveNode == this.CurrentMove) {
          whitetime = element.WhiteTime;
          blacktime = element.BlackTime;
          break;
        }
      }
    }
    if (this.CurrentMove.Move.TextAfter) {
      index = this.CurrentMove.Move.TextAfter.indexOf("[%eval ");
      if (index >= 0) {
        indexend = this.CurrentMove.Move.TextAfter.indexOf("]", index + 7);
        if (indexend >= 0) {
          evalsubstring = this.CurrentMove.Move.TextAfter.substring(
            index + 7,
            indexend,
          ).trim();
          if (evalsubstring.includes(",")) {
            if (evalsubstring.startsWith("#")) {
              evaluation = evalsubstring;
            } else {
              evaluation = `${parseInt(evalsubstring.split(",")[0]) / 100}`;
            }
          } else {
            evaluation = evalsubstring;
          }
        }
      }
    }
    this.OnPositionUpdatedCallback(
      currentfen,
      moverround,
      lastmove,
      checkedsquares,
      gameresult,
      evaluation,
      whitetime,
      blacktime,
      boardnotes,
      movenotes,
      hiddenpieces,
      this.CurrentMove.Move.Symbol,
      destination_square,
      CanPlayerMove ? game_state.LegalMoves : null,
    );
  }

  UpdateMoveListFromTree(
    MoveTree,
    Variant,
    FEN,
    Is960,
    OnPositionChangeCallback,
  ) {
    if (
      !(MoveTree instanceof moveutil.MoveTree) ||
      typeof Variant != "string" ||
      typeof FEN != "string" ||
      typeof Is960 != "boolean" ||
      typeof OnPositionChangeCallback != "function"
    ) {
      throw TypeError();
    }
    this.MoveTree = MoveTree;
    this.CurrentMove = MoveTree.RootNode;
    this.MoveElementList = [];
    MoveTree.ToPGNTokens(2);
    this.OnPositionUpdatedCallback = OnPositionChangeCallback;
    this.HintButton.onclick = () => {};
    this.AnswerButton.onclick = () => {};
    this.RetryButton.onclick = () => {};
    this.ContinueButton.onclick = () => {};
    this.RestartButton.onclick = () => {};
    this.GoToMove = (move_list) => {
      if (move_list == null) {
        while (this.CurrentMove.NextNodes[0]) {
          this.CurrentMove = this.CurrentMove.NextNodes[0];
        }
      } else if (typeof move_list == "string") {
        const moves = util.DecompressCurrentMove(move_list);
        let i = 0;
        let next_index = 0;
        let pointer = this.MoveTree.RootNode;
        for (i = 0; i < moves.length; i++) {
          if (pointer.NextNodes.length > 0) {
            next_index = moves[i];
            if (next_index >= 0 && next_index < pointer.NextNodes.length) {
              pointer = pointer.NextNodes[next_index];
            } else {
              break;
            }
          } else {
            break;
          }
        }
        this.CurrentMove = pointer;
      }
      this.OnPositionUpdated(OnPositionChangeCallback, true);
    };
    return true;
  }
}
