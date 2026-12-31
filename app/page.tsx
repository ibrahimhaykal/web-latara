import Image from "next/image";
import Link from "next/link";
import { primaryButton, secondaryButton } from "@/components/site-frame";
import { LaptopShowcase } from "@/components/laptop-showcase";
import { NotchFeatures } from "@/components/notch-features";
import { SectionTitle } from "@/components/section-title";
import { WallpaperDemo } from "@/components/wallpaper-demo";
import { latestRelease, versionLabel } from "@/lib/releases";

const features = [
  {
    title: "Turn your favorite video into a wallpaper",
    description: "GIFs and photos work too. Drag a file into Latara, click Apply, and you're done.",
  },
  {
    title: "Moves with your music",
    description: "Play a song and your wallpaper pulses along. Keep it subtle or turn it all the way up.",
  },
  {
    title: "Bring your photos to life",
    description:
      "Brush over the water and it ripples. Brush over the clouds and they drift. Let the photo follow your mouse and it gains real depth.",
  },
  {
    title: "Set the mood",
    description: "Add rain, snow, fog, falling leaves, or fireflies to any wallpaper.",
  },
  {
    title: "A different look for every monitor",
    description:
      "Got two screens? Use one wallpaper everywhere, or pick one for each.",
  },
  {
    title: "Adjust it until it fits",
    description:
      "Too bright? Too fast? Move a slider. Latara remembers the settings for each wallpaper.",
  },
  {
    title: "Handy widgets on your desktop",
    description:
      "Clock, calendar, weather, music, notes, tasks, clipboard, and agenda. Drag them wherever you like, click to use them, or right-click to change how they look.",
  },
  {
    title: "One click for work, one for winding down",
    description:
      "Save your wallpaper and widgets as a preset, then switch your whole desktop in a click.",
  },
  {
    title: "Choose what the notch shows",
    description:
      "Weather, apps, timer, music, tasks. Turn on what you use and hide the rest with Edit widgets.",
  },
  {
    title: "A fresh view, automatically",
    description:
      "Let your wallpaper change on its own, from every 5 minutes to every hour.",
  },
];

const oceanPictures = [
  {
    src: "/img/ocean-sunset.jpg",
    caption: "Sunset",
    alt: "The ocean at sunset, with orange clouds and light on the waves",
  },
  {
    src: "/img/ocean-day.jpg",
    caption: "Midday",
    alt: "The ocean at midday, blue water under a bright sky",
  },
  {
    src: "/img/ocean-storm.jpg",
    caption: "Bad weather",
    alt: "The ocean in bad weather, with a gray sky and higher waves",
  },
  {
    src: "/img/ocean-night.jpg",
    caption: "Night",
    alt: "The ocean at night, with stars and moonlight on the water",
  },
];

const widgetPictures = [
  {
    src: "/img/widgets-night.jpg",
    alt: "Dark widgets on a night wallpaper: clock, calendar, weather, agenda, clipboard, notes, music, and tasks",
  },
  {
    src: "/img/widgets-day.jpg",
    alt: "The same widgets in their light style on a morning wallpaper",
  },
];

