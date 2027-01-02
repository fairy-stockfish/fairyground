export const SpecialMoves = ["win", "draw", "lose", "resign", "(", ")"];
export const Symbols = ["!", "?", "!!", "??", "!?", "?!"];
export const NumericAnnotationGlyphs = [
  "",
  "!",
  "?",
  "!!",
  "??",
  "!?",
  "?!",
  "□",
  "",
  "",
  "=",
  "=",
  "=",
  "∞",
  "⩲",
  "⩱",
  "±",
  "∓",
  "+-",
  "-+",
  "",
  "",
  "⨀",
  "⨀",
  "",
  "",
  "○",
  "○",
  "",
  "",
  "",
  "",
  "↑↑",
  "↑↑",
  "",
  "",
  "↑",
  "↑",
  "",
  "",
  "→",
  "→",
  "",
  "",
  "=∞",
  "=∞",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "⇆",
  "⇆",
  "",
  "",
  "",
  "",
  "⨁",
  "⨁",
  "∆",
  "∇",
  "⌓",
  "<=",
  "==",
  "RR",
  "N",
  "!!!",
  "!??",
  "★",
  "✦",
  "✔",
];
export const NumericAnnotationGlyphDescriptions = [
  "Null annotation",
  "Good move\nThe only move that maintains the current evaluation of the position: if the position is theoretically drawn, the only move that does not lose; if the position is theoretically won, the only move that secures the win. This symbol is used regardless how trivial the move in question, the only exception is if it is the only legal move.",
  "Poor move or mistake\nA move that negatively affects the evaluation of the position: if the position had been drawn before the move, it is now lost; if won before the move, it is now drawn or lost.",
  'Very good or brilliant move\nA particularly difficult-to-find "!" move.',
  'Very poor move or blunder\nAn obviously bad "?" move.',
  "Speculative or interesting move\nA move that makes the opponent's task harder or one's own task easier; for example, in a theoretically lost position, a move that forces the opponent to find several \"!\" moves in order to win.",
  "Questionable or dubious move\nA move that makes the opponent's task easier or one's own task harder; for example, in a theoretically won position, a move that requires several subsequent \"!\" moves in order to win.",
  "Forced move (all others lose quickly) or only move\nThe only reasonable move, or the only move available",
  "Singular move (no reasonable alternatives)",
  "Worst move",
  "Drawish position or even\nFirst mover and second mover have more or less equal chances.",
  "Equal chances, quiet position",
  "Equal chances, active position",
  "Unclear position\nIt is unclear who (if anyone) has an advantage. Often used when a position is highly asymmetrical.",
  "First mover has a slight advantage\nSlight advantage: First mover has slightly better chances.",
  "Second mover has a slight advantage\nSlight advantage: Second mover has slightly better chances.",
  "First mover has a moderate advantage\nClear advantage: First mover has the upper hand.",
  "Second mover has a moderate advantage\nClear advantage: Second mover has the upper hand.",
  "First mover has a decisive advantage\nWinning advantage: First mover has a winning advantage.",
  "Second mover has a decisive advantage\nWinning advantage: Second mover has a winning advantage.",
  "First mover has a crushing advantage (Second mover should resign)",
  "Second mover has a crushing advantage (First mover should resign)",
  "First mover is in zugzwang\nThe player is forced to make a move that will cause their disadvantage.",
  "Second mover is in zugzwang\nThe player is forced to make a move that will cause their disadvantage.",
  "First mover has a slight space advantage",
  "Second mover has a slight space advantage",
  "First mover has a moderate space advantage\nMore space controlled by one player. Space is the squares controlled by each player.",
  "Second mover has a moderate space advantage\nMore space controlled by one player. Space is the squares controlled by each player.",
  "First mover has a decisive space advantage",
  "Second mover has a decisive space advantage",
  "First mover has a slight time (development) advantage",
  "Second mover has a slight time (development) advantage",
  "First mover has a moderate time (development) advantage\nA lead in development. Development is the movement of non-pawn pieces in the opening from their original squares to squares where they can be more active. Development of one's pieces is one of the objectives of the opening phase of the game.",
  "Second mover has a moderate time (development) advantage\nA lead in development. Development is the movement of non-pawn pieces in the opening from their original squares to squares where they can be more active. Development of one's pieces is one of the objectives of the opening phase of the game.",
  "First mover has a decisive time (development) advantage",
  "Second mover has a decisive time (development) advantage",
  "First mover has the initiative\nAn advantage in initiative. Initiative in a chess position belongs to the player who can make threats that cannot be ignored, thus putting the opponent in the position of having to spend turns responding to threats rather than creating new threats.",
  "Second mover has the initiative\nAn advantage in initiative. Initiative in a chess position belongs to the player who can make threats that cannot be ignored, thus putting the opponent in the position of having to spend turns responding to threats rather than creating new threats.",
  "First mover has a lasting initiative",
  "Second mover has a lasting initiative",
  "First mover has the attack\nWith an attack. Attack is an aggressive action on a part of the chessboard, or to threaten the capture of a piece.",
  "Second mover has the attack\nWith an attack. Attack is an aggressive action on a part of the chessboard, or to threaten the capture of a piece.",
  "First mover has insufficient compensation for material deficit",
  "Second mover has insufficient compensation for material deficit",
  "First mover has sufficient compensation for material deficit\nWith compensation: Whoever is down in material has compensation for it. Can also denote a position that is unclear, but appears to the annotator to be approximately equal.",
  "Second mover has sufficient compensation for material deficit\nWith compensation: Whoever is down in material has compensation for it. Can also denote a position that is unclear, but appears to the annotator to be approximately equal.",
  "First mover has more than adequate compensation for material deficit",
  "Second mover has more than adequate compensation for material deficit",
  "First mover has a slight center control advantage",
  "Second mover has a slight center control advantage",
  "First mover has a moderate center control advantage",
  "Second mover has a moderate center control advantage",
  "First mover has a decisive center control advantage",
  "Second mover has a decisive center control advantage",
  "First mover has a slight kingside control advantage",
  "Second mover has a slight kingside control advantage",
  "First mover has a moderate kingside control advantage",
  "Second mover has a moderate kingside control advantage",
  "First mover has a decisive kingside control advantage",
  "Second mover has a decisive kingside control advantage",
  "First mover has a slight queenside control advantage",
  "Second mover has a slight queenside control advantage",
  "First mover has a moderate queenside control advantage",
  "Second mover has a moderate queenside control advantage",
  "First mover has a decisive queenside control advantage",
  "Second mover has a decisive queenside control advantage",
  "First mover has a vulnerable first rank",
  "Second mover has a vulnerable first rank",
  "First mover has a well protected first rank",
  "Second mover has a well protected first rank",
  "First mover has a poorly protected king",
  "Second mover has a poorly protected king",
  "First mover has a well protected king",
  "Second mover has a well protected king",
  "First mover has a poorly placed king",
  "Second mover has a poorly placed king",
  "First mover has a well placed king",
  "Second mover has a well placed king",
  "First mover has a very weak pawn structure",
  "Second mover has a very weak pawn structure",
  "First mover has a moderately weak pawn structure",
  "Second mover has a moderately weak pawn structure",
  "First mover has a moderately strong pawn structure",
  "Second mover has a moderately strong pawn structure",
  "First mover has a very strong pawn structure",
  "Second mover has a very strong pawn structure",
  "First mover has poor knight placement",
  "Second mover has poor knight placement",
  "First mover has good knight placement",
  "Second mover has good knight placement",
  "First mover has poor bishop placement",
  "Second mover has poor bishop placement",
  "First mover has good bishop placement",
  "Second mover has good bishop placement",
  "First mover has poor rook placement",
  "Second mover has poor rook placement",
  "First mover has good rook placement",
  "Second mover has good rook placement",
  "First mover has poor queen placement",
  "Second mover has poor queen placement",
  "First mover has good queen placement",
  "Second mover has good queen placement",
  "First mover has poor piece coordination",
  "Second mover has poor piece coordination",
  "First mover has good piece coordination",
  "Second mover has good piece coordination",
  "First mover has played the opening very poorly",
  "Second mover has played the opening very poorly",
  "First mover has played the opening poorly",
  "Second mover has played the opening poorly",
  "First mover has played the opening well",
  "Second mover has played the opening well",
  "First mover has played the opening very well",
  "Second mover has played the opening very well",
  "First mover has played the middlegame very poorly",
  "Second mover has played the middlegame very poorly",
  "First mover has played the middlegame poorly",
  "Second mover has played the middlegame poorly",
  "First mover has played the middlegame well",
  "Second mover has played the middlegame well",
  "First mover has played the middlegame very well",
  "Second mover has played the middlegame very well",
  "First mover has played the ending very poorly",
  "Second mover has played the ending very poorly",
  "First mover has played the ending poorly",
  "Second mover has played the ending poorly",
  "First mover has played the ending well",
  "Second mover has played the ending well",
  "First mover has played the ending very well",
  "Second mover has played the ending very well",
  "First mover has slight counterplay",
  "Second mover has slight counterplay",
  "First mover has moderate counterplay\nThe player has counterplay. Counterplay is the defending side's own aggressive action.",
  "Second mover has moderate counterplay\nThe player has counterplay. Counterplay is the defending side's own aggressive action.",
  "First mover has decisive counterplay",
  "Second mover has decisive counterplay",
  "First mover has moderate time control pressure",
  "Second mover has moderate time control pressure",
  "First mover has severe time control pressure / zeitnot\nThe player is short on time.",
  "Second mover has severe time control pressure / zeitnot\nThe player is short on time.",
  "With the idea...\nThe future plan this move supports.",
  "Aimed against...\nThe opponent's plan this move defends against.",
  "Better is...\nA better move than the one played.",
  "Worse is...\nA worse move than the one played.",
  "Equivalent is...\nA equivalent move with the one played.",
  "Editorial comment",
  "Novelty\nA theoretical novelty. A move in the opening that has not been played before.",
  "A rare, non-standard, hard to find brilliant move",
  "Objectively dubious, but practically dangerous — the refutation isn't easy to find, and failure to do so often leads to a swift defeat.",
  "Best move\nThis move is the same with the best move provided by the engine.",
  "Suboptimal move\nThis move is not the same with the best move provided by the engine, but it is either equivalent to the best move or has little negative impact on the the evaluation of the position.",
  "Acceptable move\nThis move has a slight negative impact on the evaluation of the position, but is still acceptable and won't make one's own task harder too much.",
];

