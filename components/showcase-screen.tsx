/** Isi layar laptop di showcase. Ukurannya dalam `em`: 1em mengikuti lebar layarnya. */

const icons = {
  wifi: "M2.5 9.5a14 14 0 0 1 19 0M6 13.2a9 9 0 0 1 12 0M9.3 16.8a4 4 0 0 1 5.4 0M12 20h.01",
  bluetooth: "M7 7.5l10 9-5 4.5v-18l5 4.5-10 9",
  battery: "M3 8h15v8H3zM21 11v2M5.5 10.5h8v3h-8z",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
  sound: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.5 4.5 0 0 1 0 6M18.3 6.2a8.3 8.3 0 0 1 0 11.6",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
  back: "M14.5 6l-6 6 6 6",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13z",
  charging: "M3 8h15v8H3zM21 11v2M11.5 9.5l-3 3h4l-3 3",
  low: "M3 8h15v8H3zM21 11v2M6 10.5v3",
  camera: "M4 8h3.5l1.5-2.5h6L16.5 8H20v11H4zM12 10.2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  crop: "M7 3v14h14M3 7h14v14",
  folder: "M3 6.5h6l2 2.5h10v10H3z",
  previous: "M18 6v12l-8-6zM7 6v12",
  next: "M6 6v12l8-6zM17 6v12",
  cloud: "M7 18a4 4 0 0 1-.4-8A6 6 0 0 1 18 11.5 3.3 3.3 0 0 1 17.5 18z",
};

function Icon({ name, className = "" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`show-icon ${className}`}
      data-icon={name}
    >
      <path d={icons[name]} />
    </svg>
  );
}

function Bars({ count }: { count: number }) {
  return (
    <span className="show-bars">
      {Array.from({ length: count }, (_, index) => (
        <i key={index} data-show="bar" />
      ))}
    </span>
  );
}

export function TopBar() {
  return (
    <div className="show-bar">
      <b>Latara</b>
      <span className="show-status" data-show="status">
        <Icon name="sound" />
        <Icon name="wifi" />
        <Icon name="battery" />
        <span data-show="date">Wed 23 Dec</span>
        <b data-show="clock">18:42</b>
      </span>
    </div>
  );
}

function BatteryNews({ name, text, level }: { name: "charging" | "low"; text: string; level: string }) {
  return (
    <div className="show-layer show-battery" data-show={name}>
      <b>{text}</b>
      <span>{level}</span>
      <Icon name={name} />
    </div>
  );
}

function Panel() {
  return (
    <div className="show-layer show-panel" data-show="panel">
      <div>
        <div className="show-row">
          <span>
            <span className="show-time" data-show="clock">18:42</span>
            <small data-show="long-date">Wednesday, 23 December</small>
          </span>
          <span className="show-weather">
            <Icon name="cloud" /> 27°
          </span>
        </div>
        <div className="show-buttons">
          <span className="show-on"><Icon name="wifi" /><small>Wi-Fi</small></span>
          <span><Icon name="bluetooth" /><small>Bluetooth</small></span>
          <span className="show-on"><Icon name="sound" /><small>62%</small></span>
          <span><Icon name="battery" /><small>84%</small></span>
          <span><Icon name="camera" /></span>
          <span><Icon name="crop" /></span>
          <span><Icon name="folder" /></span>
          <span><Icon name="gear" /></span>
        </div>
        <div className="show-row show-rule">
          <span>
            <b className="show-big" data-show="timer">25:00</b>
            <small>Focus timer</small>
          </span>
          <span className="show-play" data-show="play" />
        </div>
      </div>
      <div>
        <div className="show-row">
          <i className="show-art show-art-big" />
          <span className="show-song">
            <b>Paper Boats</b>
            <small>Lowland Choir</small>
          </span>
          <Icon name="previous" />
          <Icon name="next" />
        </div>
        <Bars count={16} />
        <b className="show-lyric">We let the river hold our names</b>
        <div className="show-row show-rule">
          <i className="show-app">M</i>
          <span className="show-song">
            <b>Maya</b>
            <small>Dinner at seven?</small>
          </span>
          <small>✕</small>
        </div>
        <div className="show-rule show-tasks">
          <span>Send the invoice</span>
          <span>Water the plants</span>
        </div>
      </div>
    </div>
  );
}

