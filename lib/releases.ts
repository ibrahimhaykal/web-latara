export type ChangeKind = "New" | "Improved" | "Fixed" | "Notes";

/** Semua rilis Latara, terbaru di atas. Halaman Download dan Changelog membaca dari sini. */
export type Release = {
  version: string;
  isBeta: boolean;
  /** `null` selama belum dirilis. Format: 2026-12-31. */
  date: string | null;
  /** Alamat installer di GitHub Releases. `null` selama belum diunggah. */
  installerUrl: string | null;
  installerSize: string;
  sha256: string;
  changes: Partial<Record<ChangeKind, string[]>>;
};

/** Fitur utama yang ditampilkan di halaman Download. */
export const mainFeatures = [
  "Use videos, GIFs, or photos, with a different one on each monitor",
  "Watch an ocean that follows your clock and the weather outside",
  "Make water ripple and clouds drift in your own photos",
  "Add rain, snow, fog, leaves, or fireflies, and depth that follows your mouse",
  "Let your wallpaper move with your music, subtle or bold",
  "Adjust volume, speed, brightness, zoom, and position for each wallpaper",
  "Save favorites, search quickly, and change wallpapers automatically",
  "Keep your clock, weather, tasks, notes, calendar, and copied text on your desktop",
  "See your music, lyrics, notifications, and a focus timer in the notch",
  "Pull down Wi-Fi, Bluetooth, sound, and brightness from the top bar",
  "Open your apps from a glass Dock and a Start menu you can search",
  "Pauses when you can't see it, so your PC stays light",
];

