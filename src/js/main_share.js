import * as lzmalib from "./lzma_c.js";
import * as mapfile from "./mapFile.js";

const MAX_URL_LENGTH = 2097152;
const MAX_URL_LENGTH_INPUT = 512000;
const MAX_URL_LENGTH_SAFARI = 81920;

const official_online_fairyground_url = "https://play.fairy-stockfish.org";
const current_fairyground_url = window.location.origin;

function GoToErrorPage(Title, Description) {
  let query = new URLSearchParams();
  query.append("title", Title);
  query.append("text", Description);
  let error_page_path = window.location.pathname;
  if (error_page_path.endsWith("/")) {
    error_page_path += "error.html";
  } else {
    error_page_path = error_page_path.replace(/share(.html)?/, "");
    if (error_page_path.endsWith("/")) {
      error_page_path += "error.html";
    } else {
      error_page_path += "/error.html";
    }
  }
  window.location.replace(
    `${window.location.origin}${error_page_path}#${query.toString()}`,
  );
}

async function copyText(val) {
  if (navigator.clipboard && navigator.permissions) {
    await navigator.clipboard.writeText(val);
  } else {
    const textArea = document.createElement("textarea");
    textArea.value = val;
    textArea.style.width = 0;
    textArea.style.position = "fixed";
    textArea.style.left = "-999px";
    textArea.style.top = "10px";
    textArea.setAttribute("readonly", "readonly");
    document.body.appendChild(textArea);

    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
  }
}

function CompressCurrentMove(current_moves) {
  if (!(current_moves instanceof Array)) {
    throw TypeError();
  }
  let i;
  let sum = 0;
  let result = [];
  for (i = 0; i < current_moves.length; i++) {
    if (current_moves[i] == 0) {
      sum++;
    } else {
      if (sum > 1) {
        result.push(`*${sum}`);
      } else if (sum == 1) {
        result.push("0");
      }
      sum = 0;
      result.push(`${current_moves[i]}`);
    }
  }
  if (sum > 1) {
    result.push(`*${sum}`);
  } else if (sum == 1) {
    result.push("0");
  }
  return result.join("-");
}

