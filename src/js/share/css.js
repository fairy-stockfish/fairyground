import * as colorutil from "../colorUtil.js";

// Latin-1 only
export var StringToUint8Array = function (str) {
  if (typeof str != "string") {
    throw TypeError();
  }
  const uint8 = new Uint8Array(str.length);
  let i = 0;
  for (i = 0; i < str.length; i++) {
    uint8[i] = str.charCodeAt(i);
  }
  return uint8;
};

// Latin-1 only
var Uint8ArrayToString = function (buffer) {
  if (!(buffer instanceof Uint8Array)) {
    throw TypeError();
  }
  const CHUNK = 32768;
  let s = [];
  for (let i = 0; i < buffer.length; i += CHUNK) {
    s.push(String.fromCharCode(...buffer.subarray(i, i + CHUNK)));
  }
  return s.join("");
};

var ArrayBufferToMap = function (FileArrayBuffer) {
  if (!(FileArrayBuffer instanceof ArrayBuffer)) {
    throw TypeError();
  }
  const uint8 = new Uint8Array(FileArrayBuffer);
  const result = new Map([["", ""]]);
  let i = 0;
  let state = 0;
  let length = 0;
  let key;
  let value;
  result.clear();
  while (i < uint8.length) {
    if (uint8.length - i < 4) {
      console.error("File is truncated.");
      return null;
    }
    length =
      uint8[i] +
      (uint8[i + 1] << 8) +
      (uint8[i + 2] << 16) +
      (uint8[i + 3] << 24);
    i += 4;
    if (i + length > uint8.length) {
      console.error("File is truncated.");
      return null;
    }
    if (state == 0) {
      key = Uint8ArrayToString(uint8.subarray(i, i + length));
      state = 1;
    } else if (state == 1) {
      value = Uint8ArrayToString(uint8.subarray(i, i + length));
      result.set(key, value);
      state = 0;
    } else {
      return null;
    }
    i += length;
  }
  if (state == 1) {
    console.error("File is truncated.");
    return null;
  }
  return result;
};

var FileStringToDataURL = function (FileString) {
  if (typeof FileString != "string") {
    throw TypeError();
  }
  if (!FileString.startsWith("file:")) {
    return FileString;
  }
  const comma_index = FileString.indexOf(",");
  if (comma_index < 0) {
    return "";
  }
  return `data:${FileString.slice(5, comma_index)};base64,${btoa(FileString.slice(comma_index + 1))}`;
};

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

export var StyleFileToCSS = function (FileArrayBuffer) {
  if (!(FileArrayBuffer instanceof ArrayBuffer)) {
    throw TypeError();
  }
  // Avoid DOM XSS attacks
  function sanitize(url) {
    if (typeof url != "string") {
      return null;
    }
    let actual_url = "";
    if (url.startsWith("./")) {
      let path = window.location.pathname.split("/");
      path.pop();
      actual_url = url.replace(
        "./",
        `${window.location.origin}${path.join("/")}/`,
      );
    } else {
      actual_url = url;
    }
    try {
      let url_object = new URL(actual_url);
      if (
        url_object.protocol != "http:" &&
        url_object.protocol != "https:" &&
        url_object.protocol != "data:"
      ) {
        return null;
      }
      actual_url = url_object.href;
    } catch {
      return null;
    }
    return actual_url
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"');
  }
  // Avoid DOM XSS attacks
  const piece_id_syntax_checker = new RegExp("^(w|b)(\\*|\\+?[A-Za-z])$");
  const map = ArrayBufferToMap(FileArrayBuffer);
  if (!map) {
    return null;
  }
  let css = [];
  let query_selector;
  map.forEach((value, key) => {
    if (key == "light") {
      css.push(
        `.userdefinedboard{--light-square-color:${colorutil.CSSColorToHex(value)}}`,
      );
    } else if (key == "dark") {
      css.push(
        `.userdefinedboard{--dark-square-color:${colorutil.CSSColorToHex(value)}}`,
      );
    } else if (key == "aspect") {
      css.push(
        `.userdefinedboard{--square-aspect-ratio:${parseFloat(value) || 1}}`,
      );
    } else if (key == "board") {
      css.push(
        `.userdefinedboard cg-board::before{background-image:url("${sanitize(FileStringToDataURL(value))}")}`,
      );
    } else if (piece_id_syntax_checker.test(key)) {
      if (key.startsWith("w")) {
        query_selector = PieceIDToChessgroundCSSSelector(key.slice(1), "white");
        css.push(
          `${query_selector}{background-image:url("${sanitize(FileStringToDataURL(value))}")}`,
        );
      } else if (key.startsWith("b")) {
        query_selector = PieceIDToChessgroundCSSSelector(key.slice(1), "black");
        css.push(
          `${query_selector}{background-image:url("${sanitize(FileStringToDataURL(value))}")}`,
        );
      }
    }
  });
  return css.join("");
};

export var Free = function () {
  StringToUint8Array = null;
  Uint8ArrayToString = null;
  ArrayBufferToMap = null;
  FileStringToDataURL = null;
  PieceIDToChessgroundCSSSelector = null;
  StyleFileToCSS = null;
  Free = null;
};
