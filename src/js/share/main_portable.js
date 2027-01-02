import * as fairyview from "./fairyview.js";
import * as gamestate from "./gamestate.js";

const app_icon = MACRO_EXPANDS_TO_APP_ICON;

const stringified_movetree = MACRO_EXPANDS_TO_STRINGIFIED_MOVETREE;
const pgn = MACRO_EXPANDS_TO_PGN;
const ini = MACRO_EXPANDS_TO_INI;
const css = MACRO_EXPANDS_TO_CSS;
const analysis_url = MACRO_EXPANDS_TO_ANALYSIS_URL;

let variants_ini = ini || "",
  PGN = pgn || "",
  coordinate_index = MACRO_EXPANDS_TO_COORDINATE_INDEX,
  current_move = MACRO_EXPANDS_TO_CURRENT_MOVE,
  orientation = MACRO_EXPANDS_TO_ORIENTATION,
  move_history_style = MACRO_EXPANDS_TO_MOVE_HISTORY_STYLE;
let show_title = true,
  show_viewer = true,
  show_move_history = true,
  show_game_information = false,
  use_custom_graphics = true;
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
  let pgn =
    gamestate.ParseStringifiedGameStateInformationTree(stringified_movetree);
  let variant = (pgn.headers.get("Variant") || "chess").toLowerCase();
  if (variant == "standard") {
    variant = "chess";
  }
  let is960 = variant.endsWith("960");
  variant = variant.replace(/960$/, "");
  let fen = pgn.headers.get("FEN");
  let tree = pgn.tree;
  let config = new fairyview.FairyViewConfig(
    tree,
    variants_ini,
    PGN,
    coordinate_index,
    orientation,
    current_move,
  );
  if (!fen) {
    DisplayErrorMessage("Error: FEN must be specified in portable version");
    return;
  }
  config.PGNHeaders = pgn.headers;
  config.IsCapturesToHand = Boolean(pgn.headers.get("IsCapturesToHand"));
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
  config.AnalysisBoardURL = analysis_url;
  config.LogoURL = app_icon;
  let fairyviewcontainer = document.createElement("div");
  fairyviewcontainer.classList.add("fairyview-container");
  document.body.appendChild(fairyviewcontainer);
  FairyViewInstance = new fairyview.FairyView(fairyviewcontainer, config);
  window.addEventListener("resize", () => {
    FairyViewInstance.CalculateElementSize(
      window.innerWidth,
      window.innerHeight,
    );
  });
  FairyViewInstance.CalculateElementSize(window.innerWidth, window.innerHeight);
  console.log("Page load took " + String(Date.now() - start_time) + "ms.");

  // Free Game state library as we no longer use it.
  gamestate.Free();
}

function main() {
  const icon_element = document.createElement("link");
  icon_element.rel = "icon";
  icon_element.type = "image/png";
  icon_element.href = app_icon;
  document.head.appendChild(icon_element);
  const css_element = document.createElement("style");
  css_element.textContent = css;
  document.head.appendChild(css_element);
  AfterInitialization();
}

main();
