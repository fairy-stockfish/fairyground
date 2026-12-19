import * as util from "./utility.js";
import * as moveutil from "./move.js";

export class PositionInformation {
  constructor() {
    this.UCIMove = "";
    this.CurrentMoveSAN = "";
    this.CurrentFEN = "";
    this.CurrentMoverRound = 0;
    this.CheckedSquares = [""];
    this.GameResult = "";
    this.TextBefore = "";
    this.TextAfter = "";
    this.Symbols = [""];
    this.LegalMoves = "";
    this.HiddenPieces = [""];
    this.PreviousNodeIdInList = -1;
  }

  static FromString(string) {
    if (typeof string != "string") {
      throw TypeError();
    }
    const result = new PositionInformation();
    const tokens = string.split("\x03");
    result.UCIMove = tokens[0];
    result.CurrentMoveSAN = tokens[1];
    result.CurrentFEN = tokens[2];
    result.CurrentMoverRound = parseInt(tokens[3]);
    result.CheckedSquares =
      tokens[4] == ""
        ? []
        : tokens[4]
            .split(" ")
            .map((value) => util.convertSquareToChessgroundXKey(value));
    result.GameResult = tokens[5];
    result.TextBefore = tokens[6];
    result.TextAfter = tokens[7];
    result.Symbols = tokens[8] == "" ? [] : tokens[8].split(" ");
    result.LegalMoves = tokens[9];
    result.HiddenPieces = util.getHiddenDroppablePiece(
      result.CurrentFEN,
      result.CurrentMoverRound == 0,
      result.LegalMoves,
    );
    result.PreviousNodeIdInList = parseInt(tokens[10]);
    return result;
  }
}

export var ParseStringifiedGameStateInformationTree = (stringified_tree) => {
  if (typeof stringified_tree != "string") {
    throw TypeError();
  }
  const parts = stringified_tree.split("\x01");
  const headers = parts[0].split("\x02");
  const tokens = parts[1].split("\x02");
  let i = 0,
    j = 0;
  let token;
  let result_headers = new Map([["", ""]]);
  let tree = new moveutil.MoveTree();
  let position_information;
  let prev_node_id;
  let current_node = tree.RootNode;
  let nodes = [];
  let symbol_number;
  result_headers.clear();
  for (i = 0; i < headers.length; i++) {
    token = headers[i].split("\x03");
    result_headers.set(token[0], token[1]);
  }
  const fen = result_headers.get("FEN");
  if (!fen) {
    return null;
  }
  const fenlist = fen.split(" ");
  let initial_move_number = parseInt(fenlist[fenlist.length - 1]);
  let side_to_move = 0;
  if (isNaN(initial_move_number)) {
    initial_move_number = 1;
  }
  if (fenlist[1] == "b") {
    side_to_move = 1;
  }
  tree.SetInitialCondition(initial_move_number, side_to_move, 2);
  for (i = 0; i < tokens.length; i++) {
    position_information = PositionInformation.FromString(tokens[i]);
    prev_node_id = position_information.PreviousNodeIdInList;
    if (!isNaN(prev_node_id) && prev_node_id < nodes.length) {
      if (prev_node_id < 0) {
        current_node = tree.RootNode;
      } else {
        current_node = new moveutil.MoveTreeNode(
          new moveutil.Move("", 0, 0),
          nodes[prev_node_id],
          [],
        );
        nodes[prev_node_id].NextNodes.push(current_node);
      }
      current_node.Move.TextAfter = position_information.TextAfter;
      current_node.Move.TextBefore = position_information.TextBefore;
      for (j = 0; j < position_information.Symbols.length; j++) {
        symbol_number = parseInt(position_information.Symbols[j].slice(1));
        if (symbol_number >= 1 && symbol_number <= moveutil.Symbols.length) {
          current_node.Move.Symbol = moveutil.Symbols[symbol_number - 1];
        }
      }
      current_node.AdditionalInformation = position_information;
      nodes.push(current_node);
    }
  }
  return {
    headers: result_headers,
    tree: tree,
  };
};

export var Free = function () {
  ParseStringifiedGameStateInformationTree = null;
  Free = null;
};
