export class TitleWidget {
  constructor(ContainerDivision, LogoURL) {
    if (
      !(ContainerDivision instanceof HTMLDivElement) ||
      typeof LogoURL != "string"
    ) {
      throw TypeError(
        "Invalid container element. Container must be a <div> element.",
      );
    }
    while (ContainerDivision.childNodes.length > 0) {
      ContainerDivision.removeChild(ContainerDivision.childNodes.item(0));
    }
    this.ShowMenu = false;
    this.Container = ContainerDivision;
    this.Wrapper = document.createElement("div");
    this.Wrapper.classList.add("title-wrapper");
    this.MenuButton = document.createElement("button");
    this.MenuButton.classList.add("menu-button");
    this.MenuButton.title = "Menu\nClick to open the menu.";
    this.FlipBoardButton = document.createElement("button");
    this.FlipBoardButton.classList.add("flip-board-button");
    this.FlipBoardButton.title = "Flip Board\nClick to flip the board.";
    this.TitleText = document.createElement("p");
    this.TitleText.classList.add("title-text");
    this.Menu = document.createElement("div");
    this.Menu.classList.add("menu");
    this.Menu.style.display = "none";
    this.CopyFEN = document.createElement("p");
    this.CopyFEN.classList.add("menu-element");
    this.CopyFEN.textContent = "Copy current board FEN";
    this.CopySFEN = document.createElement("p");
    this.CopySFEN.classList.add("menu-element");
    this.CopySFEN.textContent = "Copy current board SFEN";
    this.SavePGN = document.createElement("p");
    this.SavePGN.classList.add("menu-element");
    this.SavePGN.textContent = "Save PGN";
    this.SaveINI = document.createElement("p");
    this.SaveINI.classList.add("menu-element");
    this.SaveINI.textContent = "Save variant INI";
    // this.SaveImage=document.createElement("p");
    // this.SaveImage.classList.add("menu-element");
    // this.SaveImage.textContent="Save current board as image";
    this.GoToEventSite = document.createElement("a");
    this.GoToEventSite.classList.add("menu-element");
    this.GoToEventSite.textContent = "Go to site of this game";
    this.OpenWithFairyground = document.createElement("a");
    this.OpenWithFairyground.classList.add("menu-element");
    this.OpenWithFairyground.textContent = "Open playable board";
    this.OpenWithPychess = document.createElement("a");
    this.OpenWithPychess.classList.add("menu-element");
    this.OpenWithPychess.textContent = "Open with Pychess";
    this.GenerateNewLink = document.createElement("a");
    this.GenerateNewLink.classList.add("menu-element");
    this.GenerateNewLink.textContent = "Create a PGN viewer of a new game";
    this.GenerateNewLink.href = "./linkgen.html";
    this.GoToGithub = document.createElement("a");
    this.GoToGithub.classList.add("menu-element");
    this.GoToGithub.textContent = "Go to Github page of this project";
    this.GoToGithub.href = "https://github.com/fairy-stockfish/fairyground";
    this.LogoBanner = document.createElement("a");
    this.LogoBanner.classList.add("menu-banner");
    this.LogoBanner.href = "https://github.com/fairy-stockfish/Fairy-Stockfish";
    this.Logo = document.createElement("div");
    this.Logo.classList.add("logo");
    this.Logo.style.backgroundImage = LogoURL ? `url("${LogoURL}")` : "";
    this.BannerText = document.createElement("p");
    this.BannerText.classList.add("banner-text");
    this.BannerText.textContent = "Powered by Fairy-Stockfish";
    this.LogoBanner.appendChild(this.Logo);
    this.LogoBanner.appendChild(this.BannerText);
    this.Menu.appendChild(this.CopyFEN);
    this.Menu.appendChild(this.CopySFEN);
    this.Menu.appendChild(this.SavePGN);
    this.Menu.appendChild(this.SaveINI);
    // this.Menu.appendChild(this.SaveImage);
    this.Menu.appendChild(this.GoToEventSite);
    this.Menu.appendChild(this.OpenWithFairyground);
    // this.Menu.appendChild(this.OpenWithPychess);
    this.Menu.appendChild(document.createElement("hr"));
    // this.Menu.appendChild(this.GenerateNewLink);
    this.Menu.appendChild(this.GoToGithub);
    this.Menu.appendChild(this.LogoBanner);
    this.Wrapper.appendChild(this.MenuButton);
    this.Wrapper.appendChild(this.TitleText);
    this.Wrapper.appendChild(this.FlipBoardButton);
    this.Wrapper.appendChild(this.Menu);
    ContainerDivision.appendChild(this.Wrapper);
    this.MenuButton.onclick = () => {
      if (this.ShowMenu) {
        this.ShowMenu = false;
        this.Menu.style.display = "none";
      } else {
        let menubuttonrect = this.MenuButton.getBoundingClientRect();
        this.ShowMenu = true;
        this.Menu.style.left = `${menubuttonrect.left}px`;
        this.Menu.style.top = `${menubuttonrect.top + menubuttonrect.height}px`;
        this.Menu.style.display = "";
      }
    };
    this.MenuCloseHandler = this.OnDocumentClicked.bind(this);
    document.addEventListener("click", this.MenuCloseHandler);
  }

