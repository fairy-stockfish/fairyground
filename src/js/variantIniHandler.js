export class VariantIniHandler {
  constructor() {
    this.INIText = "";
  }

  Append(INI) {
    if (typeof INI != "string") {
      throw TypeError();
    }
    this.INIText = `${INI.replace(/\r\n|\r/g, "\n")}\n${this.INIText}`;
  }

  Get(Variant) {
    if (typeof Variant != "string") {
      throw TypeError();
    }
    const matcher = new RegExp(`^\\[${Variant}(:.*)?\\]$`);
    let result = [];
    let state = 0;
    let i = 0;
    let text_list = this.INIText.split("\n");
    let line;
    for (i = 0; i < text_list.length; i++) {
      line = text_list[i];
      if (line.startsWith("#")) {
        continue;
      } else if (line.startsWith("[") && line.endsWith("]")) {
        if (state == 0) {
          if (matcher.test(line)) {
            state = 1;
            result.push(line);
          }
        } else if (state == 1) {
          break;
        }
      } else {
        if (state == 1) {
          result.push(line);
        }
      }
    }
    return result.join("\n");
  }
}
