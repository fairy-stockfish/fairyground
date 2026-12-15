const m = require("mithril");
import * as themeutil from "./chessgroundtheme.js";
import * as colorutil from "./colorUtil.js";

const CSSURLAbsolutePathToRelativePathMatcher = new RegExp(
  ".*?\\/assets\\/",
  "",
);

const transparent_background_image =
  "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHZpZXdCb3g9IjAgMCAyIDIiPgo8ZyBmaWxsPSIjZmZmIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMiIgaGVpZ2h0PSIyIi8+PC9nPjxnIGZpbGw9IiNjMGMwYzAiPjxyZWN0IHg9IjAiIHk9IjEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiLz48cmVjdCB4PSIxIiB5PSIwIiB3aWR0aD0iMSIgaGVpZ2h0PSIxIi8+PC9nPjwvc3ZnPg==";

// Latin-1 only
export function StringToUint8Array(str) {
  if (typeof str != "string") {
    throw TypeError();
  }
  const uint8 = new Uint8Array(str.length);
  let i = 0;
  for (i = 0; i < str.length; i++) {
    uint8[i] = str.charCodeAt(i);
  }
  return uint8;
}

// Latin-1 only
export function Uint8ArrayToString(buffer) {
  if (!(buffer instanceof Uint8Array)) {
    throw TypeError();
  }
  const CHUNK = 32768;
  let s = [];
  for (let i = 0; i < buffer.length; i += CHUNK) {
    s.push(String.fromCharCode(...buffer.subarray(i, i + CHUNK)));
  }
  return s.join("");
}

function Int32ToUint8(number) {
  if (typeof number != "number") {
    throw TypeError();
  }
  let num = number;
  if (number > 0x7fffffff) {
    num = 0x7fffffff;
  } else if (number < 0) {
    num = 0;
  }
  return [
    num & 0xff,
    (num & 0xff00) >> 8,
    (num & 0xff0000) >> 16,
    (num & 0x7f000000) >> 24,
  ];
}

// Latin-1 only
function StringToValue(string) {
  if (typeof string != "string") {
    throw TypeError();
  }
  if (typeof string != "string") {
    throw TypeError();
  }
  const uint8 = StringToUint8Array(`    ${string}`);
  const length_uint8 = Int32ToUint8(string.length);
  uint8[0] = length_uint8[0];
  uint8[1] = length_uint8[1];
  uint8[2] = length_uint8[2];
  uint8[3] = length_uint8[3];
  return uint8;
}

function MapToArrayBuffer(map) {
  if (!(map instanceof Map)) {
    throw TypeError();
  }
  let entries = [];
  let byte_length = 0;
  let _value;
  map.forEach((value, key) => {
    if (typeof key == "string" && typeof value == "string") {
      _value = StringToValue(key);
      byte_length += _value.length;
      entries.push(_value);
      _value = StringToValue(value);
      byte_length += _value.length;
      entries.push(_value);
    }
  });
  const result = new Uint8Array(byte_length);
  let i;
  byte_length = 0;
  for (i = 0; i < entries.length; i++) {
    result.set(entries[i], byte_length);
    byte_length += entries[i].length;
  }
  return result.buffer;
}

function ArrayBufferToMap(FileArrayBuffer) {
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
}

function DataURLToFileString(DataURL) {
  if (typeof DataURL != "string") {
    throw TypeError();
  }
  if (!DataURL.startsWith("data:")) {
    return DataURL;
  }
  const comma_index = DataURL.indexOf(",");
  const semicolon_index = DataURL.indexOf(";");
  if (comma_index < 0 || semicolon_index < 0 || comma_index < semicolon_index) {
    return "";
  }
  let file_string = "";
  if (DataURL.includes(";base64,")) {
    file_string = atob(DataURL.slice(comma_index + 1));
  } else {
    file_string = decodeURIComponent(DataURL.slice(comma_index + 1));
  }
  file_string = `file:${DataURL.slice(5, semicolon_index)},${file_string}`;
  return file_string;
}

function FileStringToDataURL(FileString) {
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
}

function PieceIDToChessgroundCSSSelector(PieceID, Orientation) {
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
}

