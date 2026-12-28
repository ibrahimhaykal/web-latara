import gsap from "gsap";

const SMOOTH = "expo.out";
/** Bentuk notch-nya sedikit melewati ukuran akhirnya, lalu menetap. */
const SPRING = "back.out(1.25)";
const BLINK = 0.24;
const FOCUS_SECONDS = 25 * 60;

const timerText = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${`${seconds % 60}`.padStart(2, "0")}`;

function greetingNow(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  return hour >= 12 && hour < 18 ? "Good afternoon" : "Good evening";
}

/** Garis waktu yang berulang, dengan satu label per adegan. Dipanggil di dalam `gsap.context`. */
export function buildShowcaseTimeline(screen: HTMLElement, onScene: (index: number) => void) {
  const all = (name: string) => [...screen.querySelectorAll<HTMLElement>(`[data-show="${name}"]`)];
  const one = (name: string) => all(name)[0];
  const [notch, cursor, drawer] = [one("notch"), one("cursor"), one("drawer")];

  // Jam, tanggal, dan sapaannya mengikuti waktu pengunjung.
  const now = new Date();
  one("greeting").textContent = greetingNow(now.getHours());
  const clock = `${now.getHours()}`.padStart(2, "0") + ":" + `${now.getMinutes()}`.padStart(2, "0");
  for (const element of all("clock")) element.textContent = clock;
  const part = (options: Intl.DateTimeFormatOptions) => now.toLocaleDateString("en-US", options);
  one("date").textContent = `${part({ weekday: "short" })} ${now.getDate()} ${part({ month: "short" })}`;
  one("long-date").textContent = `${part({ weekday: "long" })}, ${now.getDate()} ${part({ month: "long" })}`;

  /** Titik di layar, dalam bagian dari lebar dan tingginya. */
  const at = (x: number, y: number) => ({ x: screen.clientWidth * x, y: screen.clientHeight * y });
  const em = parseFloat(getComputedStyle(notch).fontSize);
  const fromRight = (right: number, top: number) => ({ x: screen.clientWidth - right * em, y: top * em });

  const play = one("play");
  const [screenArea, playArea] = [screen.getBoundingClientRect(), play.getBoundingClientRect()];
  const playCenter = {
    x: playArea.left - screenArea.left + playArea.width / 2,
    y: playArea.top - screenArea.top + playArea.height / 2,
  };

  gsap.set(cursor, { ...at(0.7, 0.8), opacity: 0 });
  gsap.set(["hello", "music", "notice", "charging", "low", "focus", "break", "panel"].map(one), { opacity: 0 });
  gsap.set(drawer, { yPercent: -105, visibility: "visible" });
  gsap.set(one("networks"), { opacity: 0, xPercent: 12 });
  gsap.set(one("joined"), { opacity: 0 });

  const timeline = gsap.timeline({ repeat: -1, defaults: { ease: SMOOTH, duration: 0.7 } });
  let scene = 0;
  const startScene = (label: string) => {
    const index = scene++;
    timeline.addLabel(label).call(() => onScene(index), undefined, label);
  };
  const morph = (width: number, height: number, radius: number, when?: string) =>
    timeline.to(
      notch,
      { width: `${width}em`, height: `${height}em`, borderRadius: `0 0 ${radius}em ${radius}em`, ease: SPRING },
      when,
    );
  const rest = () => morph(11, 2.7, 1.1, "<");
  const show = (name: string, when = "<0.12") =>
    timeline.fromTo(
      one(name),
      { opacity: 0, scale: 0.92, filter: "blur(6px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.5 },
      when,
    );
  const hide = (name: string) =>
    timeline.to(one(name), { opacity: 0, filter: "blur(6px)", duration: BLINK, ease: "power2.in" });

  // Spektrumnya bergerak terus.
  all("bar").forEach((bar, index) => {
    gsap.to(bar, {
      scaleY: () => gsap.utils.random(0.35, 1),
      duration: 0.26 + (index % 4) * 0.05,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      repeatRefresh: true,
    });
  });

  startScene("hello");
  morph(32, 6, 2.4, "hello+=0.3");
  show("hello");
  timeline.fromTo(
    one("greeting"),
    { clipPath: "inset(-40% 100% -40% 0%)" },
    { clipPath: "inset(-40% -5% -40% 0%)", duration: 1.5, ease: "power1.inOut" },
    "<",
  );
  timeline.to({}, { duration: 1 });
  hide("hello");

  startScene("music");
  morph(30, 3.6, 1.5, "music");
  show("music");
  timeline.to({}, { duration: 1 });
  for (const line of [1, 2]) {
    morph(42, 3.6, 1.5);
    timeline.to(one("lines"), { y: `${-line * 2.4}em`, duration: 0.6 }, "<");
    timeline.to({}, { duration: 1.1 });
  }
  hide("music");
  timeline.set(one("lines"), { y: 0 });

  startScene("notice");
  morph(44, 7, 2.4, "notice");
  show("notice");
  timeline.to(cursor, { ...at(0.47, 0.085), opacity: 1, duration: 0.9, ease: "power3.inOut" }, "<0.5");
  timeline.to(cursor, { scale: 0.82, duration: 0.15 }, ">0.5");
  timeline.to(cursor, { x: `+=${20 * em}`, duration: 0.5, ease: "power2.in" });
  timeline.to(one("notice"), { x: "30em", opacity: 0, duration: 0.5, ease: "power2.in" }, "<");
  timeline.to(cursor, { scale: 1, duration: 0.15 });
  rest();
  timeline.set(one("notice"), { x: 0 });
  timeline.to(cursor, { ...at(0.6, 0.6), duration: 0.7, ease: "power2.inOut" }, "<0.1");

  startScene("battery");
  morph(28, 3.8, 1.5, "battery");
  show("charging");
  timeline.to({}, { duration: 1.4 });
  hide("charging");
  show("low", ">");
  timeline.to({}, { duration: 1.4 });
  hide("low");
  rest();

  startScene("focus");
  morph(16, 3.8, 1.5, "focus");
  show("focus");
  // Dua puluh lima menit yang dipercepat.
  const focus = { left: FOCUS_SECONDS };
  timeline.fromTo(
    focus,
    { left: FOCUS_SECONDS },
    {
      left: 0,
      duration: 2.4,
      ease: "power2.in",
      onUpdate: () => {
        one("countdown").textContent = timerText(Math.ceil(focus.left));
      },
    },
    ">0.4",
  );
  timeline.fromTo(one("ring"), { strokeDashoffset: 0 }, { strokeDashoffset: 1, duration: 2.4, ease: "power2.in" }, "<");
  hide("focus");
  morph(38, 6, 2.4);
  show("break");
  timeline.to({}, { duration: 1.5 });
  hide("break");
  rest();

  startScene("panel");
  timeline.to(cursor, { ...at(0.505, 0.03), duration: 0.7, ease: "power3.inOut" }, "panel+=0.2");
  morph(54, 29, 3, ">-0.05");
  show("panel");
  timeline.fromTo(
    [...one("panel").children],
    { y: "1.6em", opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.07, duration: 0.6 },
    "<",
  );
  timeline.to(cursor, { ...playCenter, duration: 0.8, ease: "power3.inOut" }, ">-0.1");
  timeline.to(cursor, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1 });
  timeline.set(play, { attr: { "data-playing": "true" } }, "<0.1");
  const left = { seconds: FOCUS_SECONDS };
  timeline.to(
    left,
    {
      seconds: FOCUS_SECONDS - 3,
      duration: 3,
      ease: "none",
      onUpdate: () => {
        one("timer").textContent = timerText(Math.ceil(left.seconds));
      },
    },
    "<",
  );
  hide("panel");
  rest();
  timeline.set(play, { attr: { "data-playing": "false" } });

  startScene("drawer");
  timeline.to(cursor, { ...fromRight(9, 1.2), duration: 0.8, ease: "power3.inOut" }, "drawer");
  timeline.to(cursor, { scale: 0.82, duration: 0.12 });
  timeline.to(cursor, { ...fromRight(11, 21), duration: 0.9, ease: "power2.inOut" });
  timeline.to(drawer, { yPercent: 0, duration: 0.9, ease: "power2.inOut" }, "<");
  timeline.to(cursor, { scale: 1, duration: 0.12 });
  timeline.fromTo(one("volume"), { scaleX: 0.3 }, { scaleX: 0.62, duration: 0.9 }, "<");
  timeline.fromTo(one("brightness"), { scaleX: 0.25 }, { scaleX: 0.8, duration: 1.1 }, "<0.1");
  timeline.fromTo(
    drawer.querySelector('[data-icon="sun"]'),
    { rotation: -90, opacity: 0.4 },
    { rotation: 45, opacity: 1, duration: 1.1 },
    "<",
  );
  timeline.to(cursor, { ...fromRight(24, 6.8), duration: 0.7, ease: "power3.inOut" }, "<0.3");
  timeline.to([cursor, one("wifi-tile")], { scale: 0.92, duration: 0.5, ease: "power2.out" });
  timeline.to(one("tiles"), { opacity: 0, xPercent: -12, duration: 0.35, ease: "power2.in" });
  timeline.to([cursor, one("wifi-tile")], { scale: 1, duration: 0.2 }, "<");
  timeline.to(one("networks"), { opacity: 1, xPercent: 0, duration: 0.5 });
  const network = all("network");
  timeline.fromTo(network, { y: "1em", opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.45 }, "<");
  timeline.to(cursor, { ...fromRight(14, 9), duration: 0.6, ease: "power3.inOut" }, "<0.3");
  timeline.to(cursor, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1 });
  timeline.to(network[0], { backgroundColor: "rgba(255,255,255,0.3)", duration: 0.3 }, "<0.1");
  timeline.to(network[0].querySelector(".show-lock"), { opacity: 0, duration: 0.2 }, "<");
  timeline.to(one("joined"), { opacity: 1, duration: 0.3 });
  timeline.to({}, { duration: 1.3 });
  timeline.to(cursor, { ...at(0.7, 0.8), opacity: 0, duration: 0.8, ease: "power2.inOut" });
  timeline.to(drawer, { yPercent: -105, duration: 0.6, ease: "power3.in" }, "<");
  timeline.to({}, { duration: 0.3 });
  return timeline;
}