export function ParseUCIMove(ucimove) {
  if (typeof ucimove != "string") {
    throw TypeError;
  }
  if (ucimove == "0000" || ucimove == "") {
    return [undefined, undefined, undefined, undefined];
  }
  function SplitNumberAndLetter(move) {
    if (typeof move != "string") {
      throw TypeError();
    }
    let j = 0;
    let numstart = 0;
    let letterstart = 0;
    let state = 0;
    let nums = [];
    let letters = [];
    for (j = 0; j < move.length; j++) {
      if (state == 0) {
        if (move.charCodeAt(j) >= 48 && move.charCodeAt(j) <= 57) {
          state = 1;
          if (letterstart != j) {
            letters.push(move.substring(letterstart, j));
          }
          numstart = j;
        }
      } else {
        if (move.charCodeAt(j) >= 97 && move.charCodeAt(j) <= 122) {
          state = 0;
          if (numstart != j) {
            nums.push(move.substring(numstart, j));
          }
          letterstart = j;
        }
      }
    }
    if (state == 1) {
      if (numstart != j) {
        nums.push(move.substring(numstart, j));
      }
    } else {
      if (letterstart != j) {
        letters.push(move.substring(letterstart, j));
      }
    }
    return { numbers: nums, letters: letters };
  }
  let move = ucimove;
  let gatingmove = "";
  if (move.includes(",")) {
    let parts = move.split(",");
    let gating = parts[1];
    move = parts[0];
    let targets = SplitNumberAndLetter(gating);
    gatingmove = targets.letters[1] + targets.numbers[1];
  }
  if (move.includes("@")) {
    let indexofat = move.indexOf("@");
    return [
      move.slice(0, indexofat + 1),
      move.slice(indexofat + 1),
      "",
      gatingmove,
    ];
  }
  let additional = "";
  let lastch = move.at(-1);
  if (lastch == "+") {
    additional = "+";
    move = move.slice(0, -1);
  } else if (lastch == "-") {
    additional = "-";
    move = move.slice(0, -1);
  } else {
    let chcode = lastch.charCodeAt(0);
    if (chcode >= 97 && chcode <= 122) {
      additional = lastch;
      move = move.slice(0, -1);
    }
  }
  let target = SplitNumberAndLetter(move);
  let files = target.letters;
  let ranks = target.numbers;
  if (files.length != 2) {
    return [null, null, null, null];
  }
  if (ranks.length != 2) {
    return [null, null, null, null];
  }
  return [files[0] + ranks[0], files[1] + ranks[1], additional, gatingmove];
}