export class CustomTheme {
  constructor(ThemeDetector) {
    if (!(ThemeDetector instanceof themeutil.ChessgroundThemeDetector)) {
      throw TypeError();
    }
    this.PieceImageURLsWhiteOrientation = new Map([["", ""]]);
    this.PieceImageURLsBlackOrientation = new Map([["", ""]]);
    this.BoardImageURL = "";
    this.ThemeDetector = ThemeDetector;
    this.SquareAspectRatio = 0;
    this.LightSquareColor = "";
    this.DarkSquareColor = "";
    this.PieceImageURLsWhiteOrientation.clear();
    this.PieceImageURLsBlackOrientation.clear();
  }

  ClearAll() {
    let i = 0;
    this.BoardImageURL = null;
    for (i = 0; i < themeutil.PieceCharacters.length; i++) {
      this.PieceImageURLsWhiteOrientation.set(themeutil.PieceCharacters[i], "");
      this.PieceImageURLsBlackOrientation.set(themeutil.PieceCharacters[i], "");
    }
  }

  ResetAll() {
    this.BoardImageURL = "";
    this.PieceImageURLsWhiteOrientation.clear();
    this.PieceImageURLsBlackOrientation.clear();
    this.SquareAspectRatio = 0;
    this.LightSquareColor = "";
    this.DarkSquareColor = "";
  }

  IsSquareAspectRatioDefault() {
    return this.SquareAspectRatio == 0;
  }

  IsSquareColorDefault(color) {
    if (color == "light") {
      return this.LightSquareColor == "";
    } else if (color == "dark") {
      return this.DarkSquareColor == "";
    } else {
      return false;
    }
  }

  SetBoardImage(FileBlob, OnFinishedCallback) {
    if (
      !(FileBlob instanceof Blob) ||
      typeof OnFinishedCallback != "function"
    ) {
      throw TypeError();
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target.result;
      if (typeof result == "string") {
        this.BoardImageURL = result;
        OnFinishedCallback();
      }
    };
    reader.onerror = () => {
      console.error("Error reading file: ", reader.error);
    };
    reader.readAsDataURL(FileBlob);
  }

  UnsetBoardImage() {
    this.BoardImageURL = "";
  }

  ClearBoardImage() {
    this.BoardImageURL = null;
  }

  IsBoardImageDefault() {
    return this.BoardImageURL == "";
  }

  IsBoardImageCleared() {
    return this.BoardImageURL == null;
  }

  GetBoardImageAspectRatio(OnFinishedCallback) {
    if (typeof OnFinishedCallback != "function") {
      throw TypeError();
    }
    const theme = this.ThemeDetector.GetThemes();
    const img = new Image();
    img.onload = () => {
      console.log(
        img.naturalWidth,
        img.naturalHeight,
        this.ThemeDetector.BoardWidth,
        this.ThemeDetector.BoardHeight,
      );
      OnFinishedCallback(
        ((img.naturalWidth / img.naturalHeight) *
          this.ThemeDetector.BoardHeight) /
          this.ThemeDetector.BoardWidth,
      );
    };
    if (this.BoardImageURL) {
      img.src = this.BoardImageURL;
    } else if (this.BoardImageURL == "") {
      img.src = theme.board;
    } else {
      OnFinishedCallback(null);
    }
  }

  SetPieceImage(PieceID, Orientation, FileBlob, OnFinishedCallback) {
    if (
      typeof PieceID != "string" ||
      typeof Orientation != "string" ||
      !(FileBlob instanceof Blob) ||
      typeof OnFinishedCallback != "function"
    ) {
      throw TypeError();
    }
    if (!themeutil.PieceCharacters.includes(PieceID)) {
      throw Error(`Invalid piece ID: ${PieceID}`);
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target.result;
      if (typeof result == "string") {
        if (Orientation == "white" || Orientation == "both") {
          this.PieceImageURLsWhiteOrientation.set(PieceID, result);
        }
        if (Orientation == "black" || Orientation == "both") {
          this.PieceImageURLsBlackOrientation.set(PieceID, result);
        }
        OnFinishedCallback();
      }
    };
    reader.onerror = (event) => {
      console.error("Error reading file: ", reader.error);
    };
    reader.readAsDataURL(FileBlob);
  }

