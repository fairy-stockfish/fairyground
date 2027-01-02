export const PieceCharacters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "+A",
  "+B",
  "+C",
  "+D",
  "+E",
  "+F",
  "+G",
  "+H",
  "+I",
  "+J",
  "+K",
  "+L",
  "+M",
  "+N",
  "+O",
  "+P",
  "+Q",
  "+R",
  "+S",
  "+T",
  "+U",
  "+V",
  "+W",
  "+X",
  "+Y",
  "+Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "+a",
  "+b",
  "+c",
  "+d",
  "+e",
  "+f",
  "+g",
  "+h",
  "+i",
  "+j",
  "+k",
  "+l",
  "+m",
  "+n",
  "+o",
  "+p",
  "+q",
  "+r",
  "+s",
  "+t",
  "+u",
  "+v",
  "+w",
  "+x",
  "+y",
  "+z",
  "*",
];
const URLCSSSyntaxMatcher = new RegExp("url\\(('|\")|('|\")\\)", "g");

function ReplaceURLCSSFunction(CSSDeclaration) {
  if (typeof CSSDeclaration != "string") {
    throw TypeError();
  }
  if (!CSSDeclaration.startsWith("url(")) {
    return "";
  }
  return CSSDeclaration.replace(URLCSSSyntaxMatcher, "");
}

export class ChessgroundThemeDetector {
  constructor(Container) {
    if (!(Container instanceof HTMLElement)) {
      throw TypeError();
    }
    let i = 0,
      j = 0,
      item,
      elem;
    this.Container = Container;
    this.Wrapper = document.createElement("div");
    this.Wrapper.classList.value =
      "chessground-theme-detector inner merida blueboard board8x8";
    this.ChessgroundWrapper = document.createElement("div");
    this.ChessgroundWrapper.classList.add("cg-wrap");
    this.ChessgroundWrapper.classList.add("orientation-white");
    this.ChessgroundWrapper.classList.add("theme-detector");
    this.Orientation = "white";
    this.Board = document.createElement("cg-board");
    let coordinategroup = document.createElement("coords");
    this.LightSquareInnerCoordinate = document.createElement("coord");
    this.LightSquareInnerCoordinate.classList.add("light");
    this.DarkSquareInnerCoordinate = document.createElement("coord");
    this.DarkSquareInnerCoordinate.classList.add("dark");
    coordinategroup.appendChild(this.LightSquareInnerCoordinate);
    coordinategroup.appendChild(this.DarkSquareInnerCoordinate);
    this.ChessgroundWrapper.appendChild(this.Board);
    this.ChessgroundWrapper.appendChild(coordinategroup);
    this.Wrapper.appendChild(this.ChessgroundWrapper);
    this.Pieces = [];
    this.PieceDiagrams = [];
    this.BoardWidth = 8;
    this.BoardHeight = 8;
    this.PieceTheme = "default";
    this.BoardTheme = "defaultboard";
    this.CachedTheme = null;
    this.CachedPieceDiagrams = null;
    this.CachedInnerCoordinateColor = null;
    this.CachedSquareAspectRatio = null;
    for (i = 0; i < PieceCharacters.length; i++) {
      for (j = 0; j < 2; j++) {
        elem = document.createElement("piece");
        item = PieceCharacters[i];
        if (item.startsWith("+")) {
          elem.classList.add(`p${item[1].toLowerCase()}-piece`);
          if (j) {
            elem.classList.add("diagram");
          }
          if (item.charCodeAt(1) >= 65 && item.charCodeAt(1) <= 90) {
            elem.classList.add("white");
          } else if (item.charCodeAt(1) >= 97 && item.charCodeAt(1) <= 122) {
            elem.classList.add("black");
          }
        } else {
          if (item == "*") {
            elem.classList.add("_-piece");
          } else {
            elem.classList.add(`${item[0].toLowerCase()}-piece`);
            if (j) {
              elem.classList.add("diagram");
            }
            if (item.charCodeAt(0) >= 65 && item.charCodeAt(0) <= 90) {
              elem.classList.add("white");
            } else if (item.charCodeAt(0) >= 97 && item.charCodeAt(0) <= 122) {
              elem.classList.add("black");
            }
          }
        }
        if (j) {
          this.PieceDiagrams.push(elem);
        } else {
          this.Pieces.push(elem);
        }
        this.ChessgroundWrapper.appendChild(elem);
      }
    }
    Container.appendChild(this.Wrapper);
  }

