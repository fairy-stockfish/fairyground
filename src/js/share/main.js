import * as queryutil from "./decompression.js";
import * as pgnutil from "./pgn.js";
import * as ffishlib from "./ffish.js";
import * as fairyview from "./fairyview.js";
import * as cssutil from "./css.js";
import * as gamestate from "./gamestate.js";

const fake_url = new URL(window.location.href.replace("#", "?"));
const params = new URLSearchParams(fake_url.search);
const variants_ini_raw = params.get("ini");
const PGN_raw = params.get("pgn");
const CSS_raw = params.get("css");
const notation_raw = params.get("not");
const coordinate_raw = params.get("coo");
const ply_raw = params.get("ply");
const orientation_raw = params.get("ort");
const move_history_mode = params.get("mov");
const bool_options_raw = params.get("bol");
const theme = params.get("thm");

let variants_ini = "",
  PGN = "",
  notation_index = 1,
  coordinate_index = 0,
  current_move = "",
  orientation = 0,
  move_history_style = 0;
let show_title = true,
  show_viewer = true,
  show_move_history = true,
  show_game_information = true,
  use_custom_graphics = false;
let press_to_move = true,
  scroll_to_move = true,
  allow_drawing = true;
var FairyViewInstance;
let start_time = Date.now();

function DisplayErrorMessage(Message) {
  if (typeof Message != "string") {
    throw TypeError();
  }
  let errdiv = document.createElement("div");
  errdiv.classList.add("error-message-div");
  let errmsg = document.createElement("p");
  errmsg.textContent = Message;
  errmsg.classList.add("error-message");
  errdiv.appendChild(errmsg);
  document.body.appendChild(errdiv);
}

function AfterInitialization() {
  if (variants_ini) {
    ffishlib.ffish.loadVariantConfig(variants_ini);
  }
  let pgn = pgnutil.ParseSinglePGN(PGN);
  let variant = (pgn.headers.get("Variant") || "chess").toLowerCase();
  if (variant == "standard") {
    variant = "chess";
  }
  let is960 = variant.endsWith("960");
  variant = variant.replace(/960$/, "");
  if (!ffishlib.ffish.variants().split(" ").includes(variant)) {
    DisplayErrorMessage(`Error: Cannot load variant: ${variant}`);
    return;
  }
  if (
    notation_index < 0 ||
    notation_index >= ffishlib.ffishnotationobjects.length
  ) {
    DisplayErrorMessage(
      `Error: Invalid move notation index: ${notation_index}`,
    );
    return;
  }
  let fen = pgn.headers.get("FEN") || ffishlib.ffish.startingFen(variant);
  let tree = pgnutil.ParsePGNMovesToMoveTree(
    pgn.moves,
    variant,
    is960,
    fen,
    ffishlib.ffishnotationobjects[1],
    ffishlib.ffishnotationobjects[notation_index],
    ffishlib.ffish,
  );
  let config = new fairyview.FairyViewConfig(
    tree,
    variants_ini,
    PGN,
    coordinate_index,
    orientation,
    current_move,
  );
  config.PGNHeaders = pgn.headers;
  config.IsCapturesToHand = ffishlib.ffish.capturesToHand(variant);
  config.InitialFEN = fen;
  config.MoveHistoryStyle = move_history_style;
  config.ShowTitle = show_title;
  config.ShowViewer = show_viewer;
  config.ShowMoveHistory = show_move_history;
  config.ShowGameInformation = show_game_information;
  config.KeyPressToMove = press_to_move;
  config.MouseScrollToMove = scroll_to_move;
  config.AllowDrawingsOnBoard = allow_drawing;
  config.UseCustomGraphics = use_custom_graphics;
  config.AnalysisBoardURL = window.location.href.replace("/embed", "/share");
  let fairyviewcontainer = document.createElement("div");
  fairyviewcontainer.classList.add("fairyview-container");
  document.body.appendChild(fairyviewcontainer);
  FairyViewInstance = new fairyview.FairyView(fairyviewcontainer, config);
  // let element = document.createElement("link");
  // element.setAttribute("rel", "stylesheet");
  // element.setAttribute(
  //   "href",
  //   "./assets/theme-piece-" + FairyViewInstance.Variant + ".css",
  // );
  // document.head.appendChild(element);
  // element = document.createElement("link");
  // element.setAttribute("rel", "stylesheet");
  // element.setAttribute(
  //   "href",
  //   "./assets/theme-board-" + FairyViewInstance.Variant + "board.css",
  // );
  // document.head.appendChild(element);
  window.addEventListener("resize", () => {
    FairyViewInstance.CalculateElementSize(
      window.innerWidth,
      window.innerHeight,
    );
  });
  FairyViewInstance.CalculateElementSize(window.innerWidth, window.innerHeight);
  console.log("Page load took " + String(Date.now() - start_time) + "ms.");

  // ffish.js consumes about 40MB of RAM, which is not good for embedded projects.
  // This become problematic especially when there are multiple emebedded FairyView instances.
  // Therefore we remove all references to ffish.js instance so that it is freed by garbage collector.
  ffishlib.Free();
  // Free LZMA library as we no longer use it.
  queryutil.Free();
  // Free PGN library as we no longer use it.
  pgnutil.Free();
  // Free CSS library as we no longer use it.
  cssutil.Free();
  // Free Game state library as we don't use it here.
  gamestate.Free();
}