  UnsetPieceImage(PieceID, Orientation) {
    if (typeof PieceID != "string" || typeof Orientation != "string") {
      throw TypeError();
    }
    if (Orientation == "white" || Orientation == "both") {
      this.PieceImageURLsWhiteOrientation.delete(PieceID);
    }
    if (Orientation == "black" || Orientation == "both") {
      this.PieceImageURLsBlackOrientation.delete(PieceID);
    }
  }

  ClearPieceImage(PieceID, Orientation) {
    if (typeof PieceID != "string" || typeof Orientation != "string") {
      throw TypeError();
    }
    if (Orientation == "white" || Orientation == "both") {
      this.PieceImageURLsWhiteOrientation.set(PieceID, "");
    }
    if (Orientation == "black" || Orientation == "both") {
      this.PieceImageURLsBlackOrientation.set(PieceID, "");
    }
  }

  IsPieceImageDefault(PieceID, Orientation) {
    if (typeof PieceID != "string" || typeof Orientation != "string") {
      throw TypeError();
    }
    if (Orientation == "white") {
      return !this.PieceImageURLsWhiteOrientation.has(PieceID);
    }
    if (Orientation == "black") {
      return !this.PieceImageURLsBlackOrientation.has(PieceID);
    }
    if (Orientation == "both") {
      return (
        !this.PieceImageURLsWhiteOrientation.has(PieceID) &&
        !this.PieceImageURLsBlackOrientation.has(PieceID)
      );
    }
    return false;
  }

  IsPieceImageCleared(PieceID, Orientation) {
    if (typeof PieceID != "string" || typeof Orientation != "string") {
      throw TypeError();
    }
    if (Orientation == "white") {
      return this.PieceImageURLsWhiteOrientation.get(PieceID) == "";
    }
    if (Orientation == "black") {
      return this.PieceImageURLsBlackOrientation.get(PieceID) == "";
    }
    if (Orientation == "both") {
      return (
        this.PieceImageURLsWhiteOrientation.get(PieceID) == "" &&
        this.PieceImageURLsBlackOrientation.get(PieceID) == ""
      );
    }
    return false;
  }

  ComputeStyle() {
    const result = new Map([["", ""]]);
    const original_orientation = this.ThemeDetector.Orientation;
    const white_orientation_pieces = new Map([["", ""]]);
    const black_orientation_pieces = new Map([["", ""]]);
    this.ThemeDetector.SetOrientation("white");
    const white_orientation_default_piece_theme =
      this.ThemeDetector.GetThemes();
    this.ThemeDetector.SetOrientation("black");
    const black_orientation_default_piece_theme =
      this.ThemeDetector.GetThemes();
    this.ThemeDetector.SetOrientation(original_orientation);
    const square_colors = this.ThemeDetector.GetInnerCoordinateColor();
    if (this.BoardImageURL) {
      result.set("board", this.BoardImageURL);
    } else if (this.BoardImageURL == "") {
      result.set("board", white_orientation_default_piece_theme.board);
    }
    white_orientation_default_piece_theme.pieces.forEach((value, key) => {
      white_orientation_pieces.set(key, value);
    });
    black_orientation_default_piece_theme.pieces.forEach((value, key) => {
      black_orientation_pieces.set(key, value);
    });
    this.PieceImageURLsWhiteOrientation.forEach((value, key) => {
      white_orientation_pieces.set(key, value);
    });
    this.PieceImageURLsBlackOrientation.forEach((value, key) => {
      black_orientation_pieces.set(key, value);
    });
    white_orientation_pieces.forEach((value, key) => {
      result.set(`w${key}`, value);
    });
    black_orientation_pieces.forEach((value, key) => {
      result.set(`b${key}`, value);
    });
    if (this.LightSquareColor) {
      result.set("light", this.LightSquareColor);
    } else {
      result.set("light", colorutil.CSSColorToHex(square_colors.light));
    }
    if (this.DarkSquareColor) {
      result.set("dark", this.DarkSquareColor);
    } else {
      result.set("dark", colorutil.CSSColorToHex(square_colors.dark));
    }
    if (this.SquareAspectRatio > 0) {
      result.set("aspect", `${this.SquareAspectRatio}`);
    } else {
      result.set("aspect", `${this.ThemeDetector.GetSquareAspectRatio()}`);
    }
    return result;
  }