export const releases: [Release, ...Release[]] = [
  {
    version: "0.8.2",
    isBeta: true,
    date: "2027-01-01",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.8.2/Latara-0.8.2.msi",
    installerSize: "5.84 MB",
    sha256: "7199912b60fff6c2524416b09458b821076cf061e45734394d58184231f66e61",
    changes: {
      New: [
        "Add an Apply now button in the 3D brush screen so your photo applies right away",
        "Add Check for updates in Settings, with the result shown right next to the button",
        "Add a Desktop tab for the notch, top bar, Dock, and taskbar, leaving Settings focused on app settings",
      ],
      Improved: [
        "3D photos now animate on their own without needing your mouse, with stronger foreground shift and subtler background depth; mouse-follow is now a separate option",
        "Brush as little or as much of a photo as you want for 3D, with the effect turning on as soon as you brush",
      ],
      Notes: [
        "Already on an older version? Open Latara and click Update now",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.8.1",
    isBeta: true,
    date: "2027-01-01",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.8.1/Latara-0.8.1.msi",
    installerSize: "5.84 MB",
    sha256: "3be3e3b9b32b187811569d353a784b775bf630d27eee307786e1acd4bb01552c",
    changes: {
      New: [
        "Make the ocean yours: set how fast the waves and clouds move, how high the waves get, and how fast rain and snow fall",
        "Choose how fast effects move on your photos, GIFs, and videos",
        "Choose how fast the water and clouds you brushed on a photo move",
        "Find Ocean faster: pick Live scene in the type filter",
      ],
      Improved: [
        "Ocean looks the same and uses less of your graphics card",
        "Rain falls more calmly, at half its old speed",
        "Wallpaper settings now explain what Make it 3D and Water & clouds do",
        "When the type filter hides what you're looking for, you can show all types in one click",
      ],
      Notes: [
        "Already on an older version? Open Latara and click Update now",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.8.0",
    isBeta: true,
    date: "2027-01-01",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.8.0/Latara-0.8.0.msi",
    installerSize: "6 MB",
    sha256: "44ec39723b0fd618edf79b55868975e344c18c1bf535812b9abe3b233417e293",
    changes: {
      New: [
        "Ocean: a live scene that follows your clock, from sunrise to moonlight. Set your city in the Weather widget and it follows your weather too",
        "Bring your photos to life: brush over the water to make it ripple, and over the clouds to make them drift",
        "Photos get real depth when they follow your mouse. Brush over what's closest to you and it moves more than the rest",
        "Three new effects: fog, falling leaves, and fireflies",
      ],
      Improved: ["Photos that move with your music use less power on battery"],
      Fixed: [
        "Rain and snow keep falling on photos instead of freezing",
        "Photos from your phone or camera are no longer shown sideways",
      ],
      Notes: [
        "Already on an older version? Open Latara and click Update now",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.7.0",
    isBeta: true,
    date: "2026-12-31",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.7.0/Latara-0.7.0.msi",
    installerSize: "6 MB",
    sha256: "6fb9142d671cc5359a9fbca7b22f43a479825e7396e71f02d81dc5d02ccc636d",
    changes: {
      New: [
        "Every widget has a new look, with bolder type and its own color",
        "Clipboard widget: the last things you copied, one click away. Nothing is saved, and copies from password managers are skipped",
        "Agenda widget: paste your calendar's iCal link to see your next events and how soon they start. The link is encrypted on your PC",
        "Show the top bar and Dock on every monitor, or just the one you pick in Settings. Move the notch to another screen with one click",
        "Drag the corner of the Notes widget to make it bigger or smaller",
      ],
      Improved: [
        "Widgets turn light or dark to match your wallpaper picture",
        "Lyrics show up for more songs",
      ],
      Fixed: [
        "WhatsApp, Photos, and other Store apps show their icons in the top bar and Dock",
        "Copy and paste work in the gallery",
        "Windows leaves room for the top bar after you turn it off and on again",
      ],
      Notes: [
        "Already on an older version? Open Latara and click Update now",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.6.0",
    isBeta: true,
    date: "2026-12-28",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.6.0/Latara-0.6.0.msi",
    installerSize: "6 MB",
    sha256: "2329a760c58f3742e69a6b5c0067d2889f2e1a330b6baacea3f9f9d7dfa349cd",
    changes: {
      New: [
        "A glass Dock for your pinned and open apps. It moves aside for windows and comes back when you touch the bottom edge",
        "A Start menu you can search. Open it from the Dock, the top bar, or with the Windows key while the taskbar is hidden",
        "Hide the Windows taskbar while Latara runs. It comes back when you quit",
        "See your open apps in the top bar, and find your tray icons in the Dock",
        "Right-click a widget to change its settings, make it light or dark, or hide it",
        "Click a widget to use it: 12 or 24-hour clock, the whole month, °C or °F, and your city",
        "The notch tells you when you plug in or unplug the charger, and when the battery runs low",
      ],
      Improved: [
        "Widgets have a cleaner look, with softer glass and a light style for daytime",
        "Uses much less memory when your wallpaper is a photo, even with widgets on it",
        "The search icon in the top bar opens a search for your apps, right at the top",
        "A widget you turn on finds a free spot instead of covering another one",
        "Dragging widgets is smoother, even when you move them fast",
      ],
      Notes: [
        "The Dock is off until you turn it on in Settings",
        "Already on an older version? Open Latara and click Update now",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.5.1",
    isBeta: true,
    date: "2026-12-24",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.5.1/Latara-0.5.1.msi",
    installerSize: "6 MB",
    sha256: "d85225ecc38b5dce7eb23a6ca3c9ad9f5ef1c31f336e84e460a5bc2393cd7e77",
    changes: {
      Improved: [
        "Point at an app in the notch and click the X to remove it. No need to open Edit widgets first",
        "The notch says good night after 9 PM",
      ],
      Fixed: [
        "The battery icon no longer looks empty while charging between 85% and 94%",
        "Clicking a notification from Firefox and some other apps opens the app again",
      ],
      Notes: [
        "Already on 0.5.0? Open Latara and click Update now",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.5.0",
    isBeta: true,
    date: "2026-12-23",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.5.0/Latara-0.5.0.msi",
    installerSize: "6 MB",
    sha256: "abb5a6f7101292435ba43b48ecf0f42d1d3d75da6557cddc351ab248a3842269",
    changes: {
      New: [
        "A notch at the top of your screen greets you and shows the time, your music, and live lyrics. Turn on Island in Settings to get it",
        "Point at the notch for your weather, music, tasks, and more. Click Edit widgets to choose what it shows or remove an app",
        "Stay on track with a focus timer in the notch, with breaks built in",
        "See Windows notifications in the notch. Slide one away or click the X to close it",
        "A glass top bar with a pull-down control center for Wi-Fi, Bluetooth, battery, sound, and brightness",
        "Hold a control to see more: join a Wi-Fi network, pick your speakers, set the volume of each app, or change the power mode",
        "Save your wallpaper and widgets as a preset, like Work or Chill, and switch in one click",
        "Press Ctrl + Alt + I to show or hide the notch",
      ],
      Improved: [
        "Uses less memory, and lets go of most of it while a window covers your wallpaper",
        "The gallery has tabs for wallpapers, widgets, presets, and settings, so everything is easier to find",
        "Dragging widgets feels smoother",
      ],
      Notes: [
        "The notch, top bar, and notifications are off until you turn them on",
        "Notifications stay on your PC and are never saved. Your Wi-Fi password goes straight to Windows",
        "To see nearby Wi-Fi networks, Windows needs location to be on",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.3.4",
    isBeta: true,
    date: "2026-12-22",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.3.4/Latara-0.3.4.msi",
    installerSize: "5 MB",
    sha256: "f9947cd7b299fde31acc3f298a767c07bccfc02840bcb9c3e2bedf65a2915915",
    changes: {
      New: [
        "Scroll your task list, and drag the corner of the Tasks widget to make it bigger",
        "Heavy videos get a badge in the gallery. Click Make it lighter for a copy that's easier on your PC",
        "Turn on a widget from a monitor's tab and it shows up on that monitor",
      ],
      Improved: [
        "Long tasks continue on the next line instead of getting cut off",
        "Edit a task with the pencil icon or a double-click, so a stray click won't open it",
        "Widgets keep their distance and no longer pile up on each other",
        "Dragging widgets over a video wallpaper is smooth now",
      ],
      Fixed: [
        "Widgets respond to clicks again on newer versions of Windows 11",
        "A video's preview shows up right after you make it lighter",
      ],
      Notes: ["Can't be installed yet while Smart App Control is on"],
    },
  },
  {
    version: "0.3.3",
    isBeta: true,
    date: "2026-12-21",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.3.3/Latara-0.3.3.msi",
    installerSize: "5 MB",
    sha256: "b1428b5a5ed2719ee5eb8b2098f06f0b5dde5f8d109b28cb90a4bdc3bbd6a192",
    changes: {
      New: ["Update Latara right from the app. Click Update now when a new version is out"],
      Improved: [
        "Lyrics now match the exact version of the song you're playing",
        "When the right lyrics can't be found, the Music widget says so instead of showing the wrong ones",
      ],
      Fixed: ["The play and pause button in the Music widget switches right away"],
      Notes: [
        "Updating from the app works from 0.3.3 on. To get 0.3.3, download it here once",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.3.2",
    isBeta: true,
    date: "2026-12-21",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.3.2/Latara-0.3.2.msi",
    installerSize: "5 MB",
    sha256: "41decae912a2722700728196a3a83d9e901800967a8634d66cb023955a35e662",
    changes: {
      New: [
        "With two monitors, each widget lives on one screen. Drag it across to move it",
        "Your Windows wallpaper can now have widgets, rain or snow, and its own brightness and zoom",
      ],
      Improved: ["Picture wallpapers use less memory, especially next to a video on another monitor"],
      Notes: ["Can't be installed yet while Smart App Control is on"],
    },
  },
  {
    version: "0.3.1",
    isBeta: true,
    date: "2026-12-20",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.3.1/Latara-0.3.1.msi",
    installerSize: "5 MB",
    sha256: "d0dd9ecbba9042cd827a6491ce977b99586cd2d030ce760f786b8cc3eb647780",
    changes: {
      New: ["Lock your widgets in place, so a stray click can't move or close them"],
      Improved: ["Dragging a widget is smooth now, even on battery"],
      Fixed: [
        "Widgets now stay where you put them, even after you change the wallpaper",
      ],
      Notes: ["Can't be installed yet while Smart App Control is on"],
    },
  },
  {
    version: "0.3.0",
    isBeta: true,
    date: "2026-12-18",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.3.0/Latara-0.3.0.msi",
    installerSize: "5 MB",
    sha256: "31b95f96beb50e50c2a0b128ee0150009c159e2d676a360ee6d0ffd59f3f3dcd",
    changes: {
      New: [
        "Glass widgets on your desktop: digital clock, analog clock, calendar, weather, tasks, notes, and music",
        "Drag a widget anywhere on your desktop, or close it right there",
        "Edit your tasks and notes right on the widget, and tick off what's done",
        "The music widget shows what's playing in Spotify, YouTube, and other apps, with synced lyrics",
        "Control the volume of the playing app and see how far into the song you are",
        "Widgets switch between light and dark with the time of day",
      ],
      Notes: [
        "Jumping to another part of a song doesn't work with Spotify yet",
        "Can't be installed yet while Smart App Control is on",
      ],
    },
  },
  {
    version: "0.2.1",
    isBeta: true,
    date: "2026-12-17",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.2.1/Latara-0.2.1.msi",
    installerSize: "5 MB",
    sha256: "f57621d103a6cb79e6096e35694879ff5d0ed7a87d62d892613393783d2ad7e3",
    changes: {
      Improved: [
        "The installer shows an Update page when you already have an older version, and keeps your folder, wallpapers, and settings",
      ],
      Fixed: [
        "No more black screen when you change wallpapers. The old one stays until the new one is ready",
      ],
      Notes: ["Can't be installed yet while Smart App Control is on"],
    },
  },
  {
    version: "0.2.0",
    isBeta: true,
    date: "2026-12-17",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.2.0/Latara-0.2.0.msi",
    installerSize: "5 MB",
    sha256: "498cedca201e2ccb9dbba06a301b2c92d13a9c6bdcc2fd90adb5e50210a88089",
    changes: {
      New: [
        "Use a still picture from any wallpaper as your lock screen",
        "A new installer that lets you choose the folder and remembers it for updates",
        "12 wallpapers included: lakes, forests, and deserts from dusk to night",
        "Optional desktop shortcut, chosen during setup",
        "Delete all data button in Settings",
      ],
      Improved: [
        "Latara is now in English, from the app to the installer",
        "Uninstalling asks whether to keep or delete your collection and settings",
        "Updates and uninstalls close Latara for you",
      ],
      Fixed: [
        "The gallery now opens when Latara is already running in the background",
        "Uninstalling no longer leaves Latara in your startup apps",
      ],
      Notes: [
        "Can't be installed yet while Smart App Control is on",
        "When updating from 0.1.2, you may be asked to close Latara once",
      ],
    },
  },
  {
    version: "0.1.2",
    isBeta: true,
    date: "2026-12-17",
    installerUrl: null,
    installerSize: "4 MB",
    sha256: "0f68d2203b54e2dda98c602215cef59f2576c1423a1b72b47e1c0c902ed516e6",
    changes: {
      New: ["Latara tells you when there is a new version. You choose when to install it"],
      Improved: [
        "The installer now uses MSI, the standard Windows format",
        "The app and installer now show haykal.dev as the publisher",
      ],
      Fixed: [
        "Replaced the old installer because some antivirus tools flagged it. We believe that was a false positive",
      ],
      Notes: [
        "We withdrew this version because the gallery could not open while Latara was already running. Use 0.2.0 instead",
        "Can't be installed yet while Smart App Control is on",
        "Turn off Start with Windows in Latara before uninstalling this version",
      ],
    },
  },
  {
    version: "0.1.0",
    isBeta: true,
    date: "2026-12-17",
    installerUrl: null,
    installerSize: "3 MB",
    sha256: "1a3d5e2d6a0c77898f2149b6494d66528cb82ee0f9a2eb9522f9d57f1b410893",
    changes: {
      New: mainFeatures,
      Notes: ["We withdrew this version. Use a newer one instead"],
    },
  },
];

export const latestRelease = releases[0];

export function versionLabel({ version, isBeta }: Release) {
  return isBeta ? `${version} Beta` : version;
}

export function formatReleaseDate(date: string | null) {
  if (!date) return "Coming soon";
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}