  destructor() {}

  ClearCache() {
    this.CachedTheme = null;
    this.CachedPieceDiagrams = null;
    this.CachedInnerCoordinateColor = null;
    this.CachedSquareAspectRatio = null;
  }

  SetOrientation(Orientation) {
    if (typeof Orientation != "string") {
      throw TypeError();
    }
    if (Orientation == "white") {
      this.ChessgroundWrapper.classList.add("orientation-white");
      this.ChessgroundWrapper.classList.remove("orientation-black");
    } else {
      this.ChessgroundWrapper.classList.remove("orientation-white");
      this.ChessgroundWrapper.classList.add("orientation-black");
    }
    this.Orientation = Orientation;
    this.ClearCache();
  }

  ToggleOrientation() {
    if (this.Orientation == "white") {
      this.ChessgroundWrapper.classList.remove("orientation-white");
      this.ChessgroundWrapper.classList.add("orientation-black");
      this.Orientation = "black";
    } else {
      this.ChessgroundWrapper.classList.add("orientation-white");
      this.ChessgroundWrapper.classList.remove("orientation-black");
      this.Orientation = "white";
    }
    this.ClearCache();
  }

  SetThemes(PieceThemeTag, BoardThemeTag) {
    if (typeof PieceThemeTag != "string" || typeof BoardThemeTag != "string") {
      throw TypeError();
    }
    this.PieceTheme = PieceThemeTag;
    this.BoardTheme = BoardThemeTag;
    this.Wrapper.classList.value = `chessground-theme-detector inner ${PieceThemeTag} ${BoardThemeTag} board${this.BoardWidth}x${this.BoardHeight}`;
    this.ClearCache();
  }

  SetBoardDimensions(BoardWidth, BoardHeight) {
    if (typeof BoardWidth != "number" || typeof BoardHeight != "number") {
      throw TypeError();
    }
    this.BoardWidth = BoardWidth;
    this.BoardHeight = BoardHeight;
    this.Wrapper.classList.value = `chessground-theme-detector inner ${this.PieceTheme} ${this.BoardTheme} board${BoardWidth}x${BoardHeight}`;
    this.ClearCache();
  }

  GetThemes() {
    if (this.CachedTheme) {
      return this.CachedTheme;
    }
    let i = 0;
    let style = getComputedStyle(this.Board, "::before");
    let boardimgurl = ReplaceURLCSSFunction(style.backgroundImage);
    let pieceimgurlmap = new Map();
    for (i = 0; i < PieceCharacters.length; i++) {
      style = getComputedStyle(this.Pieces[i]);
      pieceimgurlmap.set(
        PieceCharacters[i],
        ReplaceURLCSSFunction(style.backgroundImage),
      );
    }
    this.CachedTheme = { board: boardimgurl, pieces: pieceimgurlmap };
    return this.CachedTheme;
  }

  GetPieceDiagrams() {
    if (this.CachedPieceDiagrams) {
      return this.CachedPieceDiagrams;
    }
    let i = 0;
    let style;
    let pieceimgurlmap = new Map();
    for (i = 0; i < PieceCharacters.length; i++) {
      style = getComputedStyle(this.PieceDiagrams[i]);
      pieceimgurlmap.set(
        PieceCharacters[i],
        ReplaceURLCSSFunction(style.backgroundImage),
      );
    }
    this.CachedPieceDiagrams = pieceimgurlmap;
    return pieceimgurlmap;
  }

  GetInnerCoordinateColor() {
    if (this.CachedInnerCoordinateColor) {
      return this.CachedInnerCoordinateColor;
    }
    this.CachedInnerCoordinateColor = {
      light: getComputedStyle(this.LightSquareInnerCoordinate).color,
      dark: getComputedStyle(this.DarkSquareInnerCoordinate).color,
    };
    return this.CachedInnerCoordinateColor;
  }

  GetSquareAspectRatio() {
    if (this.CachedSquareAspectRatio) {
      return this.CachedSquareAspectRatio;
    }
    this.CachedSquareAspectRatio =
      parseFloat(
        getComputedStyle(this.Board).getPropertyValue("--square-aspect-ratio"),
      ) || 1;
    return this.CachedSquareAspectRatio;
  }
}