function main() {
  try {
    if (theme) {
      let element = document.createElement("link");
      element.setAttribute("rel", "stylesheet");
      element.setAttribute("href", `./assets/theme-ui-${theme}.css`);
      document.head.appendChild(element);
    }
    if (CSS_raw) {
      let element = document.createElement("style");
      element.style = "text/css";
      element.textContent =
        cssutil.StyleFileToCSS(
          cssutil.StringToUint8Array(queryutil.DecodeQuery(CSS_raw)).buffer,
        ) ?? "";
      document.head.appendChild(element);
    }
    if (variants_ini_raw) {
      variants_ini = queryutil.DecodeQuery(variants_ini_raw);
    }
    if (PGN_raw) {
      PGN = queryutil.DecodeQuery(PGN_raw);
    }
    if (notation_raw) {
      notation_index = parseInt(notation_raw);
      if (isNaN(notation_index)) {
        throw Error();
      }
    }
    if (coordinate_raw) {
      coordinate_index = parseInt(coordinate_raw);
      if (isNaN(coordinate_index)) {
        throw Error();
      }
    }
    if (ply_raw) {
      current_move = ply_raw;
    }
    if (orientation_raw) {
      orientation = parseInt(orientation_raw);
      if (isNaN(orientation)) {
        throw Error();
      }
    }
    if (move_history_mode) {
      move_history_style = parseInt(move_history_mode);
      if (isNaN(move_history_style)) {
        throw Error();
      }
    }
    if (bool_options_raw) {
      if (bool_options_raw.length != 8) {
        throw Error();
      }
      if (bool_options_raw[0] == "0") {
        show_title = false;
      }
      if (bool_options_raw[1] == "0") {
        show_viewer = false;
      }
      if (bool_options_raw[2] == "0") {
        show_move_history = false;
      }
      if (bool_options_raw[3] == "0") {
        show_game_information = false;
      }
      if (bool_options_raw[4] == "0") {
        press_to_move = false;
      }
      if (bool_options_raw[5] == "0") {
        scroll_to_move = false;
      }
      if (bool_options_raw[6] == "0") {
        allow_drawing = false;
      }
      if (bool_options_raw[7] == "1") {
        use_custom_graphics = true;
      }
    }
  } catch (error) {
    console.error(error);
    DisplayErrorMessage("Error: Syntax error in URL queries");
    return;
  }
  ffishlib.InitializeFFishJSLibrary(() => {
    AfterInitialization();
  });
}

main();