export function ParseTextActions(Text) {
  if (typeof Text != "string") {
    throw TypeError();
  }
  let index = 0,
    indexend = 0,
    indexspace = 0;
  let result = new Map();
  while (true) {
    index = Text.indexOf("[%", index);
    if (index >= 0) {
      indexend = Text.indexOf("]", index + 2);
      if (indexend >= 0) {
        indexspace = Text.indexOf(" ", index + 2);
        if (indexspace >= 0) {
          result.set(
            Text.slice(index + 2, indexspace),
            Text.slice(indexspace + 1, indexend),
          );
        }
        index = indexend + 1;
      } else {
        break;
      }
    } else {
      break;
    }
  }
  return result;
}

export class Move {
  constructor(UCIMove, MoverRound, HalfMoveNumber) {
    if (
      typeof UCIMove != "string" ||
      typeof MoverRound != "number" ||
      typeof HalfMoveNumber != "number"
    ) {
      throw TypeError();
    }
    let moveinfo = ParseUCIMove(UCIMove);
    this.Move = UCIMove;
    this.MoveInformation = moveinfo;
    this.IsDropMove = moveinfo[0] == null ? false : moveinfo[0].includes("@");
    this.Symbol = [];
    this.TextBefore = "";
    this.TextAfter = "";
    this.HalfMoveNumber = Math.floor(HalfMoveNumber);
    // Mover round is the one who made this move, not the one to move. 0 = first mover, 1 = second mover.
    this.MoverRound = Math.floor(MoverRound);
    this.HideSubsequentMoves = false;
    this.Valid =
      moveinfo[0] !== null &&
      moveinfo[1] !== null &&
      moveinfo[2] !== null &&
      moveinfo[3] !== null;
  }

