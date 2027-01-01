export class GameReplayHandler {
  constructor() {
    this.Mode = 0;
    this.StartingMoves = "";
    this.MovesToReplay = [];
    this.RealTimeMoveTimes = [];
    this.PoorMoveMark = [];
    this.DisplayTime = 0;
    this.MinDisplayTime = 0;
    this.MaxDisplayTime = 0;
    this.ReviewDisplayTime = 0;
    this.OnNextMoveCallback = null;
    this.OnReplayStoppedCallback = null;
    this.Timer = null;
    this.CurrentIndex = 0;
    this._OnNextMove = this.OnNextMove.bind(this);
  }

  SetMode(Mode) {
    if (typeof Mode != "number") {
      throw TypeError();
    }
    this.Mode = Mode;
  }

  SetReplayTimeSettings(
    DisplayTime,
    MinDisplayTime,
    MaxDisplayTime,
    ReviewDisplayTime,
  ) {
    if (
      typeof DisplayTime != "number" ||
      typeof MinDisplayTime != "number" ||
      typeof MaxDisplayTime != "number" ||
      typeof ReviewDisplayTime != "number"
    ) {
      throw TypeError();
    }
    this.DisplayTime = DisplayTime <= 0 ? 1000 : DisplayTime;
    this.MinDisplayTime = MinDisplayTime;
    this.MaxDisplayTime = MaxDisplayTime;
    this.ReviewDisplayTime =
      ReviewDisplayTime <= 0 ? this.DisplayTime : ReviewDisplayTime;
  }

  OnNextMove() {
    let display_time = this.DisplayTime;
    if (this.CurrentIndex < this.MovesToReplay.length) {
      if (this.Mode == 1) {
        display_time = this.RealTimeMoveTimes[this.CurrentIndex];
        if (display_time <= 0) {
          display_time = this.DisplayTime;
        }
        if (this.MaxDisplayTime > 0) {
          display_time = Math.min(this.MaxDisplayTime, display_time);
        }
        if (this.MinDisplayTime > 0) {
          display_time = Math.max(this.MinDisplayTime, display_time);
        }
      } else if (this.Mode == 2) {
        if (
          this.ReviewDisplayTime > 0 &&
          this.PoorMoveMark[this.CurrentIndex - 1]
        ) {
          display_time = this.ReviewDisplayTime;
        }
      }
    }
    this.OnNextMoveCallback(
      `${this.StartingMoves} ${this.MovesToReplay.slice(0, this.CurrentIndex).join(" ")}`.trim(),
    );
    if (this.CurrentIndex < this.MovesToReplay.length) {
      this.Timer = setTimeout(this._OnNextMove, display_time);
      this.CurrentIndex++;
    } else {
      this.OnReplayStoppedCallback();
    }
  }

  StartReplay() {
    if (
      typeof this.OnNextMoveCallback != "function" ||
      typeof this.OnReplayStoppedCallback != "function"
    ) {
      throw TypeError();
    }
    if (this.Timer) {
      return;
    }
    this.CurrentIndex = 0;
    console.log(this);
    this.OnNextMove();
  }

  StopReplay() {
    if (this.Timer) {
      clearTimeout(this.Timer);
      this.Timer = null;
      this.OnReplayStoppedCallback();
    }
  }
}
