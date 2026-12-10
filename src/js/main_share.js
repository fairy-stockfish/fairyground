import * as lzmalib from "./lzma.js";

function GoToErrorPage(Title, Description) {
  let query = new URLSearchParams();
  query.append("title", Title);
  query.append("text", Description);
  let error_page_path = window.location.pathname;
  if (error_page_path.endsWith("/")) {
    error_page_path += "error.html";
  } else {
    error_page_path = error_page_path.replace("share.html", "");
    if (error_page_path.endsWith("/")) {
      error_page_path += "error.html";
    } else {
      error_page_path += "/error.html";
    }
  }
  window.location.replace(
    `${window.location.protocol}//${window.location.host}${error_page_path}#${query.toString()}`,
  );
}

const copyText = async (val) => {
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
};

var theme = null;
try {
  theme = localStorage.getItem("UserSelectedUITheme");
} catch (e) {}
if (!theme || !/^[A-Za-z0-9_-]+$/.test(theme)) {
  theme = "dark";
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
      const css = data.css;
      const pgn = data.pgn;
      const ini = data.ini;
      const orientation = data.orientation;
      const notation = data.notation;
      const coordinate = data.coordinate;
      const move_list_style = data.move_list_style;
      const current_move_index = data.current_move_index;

      console.log(css);
      console.log(pgn);
      console.log(ini);

      const url = new URL(window.location.href);
      const search = new URLSearchParams();
      search.append("css", lzmalib.EncodeQuery(css));
      search.append("pgn", lzmalib.EncodeQuery(pgn));
      if (ini) {
        search.append("ini", lzmalib.EncodeQuery(ini));
      }
      url.search = search.toString();
      if (url.hostname == "localhost" || url.hostname == "127.0.0.1") {
        if (
          window.confirm(
            "Warning: You are using fairyground on your local computer which cannot be accessed directly by others. Do you want to change the host of the link to official public address of fairyground? (play.fairy-stockfish.org)",
          )
        ) {
          url.hostname = "play.fairy-stockfish.org";
          url.port = "";
          url.protocol = "https:";
        }
      }
      console.log(url.toString().replace("?", "#"));
      document.getElementById("playable-link").textContent = url
        .toString()
        .replace("?", "#");
      document.getElementById("copy-link").onclick = (e) => {
        copyText(document.getElementById("playable-link").textContent);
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

      const fairyview_url = new URL("https://fairyview.vercel.app");
      const fairyview_search = new URLSearchParams();

      function on_css_url_ready() {
        fairyview_url.search = fairyview_search.toString();
        const iframe_url = fairyview_url.toString().replace("?", "#");
        document.getElementById("embedded-code").textContent =
          `<iframe src="${iframe_url}" width="1000" height="600"></iframe>`;
        document.getElementById("copy-embedded-code").onclick = (e) => {
          copyText(document.getElementById("embedded-code").textContent);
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

      fairyview_search.append("pgn", lzmalib.EncodeQuery(pgn));
      if (ini) {
        fairyview_search.append("ini", lzmalib.EncodeQuery(ini));
      }
      fairyview_search.append("ort", `${orientation == "white" ? 0 : 1}`);
      fairyview_search.append("ply", `${current_move_index}`);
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
      fetch(`assets/theme-ui-${theme}.css`)
        .then((response) => {
          if (!response.ok) {
            fairyview_search.append("css", lzmalib.EncodeQuery(css));
            on_css_url_ready();
          }
          return response.text();
        })
        .then((content) => {
          fairyview_search.append(
            "css",
            lzmalib.EncodeQuery(css + "\n" + content),
          );
          on_css_url_ready();
        })
        .catch((error) => {
          console.error("There has been a problem when fetching CSS:", error);
          fairyview_search.append("css", lzmalib.EncodeQuery(css));
          on_css_url_ready();
        });
    }
  };
  bc.postMessage({ type: "GET_SHARE_INFO" });
} else {
  const url = new URL(window.location.href.replace("#", "?"));
  const search = new URLSearchParams(url.search);
  const css = search.get("css");
  const pgn = search.get("pgn");
  const ini = search.get("ini");
  try {
    if (css) {
      const css_text = lzmalib.DecodeQuery(css);
      sessionStorage.setItem("CSS", css_text);
    }
    if (pgn) {
      const pgn_text = lzmalib.DecodeQuery(pgn);
      sessionStorage.setItem("PGN", pgn_text);
    }
    if (ini) {
      const ini_text = lzmalib.DecodeQuery(ini);
      sessionStorage.setItem("INI", ini_text);
    }
    sessionStorage.setItem("IsFromSharedGame", "1");
    window.location.replace("./index.html");
  } catch {
    GoToErrorPage(
      "Error: Failed to open shared game",
      "There are syntax errors in the parameters of the URL.",
    );
  }
}