  destructor() {
    document.removeEventListener("click", this.MenuCloseHandler);
  }

  CalculateElementSize(ContainerWidth, ContainerHeight) {
    if (
      typeof ContainerWidth != "number" ||
      typeof ContainerHeight != "number"
    ) {
      throw TypeError();
    }
    let newheight =
      (ContainerWidth > 3 * ContainerHeight
        ? ContainerHeight
        : ContainerWidth / 3) * 0.99;
    this.Wrapper.style.width = `${ContainerWidth}px`;
    this.Wrapper.style.height = `${newheight}px`;
    this.Wrapper.style.borderBottomWidth = `${newheight * 0.01}px`;
    this.MenuButton.style.width =
      this.MenuButton.style.height = `${newheight}px`;
    this.MenuButton.style.fontSize = `${0.5 * newheight}px`;
    this.FlipBoardButton.style.width =
      this.FlipBoardButton.style.height = `${newheight}px`;
    this.FlipBoardButton.style.fontSize = `${0.5 * newheight}px`;
    this.TitleText.style.width = `${ContainerWidth - 2 * newheight}px`;
    this.TitleText.style.height = `${newheight}px`;
    this.TitleText.style.fontSize = `${Math.min(0.5 * newheight, (ContainerWidth - 2 * newheight) / 20)}px`;
    let menubuttonrect = this.MenuButton.getBoundingClientRect();
    this.Menu.style.left = `${menubuttonrect.left}px`;
    this.Menu.style.top = `${menubuttonrect.top + menubuttonrect.height}px`;
  }

  OnDocumentClicked(event) {
    if (!event.isTrusted) {
      return;
    }
    if (!this.ShowMenu) {
      return;
    }
    if (
      !this.MenuButton.contains(event.target) &&
      !this.Menu.contains(event.target)
    ) {
      this.ShowMenu = false;
      this.Menu.style.display = "none";
    } else if (
      event.target.closest(".menu-element") ||
      event.target.closest(".menu-banner")
    ) {
      this.ShowMenu = false;
      this.Menu.style.display = "none";
    }
  }

  SetTitle(Title) {
    if (typeof Title != "string") {
      throw TypeError();
    }
    this.TitleText.textContent = Title;
  }

  SetCopyFENCallback(Callback) {
    if (typeof Callback != "function") {
      throw TypeError();
    }
    this.CopyFEN.onclick = Callback;
  }

  SetCopySFENCallback(Callback) {
    if (typeof Callback != "function") {
      throw TypeError();
    }
    this.CopySFEN.onclick = Callback;
  }

  SetSavePGNCallback(Callback) {
    if (typeof Callback != "function") {
      throw TypeError();
    }
    this.SavePGN.onclick = Callback;
  }

  HideSavePGNOption() {
    this.Menu.removeChild(this.SavePGN);
    this.SavePGN = null;
  }

  SetSaveINICallback(Callback) {
    if (typeof Callback != "function") {
      throw TypeError();
    }
    this.SaveINI.onclick = Callback;
  }

  HideSaveINIOption() {
    this.Menu.removeChild(this.SaveINI);
    this.SaveINI = null;
  }

  // SetSaveImageCallback(Callback)
  // {
  //     if (typeof Callback!="function")
  //     {
  //         throw TypeError();
  //     }
  //     this.SaveImage.onclick=Callback;
  // }

  SetEventSite(Site) {
    if (typeof Site != "string") {
      throw TypeError();
    }
    try {
      const url = new URL(Site);
      if (url.protocol === "http:" || url.protocol === "https:") {
        this.GoToEventSite.href = Site;
      } else {
        this.Menu.removeChild(this.GoToEventSite);
        this.GoToEventSite = null;
      }
    } catch (err) {
      this.Menu.removeChild(this.GoToEventSite);
      this.GoToEventSite = null;
    }
  }

  SetFlipBoardCallback(Callback) {
    if (typeof Callback != "function") {
      throw TypeError();
    }
    this.FlipBoardButton.onclick = Callback;
  }

  SetAnalysisBoardURL(BoardURL) {
    try {
      const url = new URL(BoardURL);
      if (url.protocol == "http:" || url.protocol == "https:") {
        this.OpenWithFairyground.href = BoardURL;
      } else {
        this.Menu.removeChild(this.OpenWithFairyground);
        this.OpenWithFairyground = null;
      }
    } catch {
      this.Menu.removeChild(this.OpenWithFairyground);
      this.OpenWithFairyground = null;
    }
  }

  SetOpenWithPychessCallback(Callback) {
    if (typeof Callback != "function") {
      throw TypeError();
    }
    this.OpenWithPychess.onclick = Callback;
  }
}