  static FromString(StringifiedMove) {
    if (typeof StringifiedMove != "string") {
      throw TypeError();
    }
    let tokens = StringifiedMove.split("\x01");
    if (tokens.length == 7) {
      let result = new Move(
        tokens[0],
        parseInt(tokens[4]),
        parseInt(tokens[5]),
      );
      result.Symbol = tokens[1] == "" ? [] : tokens[1].split(",");
      result.TextBefore = tokens[2];
      result.TextAfter = tokens[3];
      result.HideSubsequentMoves = tokens[6] == "1";
      return result;
    } else if (tokens.length == 1) {
      return new Move(tokens[0], 0, 0);
    } else {
      throw SyntaxError("Illegal value for move: " + StringifiedMove);
    }
  }

  IsValid() {
    return this.Valid;
  }

  OriginalSquare() {
    return this.MoveInformation[0];
  }

  DestinationSquare() {
    return this.MoveInformation[1];
  }

  AdditionalPieceAction() {
    return this.MoveInformation[2];
  }

  WallGatingSquare() {
    return this.MoveInformation[3];
  }

  IsShogiPromotion() {
    return this.MoveInformation[2] == "+";
  }

  IsShogiDemotion() {
    return this.MoveInformation[2] == "-";
  }

  IsPawnPromotion() {
    return (
      this.MoveInformation[2].charCodeAt(0) >= 97 &&
      this.MoveInformation[2].charCodeAt(0) <= 122
    );
  }

  IsDrop() {
    return this.IsDropMove;
  }

  IsWallGatingOnly() {
    return (
      this.MoveInformation[0] == this.MoveInformation[1] &&
      this.MoveInformation[3] != ""
    );
  }

  IsPass() {
    return (
      this.MoveInformation[0] == this.MoveInformation[1] &&
      this.MoveInformation[3] == ""
    );
  }

  DroppedPieceType() {
    if (this.IsDropMove) {
      return this.MoveInformation[0][0];
    } else {
      return null;
    }
  }

  AddSymbol(SymbolIndex) {
    if (typeof SymbolIndex != "number") {
      throw TypeError();
    }
    if (SymbolIndex < 0 || SymbolIndex >= NumericAnnotationGlyphs.length) {
      throw RangeError();
    }
    this.Symbol.push(`$${SymbolIndex}`);
  }

  AddSymbolText(Symbol) {
    if (typeof Symbol != "string") {
      throw TypeError();
    }
    this.Symbol.push(`$${NumericAnnotationGlyphs.indexOf(Symbol)}`);
  }

  SetHalfNumber(HalfMoveNumber) {
    if (typeof HalfMoveNumber != "number") {
      throw TypeError();
    }
    this.HalfMoveNumber = Math.floor(HalfMoveNumber);
  }

  SetMoverRound(MoverRound) {
    if (typeof MoverRound != "string") {
      throw TypeError();
    }
    this.MoverRound = Math.floor(MoverRound);
  }

  SetTextBefore(Text) {
    if (typeof Text != "string") {
      throw TypeError();
    }
    this.TextBefore = Text;
  }

  SetTextAfter(Text) {
    if (typeof Text != "string") {
      throw TypeError();
    }
    this.TextAfter = Text;
  }

  AddTextBefore(Text) {
    if (typeof Text != "string") {
      throw TypeError();
    }
    if (Text == "") {
      return;
    }
    if (this.TextBefore == "") {
      this.TextBefore = Text;
    } else {
      this.TextBefore += "\x02" + Text;
    }
  }

  AddTextAfter(Text) {
    if (typeof Text != "string") {
      throw TypeError();
    }
    if (Text == "") {
      return;
    }
    if (this.TextAfter == "") {
      this.TextAfter = Text;
    } else {
      this.TextAfter += "\x02" + Text;
    }
  }

  ToString() {
    return [
      this.Move,
      this.Symbol.join(","),
      this.TextBefore,
      this.TextAfter,
      this.MoverRound,
      this.HalfMoveNumber,
      this.HideSubsequentMoves ? "1" : "0",
    ].join("\x01");
  }

  ToPGNNote(ForceShowMoveNumber, TotalMoverCount) {
    if (
      typeof ForceShowMoveNumber != "boolean" ||
      typeof TotalMoverCount != "number"
    ) {
      throw TypeError();
    }
    if (TotalMoverCount < 2) {
      throw RangeError("Total mover count must be greater than or equal to 2.");
    }
    let prefix = "";
    let suffix = "";
    let i = 0;
    if (this.TextBefore) {
      let texts = this.TextBefore.split("\x02");
      for (i = 0; i < texts.length; i++) {
        prefix += "{" + texts[i] + "} ";
      }
      if (this.MoverRound == 0) {
        prefix += `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}. `;
      } else {
        prefix += `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}... `;
      }
    } else if (ForceShowMoveNumber) {
      if (this.MoverRound == 0) {
        prefix += `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}. `;
      } else {
        prefix += `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}... `;
      }
    } else if (this.MoverRound == 0) {
      prefix += `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}. `;
    }
    if (this.Symbol) {
      suffix = this.Symbol.trim();
    }
    if (this.TextAfter) {
      let texts = this.TextAfter.split("\x02");
      for (i = 0; i < texts.length; i++) {
        suffix += " {" + texts[i] + "}";
      }
    }
    return { PGNNoteBefore: prefix, UCIMove: this.Move, PGNNoteAfter: suffix };
  }

