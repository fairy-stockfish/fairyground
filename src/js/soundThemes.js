export class SoundThemeManager {
  constructor() {
    this.SoundIDs = [""];
    this.SoundNames = [""];
    this.SoundAudios = [
      {
        quiet: new Audio(),
        capture: new Audio(),
        check: new Audio(),
        end: new Audio(),
      },
    ];
    this.CurrentSoundAudio = this.SoundAudios[0];
    this.Volume = 1;
    this.SoundIDs.pop();
    this.SoundNames.pop();
    this.SoundAudios.pop();
  }

  Load(OnFinishedCallback) {
    if (typeof OnFinishedCallback != "function") {
      throw TypeError();
    }
    const url = "./soundsettings.txt";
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
        this.ParseSettingsFile(content);
        OnFinishedCallback();
      })
      .catch((error) => {
        console.error(
          `There has been a problem when fetching "${url}":`,
          error,
        );
        console.warn("Sounds will be silent.");
        this.SoundIDs.push("silent");
        this.SoundNames.push("Silent");
        this.SoundAudios.push({
          quiet: new Audio(),
          capture: new Audio(),
          check: new Audio(),
          end: new Audio(),
        });
        OnFinishedCallback();
      });
  }

  ParseSettingsFile(FileString) {
    if (typeof FileString != "string") {
      throw TypeError();
    }
    let lines = FileString.replace(/\r\n|\r/g, "\n").split("\n");
    let i = 0;
    let line = "";
    let entries;
    let index = 0;
    for (i = 0; i < lines.length; i++) {
      line = lines[i];
      if (line == "") {
        continue;
      }
      if (line.startsWith("#")) {
        continue;
      }
      entries = line.split("|");
      if (entries.length == 6) {
        index = this.SoundIDs.indexOf(entries[0]);
        if (index < 0) {
          this.SoundIDs.push(entries[0]);
          this.SoundNames.push(entries[1]);
          this.SoundAudios.push({
            quiet: new Audio(entries[2]),
            capture: new Audio(entries[3]),
            check: new Audio(entries[4]),
            end: new Audio(entries[5]),
          });
        } else {
          this.SoundIDs[index] = entries[0];
          this.SoundNames[index] = entries[1];
          this.SoundAudios[index] = {
            quiet: new Audio(entries[2]),
            capture: new Audio(entries[3]),
            check: new Audio(entries[4]),
            end: new Audio(entries[5]),
          };
        }
      } else {
        console.warn(`At line ${i + 1} in soundsettings.txt: Invalid syntax.`);
      }
    }
  }

  SelectSoundTheme(SoundThemeID) {
    if (typeof SoundThemeID != "string") {
      throw TypeError();
    }
    let index = this.SoundIDs.indexOf(SoundThemeID);
    if (index >= 0) {
      this.CurrentSoundAudio = this.SoundAudios[index];
    }
  }

  PlaySound(Type) {
    if (typeof Type != "string") {
      throw TypeError();
    }
    if (Type == "quiet") {
      this.CurrentSoundAudio.quiet.volume = this.Volume;
      this.CurrentSoundAudio.quiet.currentTime = 0;
      this.CurrentSoundAudio.quiet.play().catch(() => {});
    } else if (Type == "capture") {
      this.CurrentSoundAudio.capture.volume = this.Volume;
      this.CurrentSoundAudio.capture.currentTime = 0;
      this.CurrentSoundAudio.capture.play().catch(() => {});
    } else if (Type == "check") {
      this.CurrentSoundAudio.check.volume = this.Volume;
      this.CurrentSoundAudio.check.currentTime = 0;
      this.CurrentSoundAudio.check.play().catch(() => {});
    } else if (Type == "end") {
      this.CurrentSoundAudio.end.volume = this.Volume;
      this.CurrentSoundAudio.end.currentTime = 0;
      this.CurrentSoundAudio.end.play().catch(() => {});
    }
  }

  SetVolume(Volume) {
    if (typeof Volume != "number") {
      throw TypeError();
    }
    this.Volume = Volume;
  }
}