const measurements = [
  { value: "≈ 145 MB", label: "RAM used while a 1080p video plays on two screens, with the notch and top bar on" },
  { value: "< 45 MB", label: "RAM used with a photo on two screens, notch and top bar included" },
  { value: "≈ 30 MB", label: "RAM used once other windows have covered your video wallpaper" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="hero pt-16 pb-10 sm:pt-24">
        <h1 className="font-display text-[clamp(3rem,9vw,5.5rem)] leading-[0.98] text-balance">
          More <em className="text-gold">life</em>. Less overhead.
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
          Turn your favorite videos, GIFs, and photos into live wallpapers, or watch an ocean that
          follows your clock and weather. Add rain or snow, or let them move with the music you play.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/download" className={primaryButton}>
            Download Latara
          </Link>
          <Link href="#features" className={secondaryButton}>
            Explore features
          </Link>
        </div>
        <p className="mt-5 text-sm text-muted">
          For Windows 11 64-bit · Version {versionLabel(latestRelease)}
        </p>
      </section>

      <WallpaperDemo />

      <section className="pt-24 sm:pt-32">
        <SectionTitle>New: an ocean that lives by your clock</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg text-muted">
          Sunrise at sunrise, moonlight at night. Set your city and it follows your weather too: when
          it rains outside, it rains on the water. It isn&apos;t a video on a loop. Latara draws every
          wave as you watch.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {oceanPictures.map(({ src, caption, alt }) => (
            <figure key={src} className="tilt-up">
              <Image
                src={src}
                alt={alt}
                width={1440}
                height={810}
                sizes="(min-width: 1152px) 544px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full rounded-xl border border-line"
              />
              <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="pt-24 sm:pt-32">
        <SectionTitle>Widgets you&apos;ll want to look at</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg text-muted">
          Every widget turns light or dark to match your wallpaper. Clipboard keeps the last things you
          copied one click away, and Agenda shows what&apos;s next on your calendar.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {widgetPictures.map(({ src, alt }) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              width={1260}
              height={850}
              sizes="(min-width: 1024px) 544px, 100vw"
              className="tilt-up h-auto w-full rounded-xl border border-line"
            />
          ))}
        </div>
      </section>

      <section className="pt-24 sm:pt-32">
        <SectionTitle>A Dock and a Start menu to match</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg text-muted">
          Your pinned and open apps sit in a glass Dock at the bottom of your screen. Open the Start
          menu, type a few letters, and there&apos;s your app. Hide the Windows taskbar and the Windows key
          opens it too.
        </p>
        <Image
          src="/img/desktop-0.8.0.jpg"
          alt="A desktop with the live ocean at night: widgets and the top bar above, the Start menu open over the Dock"
          width={1920}
          height={1080}
          sizes="(min-width: 1152px) 1112px, 100vw"
          className="tilt-up mt-8 h-auto w-full rounded-xl border border-line"
        />
      </section>

      <section className="pt-24 sm:pt-32">
        <SectionTitle>A notch that keeps you company</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg text-muted">
          Most of the time it&apos;s just a small clock at the top of your screen. When something is worth
          knowing, it grows to show you. Point at it, and everything else opens up.
        </p>
        <LaptopShowcase />
        <NotchFeatures />
      </section>

      <section id="features" className="pt-24 sm:pt-32">
        <SectionTitle>Your desktop, your way</SectionTitle>
        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description }) => (
            <div
              key={title}
              className="reveal border-t border-line py-6 transition-colors duration-300 hover:border-gold"
            >
              <dt className="text-lg font-semibold">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pt-20 sm:pt-28">
        <SectionTitle>Pick it, click it, done</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg text-muted">
          All your wallpapers live in one place. Preview one, click Apply when it feels right, then close
          the gallery. Your wallpaper keeps running.
        </p>
        <Image
          src="/img/gallery-0.8.0.png"
          alt="Latara gallery: monitors and preview on the left, tabs and your wallpapers on the right"
          width={1240}
          height={760}
          sizes="(min-width: 1152px) 1112px, 100vw"
          className="tilt-up mt-8 h-auto w-full rounded-xl border border-line"
        />
      </section>

      <section className="pt-24 sm:pt-32">
        <SectionTitle>Live wallpapers that stay light on your PC</SectionTitle>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {measurements.map(({ value, label }) => (
            <div key={label} className="reveal flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[28ch] text-muted">{label}</dt>
              <dd className="font-display text-6xl text-gold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-muted">
          Working in another app? Latara pauses when the wallpaper is covered and resumes when you can see
          your desktop again. We measured these numbers on one Windows 11 laptop with the gallery closed,
          so yours may differ.
        </p>
      </section>

      <section className="pt-24 sm:pt-32">
        <SectionTitle>Why “Latara”?</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">
          It comes from <em>latar</em>, the Indonesian word for background. That&apos;s the part of
          your screen we want to bring to life.
        </p>
      </section>

      <section className="reveal my-24 rounded-2xl border border-line bg-panel p-8 sm:my-32 sm:p-14">
        <SectionTitle>What's on your PC stays on your PC</SectionTitle>
        <p className="reveal mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
          No account needed. Latara only goes online to check for a new version, get the weather, find
          lyrics, and read a calendar you connect, and you can turn each of those off. Text you copy
          stays in memory and is never saved. Notifications in the notch and your Wi-Fi password
          are never saved by Latara. To move with your music, it reads the sound going to your
          speakers, not your microphone. That sound is never saved or sent anywhere.
        </p>
        <Link href="/download" className={`${primaryButton} mt-8`}>
          Download Latara
        </Link>
      </section>
    </div>
  );
}