  ToPGNToken(ForceShowMoveNumber, TotalMoverCount) {
    if (
      typeof ForceShowMoveNumber != "boolean" ||
      typeof TotalMoverCount != "number"
    ) {
      throw TypeError();
    }
    if (TotalMoverCount < 2) {
      throw RangeError("Total mover count must be greater than or equal to 2.");
    }
    let i = 0;
    let textbefore = [];
    let textafter = [];
    let symbol = "";
    let movenumber = "";
    if (this.TextBefore) {
      let texts = this.TextBefore.split("\x02");
      for (i = 0; i < texts.length; i++) {
        textbefore.push("{" + texts[i] + "} ");
      }
      if (this.MoverRound == 0) {
        movenumber = `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}. `;
      } else {
        movenumber = `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}... `;
      }
    } else if (ForceShowMoveNumber) {
      if (this.MoverRound == 0) {
        movenumber = `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}. `;
      } else {
        movenumber = `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}... `;
      }
    } else if (this.MoverRound == 0) {
      movenumber = `${Math.ceil(this.HalfMoveNumber / TotalMoverCount)}. `;
    }
    if (this.Symbol) {
      symbol = this.Symbol.trim();
    }
    if (this.TextAfter) {
      let texts = this.TextAfter.split("\x02");
      for (i = 0; i < texts.length; i++) {
        textafter.push("{" + texts[i] + "}");
      }
    }
    return {
      textbefore: textbefore,
      movenumber: movenumber,
      ucimove: this.Move,
      symbol: symbol,
      textafter: textafter,
    };
  }
}

export class MoveTreeNode {
  constructor(MoveObject, PreviousNode, NextNodes) {
    if (!(MoveObject instanceof Move)) {
      throw TypeError();
    }
    if (
      !(PreviousNode instanceof MoveTreeNode) &&
      typeof PreviousNode != "undefined"
    ) {
      throw TypeError();
    }
    if (!(NextNodes instanceof Array)) {
      throw TypeError();
    }
    this.Move = MoveObject;
    this.PreviousNode = PreviousNode;
    this.NextNodes = NextNodes.filter((value) => value instanceof MoveTreeNode);
    this.RelativePositionInParentNode = 0;
  }

  NextMainNode() {
    if (this.NextNodes.length > 0) {
      return this.NextNodes[0];
    } else {
      return null;
    }
  }

  NextVariationNode(Index) {
    if (typeof Index != "number") {
      throw TypeError();
    }
    if (Index < 0 || Index >= this.NextNodes.length) {
      return null;
    }
    return this.NextNodes[Index];
  }

  ParentNode() {
    if (this.PreviousNode instanceof MoveTreeNode) {
      return this.PreviousNode;
    } else {
      return null;
    }
  }

  IsRootNode() {
    return this.PreviousNode == undefined;
  }

  AddMainNode(NewNode) {
    if (!(NewNode instanceof MoveTreeNode)) {
      throw TypeError();
    }
    let i = 0;
    NewNode.PreviousNode = this;
    this.NextNodes.unshift(NewNode);
    for (i = 0; i < this.NextNodes.length; i++) {
      this.NextNodes[i].RelativePositionInParentNode = i;
    }
  }

  AddVariationNode(NewNode) {
    if (!(NewNode instanceof MoveTreeNode)) {
      throw TypeError();
    }
    NewNode.RelativePositionInParentNode = this.NextNodes.length;
    NewNode.PreviousNode = this;
    this.NextNodes.push(NewNode);
  }

  RemoveNode(Index) {
    if (typeof Index != "number") {
      throw TypeError();
    }
    if (Index < 0 || Index >= this.NextNodes.length) {
      return;
    }
    let i = 0;
    this.NextNodes.splice(Index, 1);
    for (i = Index; i < this.NextNodes.length; i++) {
      this.NextNodes[i].RelativePositionInParentNode = i;
    }
  }

  SetVariationNodeToMainNode(Index) {
    if (typeof Index != "number") {
      throw TypeError();
    }
    if (Index < 1 || Index >= this.NextNodes.length) {
      return;
    }
    let i = 0;
    this.NextNodes.unshift(this.NextNodes.splice(Index, 1)[0]);
    for (i = 0; i < this.NextNodes.length; i++) {
      this.NextNodes[i].RelativePositionInParentNode = i;
    }
  }

  IndexOf(NextNode) {
    let i = 0;
    for (i = 0; i < this.NextNodes.length; i++) {
      if (NextNode == this.NextNodes[i]) {
        return i;
      }
    }
    return -1;
  }
}

class MoveTreeNodeMovePair {
  constructor(TreeNode, MoveObject, IsSplitter) {
    if (
      !(TreeNode instanceof MoveTreeNode) ||
      !(MoveObject instanceof Move) ||
      typeof IsSplitter != "boolean"
    ) {
      throw TypeError();
    }
    this.IsSplitter = IsSplitter;
    this.Node = TreeNode;
    this.Move = MoveObject;
  }
}

