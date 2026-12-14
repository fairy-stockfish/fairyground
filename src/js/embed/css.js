var PieceIDToChessgroundCSSSelector = function (PieceID, Orientation) {
  if (typeof PieceID != "string" || typeof Orientation != "string") {
    throw TypeError();
  }
  let piece_id = "";
  let piece_color = "";
  let pocket_position = "";
  if (PieceID.startsWith("+")) {
    piece_id = `p${PieceID[1].toLowerCase()}-piece`;
    if (PieceID.charCodeAt(1) >= 65 && PieceID.charCodeAt(1) <= 90) {
      piece_color = "white";
    } else if (PieceID.charCodeAt(1) >= 97 && PieceID.charCodeAt(1) <= 122) {
      piece_color = "black";
    }
  } else {
    if (PieceID == "*") {
      piece_id = "_-piece";
    } else {
      piece_id = `${PieceID[0].toLowerCase()}-piece`;
      if (PieceID.charCodeAt(0) >= 65 && PieceID.charCodeAt(0) <= 90) {
        piece_color = "white";
      } else if (PieceID.charCodeAt(0) >= 97 && PieceID.charCodeAt(0) <= 122) {
        piece_color = "black";
      }
    }
  }
  if (piece_color == Orientation) {
    pocket_position = "bottom";
  } else {
    pocket_position = "top";
  }
  if (piece_color) {
    return `.userdefined .cg-wrap.orientation-${Orientation} piece.${piece_id}.${piece_color},.userdefined .cg-wrap.pocket-${pocket_position} piece.${piece_id}.${piece_color}`;
  } else {
    return `.userdefined .cg-wrap.orientation-${Orientation} piece.${piece_id}`;
  }
};

export var StyleFileToCSS = function (FileText) {
  if (typeof FileText != "string") {
    throw TypeError();
  }
  let entries = FileText.split("\x01");
  let entry = "";
  let key = "";
  let value = "";
  let i = 0;
  let css = [];
  for (i = 0; i < entries.length; i++) {
    entry = entries[i];
    key = entry.substring(0, entry.indexOf("\x02"));
    value = entry.substring(entry.indexOf("\x02") + 1);
    if (key == "light") {
      css.push(`.userdefinedboard{--light-square-color:${value}}`);
    } else if (key == "dark") {
      css.push(`.userdefinedboard{--dark-square-color:${value}}`);
    } else if (key == "aspect") {
      css.push(`.userdefinedboard{--square-aspect-ratio:${value}}`);
    } else if (key == "board") {
      css.push(
        `.userdefinedboard cg-board::before{background-image:url("${value}")}`,
      );
    } else if (key.startsWith("w")) {
      query_selector = PieceIDToChessgroundCSSSelector(key.slice(1), "white");
      css.push(`${query_selector}{background-image:url("${value}")}`);
    } else if (key.startsWith("b")) {
      query_selector = PieceIDToChessgroundCSSSelector(key.slice(1), "black");
      css.push(`${query_selector}{background-image:url("${value}")}`);
    }
  }
  return css.join("");
};

export var Free = function () {
  PieceIDToChessgroundCSSSelector = null;
  StyleFileToCSS = null;
  Free = null;
};