function DownloadFile(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function getFileFromServer(url, doneCallback, errorCallback) {
  if (
    typeof url != "string" ||
    typeof doneCallback != "function" ||
    (typeof errorCallback != "function" && errorCallback != undefined)
  ) {
    throw TypeError(
      "getFileFromServer(url:string, doneCallback:function(string), errorCallback:function(Error) | undefined)",
    );
  }
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Network response error: Code ${response.status} (${response.statusText})`,
        );
      }
      return response.text();
    })
    .then((content) => {
      doneCallback(content);
    })
    .catch((error) => {
      console.error(`There has been a problem when fetching "${url}":`, error);
      if (typeof errorCallback == "function") {
        errorCallback(error);
      }
    });
}

async function ToDataURL(url, mime = "") {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return `data:${mime || blob.type || "unknown"};base64,${btoa(mapfile.Uint8ArrayToString(new Uint8Array(await blob.arrayBuffer())))}`;
  } catch (e) {
    console.warn(`Warning: Failed to fetch: ${url}\n${e}`);
    return null;
  }
}

function GenerateCSSForceDataURL(CSSTokens, OnFinishedCallback) {
  if (typeof CSSTokens != "string" || typeof OnFinishedCallback != "function") {
    throw TypeError();
  }
  const style = CSSTokens.split("\x01");
  const total_count = style.length;
  let finished_count = 0;
  let css = [];
  let i = 0;
  let item;
  function check() {
    finished_count++;
    if (finished_count >= total_count) {
      OnFinishedCallback(css.join(""));
    }
  }
  for (i = 0; i < style.length; i++) {
    item = style[i].split("\x02");
    if (item[0]) {
      let query_selector = item[0];
      ToDataURL(item[1]).then((data_url) => {
        if (data_url) {
          css.push(`${query_selector}{background-image:url("${data_url}")}`);
        }
        check();
      });
    } else {
      css.push(item[1]);
      check();
    }
  }
}

function GeneratePortableHTML(
  BroadcastData,
  AppIconDataURL,
  FontAwesomeDataURL,
  ManropeBaseDataURL,
  ManropeExtDataURL,
  AnalysisBoardURL,
  CSSText,
  CanSaveINI,
  CanSavePGN,
  OnFinishedCallback,
) {
  if (
    typeof BroadcastData != "object" ||
    typeof AppIconDataURL != "string" ||
    typeof FontAwesomeDataURL != "string" ||
    typeof ManropeBaseDataURL != "string" ||
    typeof ManropeExtDataURL != "string" ||
    typeof AnalysisBoardURL != "string" ||
    typeof CSSText != "string" ||
    typeof CanSaveINI != "boolean" ||
    typeof CanSavePGN != "boolean" ||
    typeof OnFinishedCallback != "function"
  ) {
    throw TypeError();
  }
  function to_literal(object) {
    if (typeof object == "string") {
      return `\`${object.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$")}\``;
    } else if (
      typeof object == "number" ||
      typeof object == "boolean" ||
      object == null
    ) {
      return `${object}`;
    } else if (typeof object == "object") {
      return JSON.stringify(object);
    } else {
      throw TypeError();
    }
  }
  const can_goto_analysis_url = CanSaveINI && CanSavePGN;
  const css = to_literal(CSSText);
  const pgn = CanSavePGN ? to_literal(BroadcastData.pgn) : "null";
  const ini = CanSaveINI ? to_literal(BroadcastData.ini) : "null";
  const orientation = to_literal(BroadcastData.orientation == "white" ? 0 : 1);
  const coordinate = to_literal(BroadcastData.coordinate);
  const move_list_style = to_literal(
    BroadcastData.move_list_style.includes("half") ? 1 : 0,
  );
  const current_move = to_literal(
    CompressCurrentMove(BroadcastData.current_move),
  );
  const stringified_tree = to_literal(BroadcastData.stringified_tree);
  const analysis_url = can_goto_analysis_url
    ? to_literal(AnalysisBoardURL)
    : "null";
  const app_icon_data_url = to_literal(AppIconDataURL);
  function generate(html_text, js_text) {
    // On some browsers, String.replace is having problems with some special patterns for unknown reason.
    // We use our own implementation instead.
    function replace(text, text_to_find, replace_text) {
      if (
        typeof text != "string" ||
        typeof text_to_find != "string" ||
        typeof replace_text != "string"
      ) {
        throw TypeError();
      }
      const replace_index_start = text.indexOf(text_to_find);
      if (replace_index_start < 0) {
        return text;
      }
      const before = text.slice(0, replace_index_start);
      const after = text.slice(replace_index_start + text_to_find.length);
      return `${before}${replace_text}${after}`;
    }
    if (typeof html_text == "string" && typeof js_text == "string") {
      if (!html_text || !js_text) {
        return;
      }
      let js = js_text;
      js = replace(
        js,
        "MACRO_EXPANDS_TO_STRINGIFIED_MOVETREE",
        stringified_tree,
      );
      js = replace(js, "MACRO_EXPANDS_TO_APP_ICON", app_icon_data_url);
      js = replace(js, "MACRO_EXPANDS_TO_PGN", pgn);
      js = replace(js, "MACRO_EXPANDS_TO_INI", ini);
      js = replace(js, "MACRO_EXPANDS_TO_CSS", css);
      js = replace(js, "MACRO_EXPANDS_TO_ANALYSIS_URL", analysis_url);
      js = replace(js, "MACRO_EXPANDS_TO_COORDINATE_INDEX", coordinate);
      js = replace(js, "MACRO_EXPANDS_TO_CURRENT_MOVE", current_move);
      js = replace(js, "MACRO_EXPANDS_TO_ORIENTATION", orientation);
      js = replace(js, "MACRO_EXPANDS_TO_MOVE_HISTORY_STYLE", move_list_style);
      let html = html_text;
      html = replace(
        html,
        "MACRO_EXPANDS_TO_FONT_AWESOME_WOFF2",
        FontAwesomeDataURL,
      );
      html = replace(
        html,
        "MACRO_EXPANDS_TO_MANROPE_BASE_WOFF2",
        ManropeBaseDataURL,
      );
      html = replace(
        html,
        "MACRO_EXPANDS_TO_MANROPE_EXT_WOFF2",
        ManropeExtDataURL,
      );
      html = replace(html, "MACRO_EXPANDS_TO_BUNDLE_PORTABLE_JS", js);
      OnFinishedCallback(html);
    } else {
      OnFinishedCallback(null);
    }
  }
  let html_text = "";
  let js_text = "";
  let finished_count = 0;
  try {
    getFileFromServer(
      "./portable.html",
      (text) => {
        html_text = text;
        finished_count++;
        if (finished_count == 2) {
          generate(html_text, js_text);
        }
      },
      () => {
        html_text = null;
        finished_count++;
        if (finished_count == 2) {
          generate(html_text, js_text);
        }
      },
    );
    getFileFromServer(
      "./bundle_portable.js",
      (text) => {
        js_text = text;
        finished_count++;
        if (finished_count == 2) {
          generate(html_text, js_text);
        }
      },
      () => {
        js_text = null;
        finished_count++;
        if (finished_count == 2) {
          generate(html_text, js_text);
        }
      },
    );
  } catch {
    OnFinishedCallback(null);
  }
}