export class MoveTree {
  constructor() {
    this.RootNode = new MoveTreeNode(new Move("", 0, 0), undefined, []);
    this.MainLineMove = [];
    this.InitialHalfMoveNumber = 0;
    this.InitialMoverRound = 0;
  }

  At(Path) {
    if (!Array.isArray(Path)) {
      throw TypeError();
    }
    let i = 0;
    let pointer = this.RootNode;
    let index;
    for (i = 0; i < Path.length; i++) {
      index = Path[i];
      if (typeof index != "number") {
        throw TypeError();
      }
      if (index < pointer.NextNodes.length) {
        pointer = pointer.NextNodes[index];
      } else {
        return null;
      }
    }
    return pointer;
  }

  SetInitialCondition(InitialMoveNumber, InitialMoverRound, TotalMoverCount) {
    if (
      typeof InitialMoveNumber != "number" ||
      typeof InitialMoverRound != "number" ||
      typeof TotalMoverCount != "number"
    ) {
      throw TypeError();
    }
    if (TotalMoverCount < 2) {
      throw RangeError("Total mover count must be greater than or equal to 2.");
    }
    if (InitialMoverRound < 0 || InitialMoverRound >= TotalMoverCount) {
      throw RangeError(
        `Illegal initial mover round: ${InitialMoverRound}. Min: 0 Max: ${TotalMoverCount - 1}`,
      );
    }
    this.InitialMoverRound = InitialMoverRound;
    this.InitialHalfMoveNumber =
      TotalMoverCount * (InitialMoveNumber - 1) + InitialMoverRound + 1;
  }

  SetInitialHalfMoveNumber(HalfMoveNumber) {
    if (typeof HalfMoveNumber != "number") {
      throw TypeError();
    }
    this.InitialHalfMoveNumber = HalfMoveNumber;
  }

  AddMainLineMove(MoveObject) {
    if (!(MoveObject instanceof Move)) {
      throw TypeError();
    }
    let element = this.RootNode;
    let i = 1;
    while (element.NextMainNode()) {
      element = element.NextMainNode();
      i++;
    }
    element.AddMainNode(new MoveTreeNode(MoveObject, element, []));
    this.MainLineMove.push(MoveObject.Move);
  }

  TakebackMainLineMove() {
    let element = this.RootNode;
    while (element.NextMainNode()) {
      element = element.NextMainNode();
    }
    if (element != this.RootNode) {
      element.ParentNode().RemoveNode(element.RelativePositionInParentNode);
      this.MainLineMove.pop();
    }
  }

  SetMainLineMoves(MoveObjectList) {
    if (!Array.isArray(MoveObjectList)) {
      throw TypeError();
    }
    this.RootNode = new MoveTreeNode(new Move("", 0, 0), undefined, []);
    this.MainLineMove = [];
    let i = 0;
    let element;
    let pointer = this.RootNode;
    for (i = 0; i < MoveObjectList.length; i++) {
      element = MoveObjectList[i];
      if (element instanceof Move) {
        this.MainLineMove.push(element.Move);
        pointer.AddMainNode(new MoveTreeNode(element, pointer, []));
        pointer = pointer.NextMainNode();
      }
    }
  }

  AddVariationMove(MoveObject, TreeNodeObject) {
    if (
      !(MoveObject instanceof Move) ||
      !(TreeNodeObject instanceof MoveTreeNode)
    ) {
      throw TypeError();
    }
    let pointer = this.RootNode;
    this.MainLineMove = [];
    TreeNodeObject.AddVariationNode(
      new MoveTreeNode(MoveObject, TreeNodeObject, []),
    );
    while (pointer.NextMainNode()) {
      pointer = pointer.NextMainNode();
      this.MainLineMove.push(pointer.Move.Move);
    }
  }

  RemoveVariationMove(TreeNodeObject) {
    if (!(TreeNodeObject instanceof MoveTreeNode)) {
      throw TypeError();
    }
    if (!TreeNodeObject.IsRootNode()) {
      let pointer = this.RootNode;
      this.MainLineMove = [];
      TreeNodeObject.ParentNode().RemoveNode(
        TreeNodeObject.RelativePositionInParentNode,
      );
      while (pointer.NextMainNode()) {
        pointer = pointer.NextMainNode();
        this.MainLineMove.push(pointer.Move.Move);
      }
    }
  }

  SetAsFirstMove(TreeNodeObject) {
    if (!(TreeNodeObject instanceof MoveTreeNode)) {
      throw TypeError();
    }
    let pointer = TreeNodeObject;
    this.RootNode.NextNodes = [TreeNodeObject];
    this.MainLineMove = [TreeNodeObject.Move.Move];
    while (pointer.NextMainNode()) {
      pointer = pointer.NextMainNode();
      this.MainLineMove.push(pointer.Move.Move);
    }
  }