/** Satu bentuk hitam yang isinya berganti-ganti. */
export function Notch() {
  return (
    <div className="show-notch" data-show="notch">
      <div className="show-layer show-hello" data-show="hello">
        <span data-show="greeting">Good evening</span>
      </div>
      <div className="show-layer show-music" data-show="music">
        <i className="show-art" />
        <span className="show-lines" data-show="lines">
          <b>Paper Boats</b>
          <b>We let the river hold our names</b>
          <b>And watched the evening drift away</b>
        </span>
        <Bars count={5} />
      </div>
      <div className="show-layer show-notice" data-show="notice">
        <i className="show-app">M</i>
        <span>
          <b>Maya</b>
          <small>Dinner at seven? I found a place by the lake</small>
        </span>
        <small>✕</small>
      </div>
      <BatteryNews name="charging" text="Plugged in" level="84%" />
      <BatteryNews name="low" text="Low battery" level="20%" />
      <div className="show-layer show-focus" data-show="focus">
        <svg viewBox="0 0 24 24" className="show-icon show-ring">
          <circle cx="12" cy="12" r="9" opacity="0.25" />
          <circle cx="12" cy="12" r="9" pathLength={1} strokeDasharray="1" data-show="ring" />
        </svg>
        <b data-show="countdown">25:00</b>
      </div>
      <div className="show-layer show-hello" data-show="break">
        <span>Time for a break</span>
      </div>
      <Panel />
    </div>
  );
}

const networks = ["Lakeside", "Studio", "Corner Cafe"];

export function ControlCenter() {
  return (
    <div className="show-below-bar">
      <div className="show-drawer" data-show="drawer">
        <div className="show-page" data-show="tiles">
          <div className="show-tiles">
            <span className="show-tile show-on" data-show="wifi-tile">
              <Icon name="wifi" />
              <span>
                <b>Wi-Fi</b>
                <small>On</small>
              </span>
            </span>
            <span className="show-tile show-on">
              <Icon name="bluetooth" />
              <span>
                <b>Bluetooth</b>
                <small>On</small>
              </span>
            </span>
            <span className="show-tile">
              <Icon name="battery" />
              <span>
                <b>Battery</b>
                <small>84%</small>
              </span>
            </span>
            <span className="show-tile">
              <Icon name="gear" />
              <span>
                <b>Settings</b>
                <small>Windows</small>
              </span>
            </span>
          </div>
          <span className="show-tile show-slider">
            <Icon name="sound" />
            <i>
              <i data-show="volume" />
            </i>
          </span>
          <span className="show-tile show-slider">
            <Icon name="sun" />
            <i>
              <i data-show="brightness" />
            </i>
          </span>
        </div>
        <div className="show-page show-networks" data-show="networks">
          <b className="show-title">
            <Icon name="back" /> Wi-Fi
          </b>
          {networks.map((name) => (
            <span key={name} className="show-tile" data-show="network">
              <Icon name="wifi" />
              <b>{name}</b>
              <Icon name="lock" className="show-lock" />
            </span>
          ))}
          <small className="show-joined" data-show="joined">
            Connected
          </small>
        </div>
      </div>
    </div>
  );
}

export function Cursor() {
  return (
    <svg className="show-cursor" viewBox="0 0 24 24" data-show="cursor">
      <path d="M5 2.5l14 11-6.3.9 3.5 6.7-2.7 1.4-3.5-6.9L5 20z" fill="#fff" stroke="#000" strokeWidth="1.3" />
    </svg>
  );
}