var theme = null;
var theme_css = null;
var app_icon = null;
var font_awesome_woff2 = null;
var font_manrope_base_woff2 = null;
var font_manrope_ext_woff2 = null;
var piece_board_css = null;
var fetch_failed = false;
var can_generate_portable_html = false;
try {
  theme = localStorage.getItem("UserSelectedUITheme");
} catch (e) {}
if (!theme || !/^[A-Za-z0-9_-]+$/.test(theme)) {
  theme = "dark";
}
const enable_portable_html_generation = () => {
  if (
    theme_css != null &&
    app_icon &&
    font_awesome_woff2 &&
    font_manrope_base_woff2 &&
    font_manrope_ext_woff2 &&
    piece_board_css
  ) {
    document.getElementById("download-portable").textContent =
      "Save portable HTML";
    can_generate_portable_html = true;
  } else if (fetch_failed) {
    document.getElementById("download-portable").textContent =
      "Error: Cannot load components";
  } else {
    document.getElementById("download-portable").textContent =
      "Loading, please wait...";
  }
};
getFileFromServer(
  `./assets/theme-ui-${theme}.css`,
  (text) => {
    theme_css = text;
    enable_portable_html_generation();
  },
  () => {
    theme_css = "";
    enable_portable_html_generation();
  },
);
ToDataURL("./assets/images/app/logo.png").then((data_url) => {
  if (data_url) {
    app_icon = data_url;
  } else {
    fetch_failed = true;
  }
  enable_portable_html_generation();
});
ToDataURL("./assets/fonts/FontAwesome.woff2", "font/woff2").then((data_url) => {
  if (data_url) {
    font_awesome_woff2 = data_url;
  } else {
    fetch_failed = true;
  }
  enable_portable_html_generation();
});
ToDataURL("./assets/fonts/Manrope-latin.woff2", "font/woff2").then(
  (data_url) => {
    if (data_url) {
      font_manrope_base_woff2 = data_url;
    } else {
      fetch_failed = true;
    }
    enable_portable_html_generation();
  },
);
ToDataURL("./assets/fonts/Manrope-latin-ext.woff2", "font/woff2").then(
  (data_url) => {
    if (data_url) {
      font_manrope_ext_woff2 = data_url;
    } else {
      fetch_failed = true;
    }
    enable_portable_html_generation();
  },
);

if (typeof sessionStorage === "undefined") {
  GoToErrorPage(
    "Browser Not Supported",
    "sessionStorage is not available in current browser environment.",
  );
}