  SetVariationMoveToMainMove(TreeNodeObject) {
    if (!(TreeNodeObject instanceof MoveTreeNode)) {
      throw TypeError();
    }
    if (!TreeNodeObject.IsRootNode()) {
      let pointer = this.RootNode;
      this.MainLineMove = [];
      TreeNodeObject.ParentNode().SetVariationNodeToMainNode(
        TreeNodeObject.RelativePositionInParentNode,
      );
      while (pointer.NextMainNode()) {
        pointer = pointer.NextMainNode();
        this.MainLineMove.push(pointer.Move.Move);
      }
    }
  }

  GetMoveListFromMove(TreeNodeObject) {
    if (!(TreeNodeObject instanceof MoveTreeNode)) {
      throw TypeError();
    }
    let result = [];
    let pointer = TreeNodeObject;
    while (!pointer.IsRootNode()) {
      result.unshift(pointer.Move);
      pointer = pointer.ParentNode();
    }
    return result;
  }

  IsMainLineNode(TreeNodeObject) {
    if (!(TreeNodeObject instanceof MoveTreeNode)) {
      throw TypeError();
    }
    let pointer = this.RootNode;
    while (pointer.NextMainNode()) {
      pointer = pointer.NextMainNode();
      if (TreeNodeObject == pointer) {
        return true;
      }
    }
    return false;
  }

  ToPGNTokens(TotalMoverCount) {
    if (typeof TotalMoverCount != "number") {
      throw TypeError();
    }
    if (TotalMoverCount < 2) {
      throw RangeError("Total mover count must be greater than or equal to 2.");
    }
    let result = [
      new MoveTreeNodeMovePair(this.RootNode, this.RootNode.Move, false),
    ];
    let depth = 0;
    let startmovenumber = this.InitialHalfMoveNumber;
    let initialmoverround = this.InitialMoverRound;
    function Traverse(Node) {
      if (Node instanceof MoveTreeNode) {
        let i = 0;
        Node.Move.HalfMoveNumber = startmovenumber + depth - 1;
        Node.Move.MoverRound =
          (depth + initialmoverround - 1) % TotalMoverCount;
        if (Node.NextNodes.length > 0) {
          result.push(
            new MoveTreeNodeMovePair(
              Node.NextNodes[0],
              Node.NextNodes[0].Move,
              false,
            ),
          );
        } else {
          result.push(
            new MoveTreeNodeMovePair(Node, new Move(")", 0, 0), true),
          );
        }
        for (i = 1; i < Node.NextNodes.length; i++) {
          result.push(
            new MoveTreeNodeMovePair(Node, new Move("(", 0, 0), true),
          );
          result.push(
            new MoveTreeNodeMovePair(
              Node.NextNodes[i],
              Node.NextNodes[i].Move,
              false,
            ),
          );
          depth++;
          Traverse(Node.NextNodes[i]);
        }
        if (Node.NextNodes.length > 0) {
          depth++;
          Traverse(Node.NextNodes[0]);
        }
        depth--;
      }
    }
    Traverse(this.RootNode);
    result.pop();
    return result;
  }

  // Non recursion version of ToPGNTokens(TotalMoverCount) above to avoid stack depth limit
  ToPGNTokens2(TotalMoverCount) {
    if (typeof TotalMoverCount != "number") {
      throw TypeError();
    }
    if (TotalMoverCount < 2) {
      throw RangeError("Total mover count must be greater than or equal to 2.");
    }
    const result = [
      new MoveTreeNodeMovePair(this.RootNode, this.RootNode.Move, false),
    ];
    let depth = 0;
    let startmovenumber = this.InitialHalfMoveNumber;
    let initialmoverround = this.InitialMoverRound;
    const node_stack = [];
    const index_stack = [];
    const program_counter_stack = [];
    let node = this.RootNode;
    let i = 1;
    let program_counter = 0;
    while (true) {
      switch (program_counter) {
        case 0: {
          node.Move.HalfMoveNumber = startmovenumber + depth - 1;
          node.Move.MoverRound =
            (depth + initialmoverround - 1) % TotalMoverCount;
          if (node.NextNodes.length > 0) {
            result.push(
              new MoveTreeNodeMovePair(
                node.NextNodes[0],
                node.NextNodes[0].Move,
                false,
              ),
            );
          } else {
            result.push(
              new MoveTreeNodeMovePair(node, new Move(")", 0, 0), true),
            );
          }
        }
        case 1: {
          if (i < node.NextNodes.length) {
            result.push(
              new MoveTreeNodeMovePair(node, new Move("(", 0, 0), true),
            );
            result.push(
              new MoveTreeNodeMovePair(
                node.NextNodes[i],
                node.NextNodes[i].Move,
                false,
              ),
            );
            depth++;
            node_stack.push(node);
            index_stack.push(i);
            program_counter_stack.push(1);
            node = node.NextNodes[i];
            i = 1;
            program_counter = 0;
            continue;
          }
          if (node.NextNodes.length > 0) {
            depth++;
            node_stack.push(node);
            index_stack.push(i);
            program_counter_stack.push(2);
            node = node.NextNodes[0];
            i = 1;
            program_counter = 0;
            continue;
          }
        }
        case 2: {
        }
      }
      depth--;
      if (node_stack.length == 0) {
        break;
      }
      node = node_stack.pop();
      i = index_stack.pop();
      program_counter = program_counter_stack.pop();
      if (program_counter == 1) {
        i++;
      }
    }
    result.pop();
    return result;
  }