  // Set all images whose URL start with "data:" or "http(s):" to "set" so that these images can be kept when user changes theme to others
  // Others URLs are considered as invalid and will change when user changes theme to others
  LoadFromCurrentStyle() {
    const original_orientation = this.ThemeDetector.Orientation;
    this.ThemeDetector.SetOrientation("white");
    const white_orientation_default_piece_theme =
      this.ThemeDetector.GetThemes();
    this.ThemeDetector.SetOrientation("black");
    const black_orientation_default_piece_theme =
      this.ThemeDetector.GetThemes();
    this.ThemeDetector.SetOrientation(original_orientation);
    const board_url = white_orientation_default_piece_theme.board;
    if (
      board_url.startsWith("data:") ||
      board_url.startsWith("http:") ||
      board_url.startsWith("https:")
    ) {
      this.BoardImageURL = board_url;
    } else if (board_url == "") {
      this.BoardImageURL = null;
    } else {
      this.BoardImageURL = "";
    }
    this.PieceImageURLsWhiteOrientation.clear();
    white_orientation_default_piece_theme.pieces.forEach((value, key) => {
      if (value == "") {
        this.PieceImageURLsWhiteOrientation.set(key, "");
      } else if (
        value.startsWith("data:") ||
        value.startsWith("http:") ||
        value.startsWith("https:")
      ) {
        this.PieceImageURLsWhiteOrientation.set(key, value);
      } else {
        this.PieceImageURLsWhiteOrientation.delete(key);
      }
    });
    this.PieceImageURLsBlackOrientation.clear();
    black_orientation_default_piece_theme.pieces.forEach((value, key) => {
      if (value == "") {
        this.PieceImageURLsBlackOrientation.set(key, "");
      } else if (
        value.startsWith("data:") ||
        value.startsWith("http:") ||
        value.startsWith("https:")
      ) {
        this.PieceImageURLsBlackOrientation.set(key, value);
      } else {
        this.PieceImageURLsBlackOrientation.delete(key);
      }
    });
    this.SquareAspectRatio = this.ThemeDetector.GetSquareAspectRatio();
    const square_colors = this.ThemeDetector.GetInnerCoordinateColor();
    this.LightSquareColor = colorutil.CSSColorToHex(square_colors.light);
    this.DarkSquareColor = colorutil.CSSColorToHex(square_colors.dark);
  }

  ResetSquareAspectRatio() {
    this.SquareAspectRatio = 0;
  }

  GenerateCSS() {
    function absolute_path_to_relative_path(url) {
      if (typeof url != "string") {
        return null;
      }
      if (url.startsWith("data:")) {
        return url;
      } else if (url.startsWith("blob:")) {
        return "";
      } else {
        return url.replace(
          CSSURLAbsolutePathToRelativePathMatcher,
          "./assets/",
        );
      }
    }
    const style = this.ComputeStyle();
    const piece_characters = themeutil.PieceCharacters;
    let css = [
      `.userdefinedboard{--dark-square-color:${style.get("dark")};--light-square-color:${style.get("light")};--square-aspect-ratio:${style.get("aspect")}}`,
    ];
    let query_selector = "";
    let i = 0;
    let value = style.get("board");
    if (value) {
      css.push(
        `.userdefinedboard cg-board::before{background-image:url("${absolute_path_to_relative_path(value)}")}`,
      );
    }
    for (i = 0; i < piece_characters.length; i++) {
      value = style.get(`w${piece_characters[i]}`);
      if (value) {
        query_selector = PieceIDToChessgroundCSSSelector(
          piece_characters[i],
          "white",
        );
        css.push(
          `${query_selector}{background-image:url("${absolute_path_to_relative_path(value)}")}`,
        );
      }
    }
    for (i = 0; i < piece_characters.length; i++) {
      value = style.get(`b${piece_characters[i]}`);
      if (value) {
        query_selector = PieceIDToChessgroundCSSSelector(
          piece_characters[i],
          "black",
        );
        css.push(
          `${query_selector}{background-image:url("${absolute_path_to_relative_path(value)}")}`,
        );
      }
    }
    return css.join("");
  }

