const m = require("mithril");
import { icon } from "./icon.js";

const INPUT_MAX_LENGTH = 4096;

export const ReservedHeaders = new Set([
  "Result",
  "FEN",
  "SetUp",
  "Variant",
  "Termination",
]);
export const ReservedHeadersNote = [...ReservedHeaders].join(", ");
export const InitialHeaders = [
  "Event",
  "Site",
  "Date",
  "Round",
  "White",
  "Black",
];

const HeaderKeySyntax = new RegExp("^[A-Za-z]+$");

export class HeaderEditorApp {
  constructor(Container) {
    if (!(Container instanceof HTMLElement)) {
      throw TypeError();
    }
    this.Container = Container;
    this.HeaderKeys = [""];
    this.HeaderValues = [""];
    this.Locked = false;
  }

  SetHeader(Key, Value, ReplaceKey = "") {
    if (typeof Key != "string" || typeof Value != "string") {
      throw TypeError();
    }
    if (ReservedHeaders.has(Key)) {
      return false;
    } else {
      const index = this.HeaderKeys.indexOf(Key);
      const index_old = this.HeaderKeys.indexOf(ReplaceKey);
      if (index < 0) {
        if (!ReplaceKey || index_old < 0) {
          this.HeaderKeys.push(Key);
          this.HeaderValues.push(Value);
        } else {
          this.HeaderKeys[index_old] = Key;
          this.HeaderValues[index_old] = Value;
        }
      } else {
        this.HeaderValues[index] = Value;
        if (ReplaceKey) {
          this.RemoveHeader(ReplaceKey);
        }
      }
      return true;
    }
  }

  RemoveHeader(Key) {
    if (typeof Key != "string") {
      throw TypeError();
    }
    if (ReservedHeaders.has(Key)) {
      return false;
    } else {
      const index = this.HeaderKeys.indexOf(Key);
      if (index >= 0) {
        this.HeaderKeys.splice(index, 1);
        this.HeaderValues.splice(index, 1);
      }
      return true;
    }
  }

  HasHeader(Key) {
    if (typeof Key != "string") {
      throw TypeError();
    }
    return !ReservedHeaders.has(Key) && this.HeaderKeys.includes(Key);
  }

  ResetHeaders() {
    this.HeaderKeys = InitialHeaders.slice();
    this.HeaderValues = InitialHeaders.map(() => "");
  }

  FromHeaderMap(HeaderMap) {
    if (!(HeaderMap instanceof Map)) {
      throw TypeError();
    }
    this.HeaderKeys = [];
    this.HeaderValues = [];
    HeaderMap.forEach((value, key) => {
      if (typeof key == "string" && typeof value == "string") {
        if (HeaderKeySyntax.test(key) && !ReservedHeaders.has(key)) {
          this.HeaderKeys.push(key);
          this.HeaderValues.push(value);
        }
      }
    });
  }

  ToHeaderMap() {
    let i = 0;
    let result = new Map([["", ""]]);
    result.clear();
    for (i = 0; i < this.HeaderKeys.length; i++) {
      result.set(this.HeaderKeys[i], this.HeaderValues[i]);
    }
    return result;
  }

  Render() {
    let vnodes = [];
    this.HeaderKeys.concat("").forEach((key, index) => {
      vnodes.push(
        m("div.header-key", [
          m("input", {
            type: "text",
            maxLength: INPUT_MAX_LENGTH,
            value: key,
            placeholder: key ? "" : "Add new header...",
            title: key
              ? "Change text to rename the header. Set to blank to remove this header."
              : "Input text to add a new header.",
            onchange: (e) => {
              let new_key = e.target.value;
              if (new_key) {
                if (HeaderKeySyntax.test(new_key)) {
                  if (this.HasHeader(new_key)) {
                    if (
                      !confirm(
                        `Header "${new_key}" already exists. Do you want to replace it?`,
                      )
                    ) {
                      this.Render();
                      return;
                    }
                  }
                  if (
                    !this.SetHeader(
                      new_key,
                      this.HeaderValues[index] || "",
                      key,
                    )
                  ) {
                    alert(`"${new_key}" is a reserved header name.`);
                  }
                } else {
                  alert(
                    `Invalid header name "${new_key}". Names should only contain English letters (A-Z, a-z).\nExamples: Event, Site, WhiteName, BlackName`,
                  );
                }
              } else {
                if (key) {
                  this.RemoveHeader(key);
                }
              }
              this.Render();
            },
          }),
        ]),
        m("div.header-value", [
          m("input", {
            type: "text",
            maxLength: INPUT_MAX_LENGTH,
            value: this.HeaderValues[index],
            disabled: !key,
            onchange: (e) => {
              if (key) {
                this.SetHeader(key, e.target.value);
                this.Render();
              }
            },
          }),
        ]),
        key
          ? m("div.header-actions", [
              m(
                "button.iconbtn",
                {
                  type: "button",
                  title: "Delete this header.",
                  onclick: () => {
                    if (key) {
                      this.RemoveHeader(key);
                      this.Render();
                    }
                  },
                },
                icon("trash"),
              ),
              m(
                "button.iconbtn",
                {
                  type: "button",
                  title: "Move this header up.",
                  disabled: !index,
                  onclick: () => {
                    if (key && index >= 1) {
                      let tmp = this.HeaderKeys[index - 1];
                      this.HeaderKeys[index - 1] = this.HeaderKeys[index];
                      this.HeaderKeys[index] = tmp;
                      tmp = this.HeaderValues[index - 1];
                      this.HeaderValues[index - 1] = this.HeaderValues[index];
                      this.HeaderValues[index] = tmp;
                      this.Render();
                    }
                  },
                },
                icon("arrowup"),
              ),
            ])
          : m("div.header-actions", [
              m(
                "button.iconbtn",
                {
                  type: "button",
                  title: "Reset all headers.",
                  onclick: () => {
                    this.ResetHeaders();
                    this.Render();
                  },
                },
                icon("eraser"),
              ),
              m(
                "button.iconbtn",
                {
                  type: "button",
                  title: `Status: ${this.Locked ? "Locked" : "Unlocked"}\nWhen locked, headers will be kept when starting a new game or resetting / restarting current position. Otherwise headers will be reset in these cases.`,
                  onclick: () => {
                    this.Locked = !this.Locked;
                    this.Render();
                  },
                },
                icon(this.Locked ? "lock" : "unlock"),
              ),
            ]),
      );
    });
    m.render(this.Container, [
      m("div.header-editor-title", [
        m("p.title-key", "Name"),
        m("p.title-value", "Value"),
        m("p.title-action", "Actions"),
      ]),
      m("div.header-list", vnodes),
    ]);
  }
}
