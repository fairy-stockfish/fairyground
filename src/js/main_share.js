import * as lzmalib from "./lzma_c.js";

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

var theme = null;
try {
  theme = localStorage.getItem("UserSelectedUITheme");
} catch (e) {}
if (!theme || !/^[A-Za-z0-9_-]+$/.test(theme)) {
  theme = "dark";
}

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