  ToStyleFile() {
    function to_relative(url) {
      if (typeof url != "string") {
        return "";
      }
      let result = "";
      if (url.startsWith("data:")) {
        result = url;
      } else if (url.startsWith("blob:")) {
        result = "";
      } else {
        result = url.replace(
          CSSURLAbsolutePathToRelativePathMatcher,
          "./assets/",
        );
      }
      return DataURLToFileString(result);
    }
    const style = this.ComputeStyle();
    const piece_characters = themeutil.PieceCharacters;
    const result = new Map([
      ["dark", style.get("dark") ?? ""],
      ["light", style.get("light") ?? ""],
      ["aspect", style.get("aspect") ?? ""],
    ]);
    let i = 0;
    let value = style.get("board");
    if (value) {
      result.set("board", to_relative(value));
    }
    for (i = 0; i < piece_characters.length; i++) {
      value = style.get(`w${piece_characters[i]}`);
      if (value) {
        result.set(`w${piece_characters[i]}`, to_relative(value));
      }
    }
    for (i = 0; i < piece_characters.length; i++) {
      value = style.get(`b${piece_characters[i]}`);
      if (value) {
        result.set(`b${piece_characters[i]}`, to_relative(value));
      }
    }
    return MapToArrayBuffer(result);
  }

  FromStyleFile(FileArrayBuffer) {
    if (!(FileArrayBuffer instanceof ArrayBuffer)) {
      throw TypeError();
    }
    const map = ArrayBufferToMap(FileArrayBuffer);
    if (!map) {
      return false;
    }
    this.ClearAll();
    map.forEach((value, key) => {
      if (key == "light") {
        this.LightSquareColor = value;
      } else if (key == "dark") {
        this.DarkSquareColor = value;
      } else if (key == "aspect") {
        this.SquareAspectRatio = parseFloat(value) || 0;
      } else if (key == "board") {
        this.BoardImageURL = FileStringToDataURL(value);
      } else if (key.startsWith("w")) {
        this.PieceImageURLsWhiteOrientation.set(
          key.substring(1),
          FileStringToDataURL(value),
        );
      } else if (key.startsWith("b")) {
        this.PieceImageURLsBlackOrientation.set(
          key.substring(1),
          FileStringToDataURL(value),
        );
      }
    });
    return true;
  }
}

export class CustomThemeApp {
  constructor(Container, ThemeDetector) {
    if (
      !(Container instanceof HTMLElement) ||
      !(ThemeDetector instanceof themeutil.ChessgroundThemeDetector)
    ) {
      throw TypeError();
    }
    this.Container = Container;
    this.CustomThemeHandler = new CustomTheme(ThemeDetector);
    this.SameImageOnBothOrientation = true;
    this._Render = this.Render.bind(this);
  }

