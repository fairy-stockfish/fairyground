const m = require("mithril");
import * as moveutil from "./move.js";

const glyphs = moveutil.NumericAnnotationGlyphs;

export class SymbolEditorApp {
  constructor(Container) {
    if (!(Container instanceof HTMLElement)) {
      throw TypeError();
    }
    this.Container = Container;
    this.SymbolsActive = new Uint8Array(glyphs.length);
    this.Render();
  }

  Render() {
    let vnodes = [];
    let i = 0;
    let description = "";
    let line_end_index = 0;
    for (i = 0; i < this.SymbolsActive.length; i++) {
      let index = i;
      description = moveutil.NumericAnnotationGlyphDescriptions[i];
      line_end_index = description.indexOf("\n");
      vnodes.push(
        m("div.glyph-checkbox", [
          m("input[type=checkbox].box", {
            onclick: () => {
              this.SymbolsActive[index] = this.SymbolsActive[index] ? 0 : 1;
              this.Render();
            },
            checked: !!this.SymbolsActive[index],
          }),
        ]),
        m("p.glyph-symbol", glyphs[i] || "�"),
        m("p.glyph-number", `$${i}`),
        m(
          "p.glyph-description",
          {
            title: description,
          },
          line_end_index < 0
            ? description
            : description.slice(0, line_end_index),
        ),
      );
    }
    m.render(this.Container, [
      m("div.symbol-editor-title", [
        m("p.title-active", "Active"),
        m("p.title-symbol", "Symbol"),
        m("p.title-nag", [
          "NAG",
          m(
            "span.help",
            {
              title: "Help",
              onclick: () => window.alert("Numeric Annotation Glyph (NAG)"),
            },
            "[?]",
          ),
        ]),
        m("p.title-description", "Description"),
      ]),
      m("div.glyph-list", vnodes),
    ]);
  }

  GetSymbols() {
    let result = [];
    let i = 0;
    for (i = 0; i < this.SymbolsActive.length; i++) {
      if (this.SymbolsActive[i]) {
        result.push(i);
      }
    }
    return result;
  }

  SetSymbols(Symbols, Reset = true) {
    if (!(Symbols instanceof Array)) {
      throw TypeError();
    }
    let i = 0;
    let symbol = "";
    let nag = 0;
    if (Reset) {
      this.SymbolsActive.fill(0);
    }
    for (i = 0; i < Symbols.length; i++) {
      symbol = Symbols[i];
      if (typeof symbol == "string" && symbol.startsWith("$")) {
        nag = parseInt(symbol.slice(1));
        if (nag >= 0 && nag < this.SymbolsActive.length) {
          this.SymbolsActive[nag] = 1;
        }
      }
    }
    this.Render();
  }
}