  ToString() {
    let result = [];
    function Traverse(Node) {
      if (Node instanceof MoveTreeNode) {
        let i = 0;
        if (Node.NextNodes.length > 0) {
          result.push(Node.NextNodes[0].Move.ToString());
        } else {
          result.push(")");
        }
        for (i = 1; i < Node.NextNodes.length; i++) {
          result.push("(");
          result.push(Node.NextNodes[i].Move.ToString());
          Traverse(Node.NextNodes[i]);
        }
        if (Node.NextNodes.length > 0) {
          Traverse(Node.NextNodes[0]);
        }
      }
    }
    Traverse(this.RootNode);
    result.pop();
    return result.join("\x00");
  }

  // Non recursion version of ToString() above to avoid stack depth limit
  ToString2() {
    const result = [];
    const node_stack = [];
    const index_stack = [];
    const program_counter_stack = [];
    let node = this.RootNode;
    let i = 1;
    let program_counter = 0;
    while (true) {
      switch (program_counter) {
        case 0: {
          if (node.NextNodes.length > 0) {
            result.push(node.NextNodes[0].Move.ToString());
          } else {
            result.push(")");
          }
        }
        case 1: {
          if (i < node.NextNodes.length) {
            result.push("(");
            result.push(node.NextNodes[i].Move.ToString());
            node_stack.push(node);
            index_stack.push(i);
            program_counter_stack.push(1);
            node = node.NextNodes[i];
            i = 1;
            program_counter = 0;
            continue;
          }
          if (node.NextNodes.length > 0) {
            node_stack.push(node);
            index_stack.push(i);
            program_counter_stack.push(2);
            node = node.NextNodes[0];
            i = 1;
            program_counter = 0;
            continue;
          }
        }
        case 2: {
        }
      }
      if (node_stack.length == 0) {
        break;
      }
      node = node_stack.pop();
      i = index_stack.pop();
      program_counter = program_counter_stack.pop();
      if (program_counter == 1) {
        i++;
      }
    }
    result.pop();
    return result.join("\x00");
  }

  FromString(StringifiedMoveTree) {
    if (typeof StringifiedMoveTree != "string") {
      throw TypeError();
    }
    let contents = StringifiedMoveTree.trim().split("\x00");
    let i = 0;
    let content = "";
    let stack = [];
    let NewNode = new MoveTreeNode(new Move("", 0, 0), undefined, []);
    let pointer = NewNode;
    let move = null;
    let addingvariation = false;
    let bracketlevel = 0;
    for (i = 0; i < contents.length; i++) {
      content = contents[i];
      if (content == "") {
        continue;
      }
      if (content == "(") {
        if (addingvariation || i == 0) {
          throw SyntaxError("A variation line must be added after a move.");
        }
        stack.push(pointer);
        addingvariation = true;
        bracketlevel++;
      } else if (content == ")") {
        if (addingvariation) {
          throw SyntaxError("Cannot add empty variation lines.");
        }
        pointer = stack.pop();
        bracketlevel--;
        if (bracketlevel < 0) {
          throw SyntaxError("Bad bracket enclosure.");
        }
      } else {
        move = Move.FromString(content);
        if (addingvariation) {
          pointer = pointer.ParentNode();
          pointer.AddVariationNode(new MoveTreeNode(move, pointer, []));
          addingvariation = false;
          pointer = pointer.NextNodes[pointer.NextNodes.length - 1];
        } else {
          pointer.AddMainNode(new MoveTreeNode(move, pointer, []));
          pointer = pointer.NextMainNode();
        }
      }
    }
    if (bracketlevel > 0) {
      throw SyntaxError("Bad bracket enclosure.");
    }
    this.RootNode = NewNode;
    this.MainLineMove = [];
    pointer = this.RootNode;
    while (pointer.NextMainNode()) {
      pointer = pointer.NextMainNode();
      this.MainLineMove.push(pointer.Move.Move);
    }
  }

  Clone() {
    let other = new MoveTree();
    other.FromString(this.ToString());
    other.InitialHalfMoveNumber = this.InitialHalfMoveNumber;
    other.InitialMoverRound = this.InitialMoverRound;
    return other;
  }

  toString() {
    let result = [];
    function Traverse(Node) {
      if (Node instanceof MoveTreeNode) {
        let i = 0;
        if (Node.NextNodes.length > 0) {
          result.push(Node.NextNodes[0].Move.Move);
        } else {
          result.push(")");
        }
        for (i = 1; i < Node.NextNodes.length; i++) {
          result.push("(");
          result.push(Node.NextNodes[i].Move.Move);
          Traverse(Node.NextNodes[i]);
        }
        if (Node.NextNodes.length > 0) {
          Traverse(Node.NextNodes[0]);
        }
      }
    }
    Traverse(this.RootNode);
    result.pop();
    return result.join(" ");
  }
}