  Render() {
    function generate_row(
      title,
      bg_url,
      onchange,
      onreset,
      onclear,
      reset_disabled,
      clear_disabled,
    ) {
      return m("div.custom-theme-row", [
        m("p.custom-theme-title", title),
        m("div.custom-theme-img", {
          style: bg_url
            ? `background-image:url("${bg_url}"),url("${transparent_background_image}");`
            : "",
        }),
        m("div.custom-theme-actions", [
          m("input[type=file]", {
            accept: "image/*",
            onchange: onchange,
          }),
          m(
            "button.sm",
            {
              onclick: onreset,
              disabled: reset_disabled,
              title: reset_disabled
                ? "The image is already using the image provided by current theme. Images will change when you change board or piece theme.\nNote: If you are using user defined graphics as your current theme, please select another theme to see the change."
                : "Click to reset the image to the image provided by current theme. Images will change when you change board or piece theme.\nNote: If you are using user defined graphics as your current theme, please select another theme to see the change.",
            },
            "Reset image",
          ),
          m(
            "button.sm",
            {
              onclick: onclear,
              disabled: clear_disabled,
              title: clear_disabled
                ? "The image is already cleared."
                : "Click to not use any image on this piece or the board, which can reduce generated CSS file size.",
            },
            "Clear image",
          ),
        ]),
      ]);
    }
    function generate_color_selection_row(
      title,
      color_hex,
      onchange,
      onreset,
      reset_disabled,
    ) {
      return m("div.custom-theme-input", [
        m("p.custom-theme-title", title),
        m("input[type=color]", {
          title:
            "Choose color of light / dark square here, which is used in inner board coordinates.",
          onchange: onchange,
          value: color_hex,
        }),
        m(
          "button",
          {
            type: "button",
            title:
              "Click to reset color of light / dark square to current theme's color. Color will change when you change board theme.",
            onclick: onreset,
            disabled: reset_disabled,
          },
          "Reset",
        ),
      ]);
    }
    function piece_name(piece_id, orientation) {
      if (piece_id == "*") {
        return "Wall square";
      }
      const promoted = piece_id.charAt(0) == "+";
      const letter = promoted ? piece_id.charAt(1) : piece_id.charAt(0);
      if (!letter) {
        return null;
      }
      const white = letter == letter.toUpperCase();
      const orientation_info =
        orientation == "white"
          ? "Orientation: First mover"
          : orientation == "black"
            ? "Orientation: Second mover"
            : "";
      return `${promoted ? "Promoted" : ""} ${letter} piece (${white ? "First" : "Second"} mover)${orientation_info ? "\n" + orientation_info : ""}`;
    }
    const style = this.CustomThemeHandler.ComputeStyle();
    let vnodes = [];
    let i = 0;
    vnodes.push(
      m("div.custom-theme-input", [
        m("p.custom-theme-title", "Batch image operation"),
        m(
          "button.danger",
          {
            type: "button",
            title:
              "Click to reset everything to the data provided by the current theme. Images will change when you change board or piece theme.\nNote: If you are using user defined graphics as your current theme, please select another theme to see the change.",
            onclick: () => {
              this.CustomThemeHandler.ResetAll();
              this.Render();
            },
          },
          "Reset all",
        ),
        m(
          "button.danger",
          {
            type: "button",
            title: "Click to clear all images.",
            onclick: () => {
              this.CustomThemeHandler.ClearAll();
              this.Render();
            },
          },
          "Clear all",
        ),
      ]),
    );
    vnodes.push(
      generate_color_selection_row(
        "Light square color",
        style.get("light"),
        (e) => {
          this.CustomThemeHandler.LightSquareColor = e.target.value;
          this.Render();
        },
        () => {
          this.CustomThemeHandler.LightSquareColor = "";
          this.Render();
        },
        this.CustomThemeHandler.IsSquareColorDefault("light"),
      ),
    );
    vnodes.push(
      generate_color_selection_row(
        "Dark square color",
        style.get("dark"),
        (e) => {
          this.CustomThemeHandler.DarkSquareColor = e.target.value;
          this.Render();
        },
        () => {
          this.CustomThemeHandler.DarkSquareColor = "";
          this.Render();
        },
        this.CustomThemeHandler.IsSquareColorDefault("dark"),
      ),
    );
    vnodes.push(
      m("div.custom-theme-input", [
        m("p.custom-theme-title", "Square aspect ratio"),
        m("input[type=number]", {
          value: parseFloat(style.get("aspect")).toFixed(3),
          min: 0.1,
          max: 10,
          step: 0.001,
          title:
            "Change square aspect ratio here if the square's width and height of the board is different (e.g. Shogi). The value is square width ÷ square height.",
          onchange: (e) => {
            const value = parseFloat(e.target.value);
            if (value && value >= 0.1 && value <= 10) {
              this.CustomThemeHandler.SquareAspectRatio = value;
            } else {
              this.CustomThemeHandler.SquareAspectRatio = 1;
            }
          },
        }),
        m(
          "button",
          {
            type: "button",
            title:
              "Click to reset aspect ratio to current theme's aspect ratio.",
            onclick: () => {
              this.CustomThemeHandler.ResetSquareAspectRatio();
              this.Render();
            },
            disabled: this.CustomThemeHandler.IsSquareAspectRatioDefault(),
          },
          "Reset",
        ),
        m(
          "button",
          {
            type: "button",
            title:
              "Click to detect square aspect ratio based on current board image.",
            onclick: () => {
              this.CustomThemeHandler.GetBoardImageAspectRatio((value) => {
                if (typeof value == "number") {
                  this.CustomThemeHandler.SquareAspectRatio = value;
                  this.Render();
                } else {
                  window.alert("Image is empty or invalid.");
                }
              });
            },
          },
          "Detect",
        ),
      ]),
    );
    vnodes.push(
      generate_row(
        "Board image",
        style.get("board"),
        (e) => {
          const selected = e.currentTarget.files[0];
          if (selected) {
            this.CustomThemeHandler.SetBoardImage(selected, this._Render);
          }
        },
        () => {
          this.CustomThemeHandler.UnsetBoardImage();
          this.Render();
        },
        () => {
          this.CustomThemeHandler.ClearBoardImage();
          this.Render();
        },
        this.CustomThemeHandler.IsBoardImageDefault(),
        this.CustomThemeHandler.IsBoardImageCleared(),
      ),
    );
    if (!this.SameImageOnBothOrientation) {
      vnodes.push(
        m("p.custom-theme-orientation", "Board orientation: First mover"),
      );
    }
    const show_orientation = this.SameImageOnBothOrientation ? "" : "white";
    for (i = 0; i < themeutil.PieceCharacters.length; i++) {
      let piece_id = themeutil.PieceCharacters[i];
      vnodes.push(
        generate_row(
          piece_name(piece_id, show_orientation),
          style.get(`w${piece_id}`),
          (e) => {
            const selected = e.currentTarget.files[0];
            if (selected) {
              this.CustomThemeHandler.SetPieceImage(
                piece_id,
                this.SameImageOnBothOrientation ? "both" : "white",
                selected,
                this._Render,
              );
            }
          },
          () => {
            this.CustomThemeHandler.UnsetPieceImage(
              piece_id,
              this.SameImageOnBothOrientation ? "both" : "white",
            );
            this.Render();
          },
          () => {
            this.CustomThemeHandler.ClearPieceImage(
              piece_id,
              this.SameImageOnBothOrientation ? "both" : "white",
            );
            this.Render();
          },
          this.CustomThemeHandler.IsPieceImageDefault(
            piece_id,
            this.SameImageOnBothOrientation ? "both" : "white",
          ),
          this.CustomThemeHandler.IsPieceImageCleared(
            piece_id,
            this.SameImageOnBothOrientation ? "both" : "white",
          ),
        ),
      );
      // console.log(style.get(`w${piece_id}`));
    }
    if (!this.SameImageOnBothOrientation) {
      vnodes.push(
        m("p.custom-theme-orientation", "Board orientation: Second mover"),
      );
      for (i = 0; i < themeutil.PieceCharacters.length; i++) {
        let piece_id = themeutil.PieceCharacters[i];
        vnodes.push(
          generate_row(
            piece_name(piece_id, "black"),
            style.get(`b${piece_id}`),
            (e) => {
              const selected = e.currentTarget.files[0];
              if (selected) {
                this.CustomThemeHandler.SetPieceImage(
                  piece_id,
                  "black",
                  selected,
                  this._Render,
                );
              }
            },
            () => {
              this.CustomThemeHandler.UnsetPieceImage(piece_id, "black");
              this.Render();
            },
            () => {
              this.CustomThemeHandler.ClearPieceImage(piece_id, "black");
              this.Render();
            },
            this.CustomThemeHandler.IsPieceImageDefault(piece_id, "black"),
            this.CustomThemeHandler.IsPieceImageCleared(piece_id, "black"),
          ),
        );
      }
    }
    m.render(this.Container, vnodes);
  }

  GenerateCSS() {
    return this.CustomThemeHandler.GenerateCSS();
  }

  LoadCurrentStyle(UseDefaultForUndefinedImage = false) {
    this.CustomThemeHandler.LoadFromCurrentStyle(UseDefaultForUndefinedImage);
    this.Render();
  }

  LoadFromStyleFileAndGetCSS(FileArrayBuffer) {
    if (!(FileArrayBuffer instanceof ArrayBuffer)) {
      throw TypeError();
    }
    if (this.CustomThemeHandler.FromStyleFile(FileArrayBuffer)) {
      return this.CustomThemeHandler.GenerateCSS();
    } else {
      return null;
    }
  }

  ToStyleFile() {
    return this.CustomThemeHandler.ToStyleFile();
  }
}