if (window.location.hash == "") {
  const bc = new BroadcastChannel("fairyground-share-game");
  window.addEventListener("beforeunload", () => {
    bc.close();
  });
  bc.onmessage = (event) => {
    const { type, data } = event.data;
    if (type == "SHARE") {
      bc.close();

      let use_official = false;

      const style = data.style;
      const pgn = data.pgn;
      const ini = data.ini;
      const orientation = data.orientation;
      const notation = data.notation;
      const coordinate = data.coordinate;
      const move_list_style = data.move_list_style;
      const current_move = data.current_move;

      console.log(style);
      console.log(pgn);
      console.log(ini);

      const encoded_pgn = lzmalib.EncodeQuery(pgn);
      const encoded_style = lzmalib.EncodeQuery(style);
      const encoded_ini = ini ? lzmalib.EncodeQuery(ini) : null;

      const url = new URL(window.location.href);
      const search = new URLSearchParams();
      search.append("css", encoded_style);
      search.append("pgn", encoded_pgn);
      if (encoded_ini) {
        search.append("ini", encoded_ini);
      }
      url.search = search.toString();
      if (url.hostname == "localhost" || url.hostname == "127.0.0.1") {
        if (
          window.confirm(
            "You are using fairyground on your local computer which cannot be accessed directly by others. Do you want to change the host of the link to official public address of fairyground? (play.fairy-stockfish.org)",
          )
        ) {
          url.hostname = "play.fairy-stockfish.org";
          url.port = "";
          url.protocol = "https:";
          url.pathname = "/share";
          use_official = true;
        }
      }

      const playable_link = url.toString().replace("?", "#");
      if (playable_link.length > MAX_URL_LENGTH) {
        GoToErrorPage(
          "Share Link Too Long",
          "The length of generated share link has exceeded 2MB which is too long and will be rejected by browsers.\n\nRecommendations:\n1. Reduce your custom images' sizes. Board image should be less than 100KB (JPEG format is recommended), and piece images should be less than 10KB per each (SVG format is recommended). Clear images of unused pieces.\n2. Avoid adding very long text to the PGN.\n3. If custom board and piece graphics CSS file size cannot be reduced any more, consider sharing it seperately to the users.",
        );
      }
      if (playable_link.length > MAX_URL_LENGTH_INPUT) {
        document.getElementById("link-length-500k").hidden = false;
      }
      if (playable_link.length > MAX_URL_LENGTH_SAFARI) {
        document.getElementById("link-length-80k").hidden = false;
        document.getElementById("link-length-note").hidden = false;
      }

      GenerateCSSForceDataURL(data.css_tokens, (css_text) => {
        piece_board_css = css_text;
        enable_portable_html_generation();
      });

      document.getElementById("download-portable").onclick = (e) => {
        if (!can_generate_portable_html) {
          return;
        }
        e.target.textContent = "Generating file...";
        GeneratePortableHTML(
          data,
          app_icon,
          font_awesome_woff2,
          font_manrope_base_woff2,
          font_manrope_ext_woff2,
          playable_link,
          `${piece_board_css}${theme_css}`,
          document.getElementById("allow-save-ini").checked,
          document.getElementById("allow-save-pgn").checked,
          (text) => {
            if (typeof text == "string") {
              DownloadFile(text, "game.html", "text/html");
              e.target.textContent = "File saved";
            } else {
              e.target.textContent = "Error: Failed to generate HTML file";
            }
            setTimeout(() => {
              e.target.textContent = "Save portable HTML";
            }, 1500);
          },
        );
      };

      console.log(playable_link);
      document.getElementById("playable-link").textContent =
        playable_link.length > 32768
          ? "(Link too long, click copy link to copy it)"
          : playable_link;
      document.getElementById("copy-link").onclick = (e) => {
        copyText(playable_link);
        e.target.textContent = "Link copied";
        setTimeout(() => {
          e.target.textContent = "Copy link";
        }, 1500);
      };
      document.getElementById("share-link").onclick = async (e) => {
        if (navigator.share) {
          try {
            await navigator.share({
              title: "fairyground",
              text: "Fairy-Stockfish playground: Shared game",
              url: document.getElementById("playable-link").textContent,
            });
            e.target.textContent = "Game shared";
          } catch (err) {
            e.target.textContent = "Failed to share game";
          }
          setTimeout(() => {
            e.target.textContent = "Share game (Requires mobile platform)";
          }, 1500);
        } else {
          e.target.textContent = "Error: Browser not supported";
        }
      };
      document.getElementById("app").hidden = false;

      const fairyview_url = new URL(
        use_official
          ? official_online_fairyground_url
          : current_fairyground_url,
      );
      const fairyview_search = new URLSearchParams();

      let embed_page_path = window.location.pathname;
      if (embed_page_path.endsWith("/")) {
        embed_page_path += "embed.html";
      } else {
        embed_page_path = embed_page_path.replace("/share", "/embed");
      }

      fairyview_url.pathname = use_official ? "/embed" : embed_page_path;

      function on_css_url_ready() {
        fairyview_url.search = fairyview_search.toString();
        const iframe_url = fairyview_url.toString().replace("?", "#");
        const iframe_code = `<iframe src="${iframe_url}" width="1000" height="600"></iframe>`;
        document.getElementById("embedded-code").textContent =
          iframe_code.length > 32768
            ? "(Link too long, click copy code to copy it)"
            : iframe_code;
        document.getElementById("copy-embedded-code").onclick = (e) => {
          copyText(iframe_code);
          e.target.textContent = "Code copied";
          setTimeout(() => {
            e.target.textContent = "Copy code";
          }, 1500);
        };
        const iframe_element = document.createElement("iframe");
        iframe_element.width = "1000";
        iframe_element.height = "600";
        iframe_element.src = iframe_url;
        document.getElementById("iframe-container").appendChild(iframe_element);
      }

      fairyview_search.append("pgn", encoded_pgn);
      if (encoded_ini) {
        fairyview_search.append("ini", encoded_ini);
      }
      fairyview_search.append("ort", `${orientation == "white" ? 0 : 1}`);
      fairyview_search.append("ply", CompressCurrentMove(current_move));
      fairyview_search.append(
        "not",
        `${notation > 0 && notation <= 10 ? notation - 1 : 1}`,
      );
      fairyview_search.append("coo", `${coordinate}`);
      fairyview_search.append(
        "mov",
        `${move_list_style.includes("half") ? 1 : 0}`,
      );
      fairyview_search.append("bol", "11101111");
      fairyview_search.append("thm", theme);
      fairyview_search.append("css", encoded_style);
      on_css_url_ready();
    }
  };
  bc.postMessage({ type: "GET_SHARE_INFO" });
} else {
  const url = new URL(window.location.href);
  let index_path = "/";
  if (
    window.location.hostname == "localhost" ||
    window.location.hostname == "127.0.0.1"
  ) {
    index_path = "/index.html";
  }
  url.pathname = url.pathname.replace(/\/share(.html)?/, index_path);
  sessionStorage.setItem("IsFromSharedGame", "1");
  window.location.replace(url.toString());
}
