import Image from "next/image";

type Feature = { name: string; text: string };

const news = [
  {
    name: "A warm hello",
    text: "Good morning, afternoon, or evening, with your name.",
    image: "/img/notch-greeting.jpg",
    alt: "The notch saying Good evening, Alex in handwriting",
  },
  {
    name: "Your song and its lyrics",
    text: "Sing along line by line, with a spectrum that moves to the music.",
    image: "/img/notch-lyric.jpg",
    alt: "The notch showing album art, a line of lyrics, the time, and a spectrum",
  },
  {
    name: "Notifications",
    text: "Allow them once and they show up here. Click to open, slide to dismiss.",
    image: "/img/notch-notification.jpg",
    alt: "The notch showing a message from Maya",
  },
  {
    name: "Battery news",
    text: "When you plug in or unplug, and again at 20% and 10%.",
    image: "/img/notch-battery.jpg",
    alt: "The notch saying Plugged in, 84%",
  },
];

const panel: Feature[] = [
  { name: "Quick controls", text: "Wi-Fi, Bluetooth, sound, and battery. Hold one to see more." },
  { name: "Shortcuts", text: "Camera, screenshot, files, and Windows settings." },
  { name: "Focus timer", text: "Rounds of 5 to 90 minutes, with breaks in between." },
  { name: "Music", text: "Pause or skip without opening your player." },
  { name: "Tasks", text: "See what's left and tick it off." },
  { name: "Weather", text: "The temperature and the sky, next to the time and date." },
];

const choices: Feature[] = [
  { name: "Edit widgets", text: "Keep the parts you use and hide the rest. You can pin your apps here, too." },
  { name: "Notch or pill", text: "Attached to the top edge, or floating as a small pill you can drag." },
  { name: "Top bar", text: "Add it, and Wi-Fi, sound, and brightness are one pull away from the top right." },
  { name: "Ctrl + Alt + I", text: "Show or hide the notch whenever you like." },
];

const imageStyle = "h-auto w-full rounded-xl border border-line";

function GroupTitle({ children }: { children: string }) {
  return <h3 className="reveal font-display text-3xl text-gold">{children}</h3>;
}

function FeatureText({ name, text }: Feature) {
  return (
    <>
      <dt className="font-semibold">{name}</dt>
      <dd className="mt-1 leading-relaxed text-muted">{text}</dd>
    </>
  );
}

/** Semua yang bisa dilakukan notch. Gambarnya dirender oleh kode gambar aplikasinya, versi 0.6.0. */
export function NotchFeatures() {
  return (
    <div className="mt-20 grid gap-20">
      <div>
        <GroupTitle>It tells you what matters</GroupTitle>
        <div className="mt-6 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {news.map(({ name, text, image, alt }) => (
            <div key={name} className="reveal">
              <Image
                src={image}
                alt={alt}
                width={920}
                height={220}
                sizes="(min-width: 1152px) 536px, (min-width: 640px) 50vw, 100vw"
                className={imageStyle}
              />
              <dl className="mt-4">
                <FeatureText name={name} text={text} />
              </dl>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupTitle>Point at it, and there's more</GroupTitle>
        <Image
          src="/img/notch-panel.jpg"
          alt="The open notch with time, weather, quick controls, a focus timer, music with lyrics, a message, and tasks"
          width={1840}
          height={820}
          sizes="(min-width: 1152px) 1112px, 100vw"
          className={`reveal mt-6 ${imageStyle}`}
        />
        <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {panel.map((feature) => (
            <div key={feature.name} className="reveal">
              <FeatureText {...feature} />
            </div>
          ))}
        </dl>
      </div>

      <div>
        <GroupTitle>Set it up your way</GroupTitle>
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
          <Image
            src="/img/notch-edit.jpg"
            alt="Edit widgets in the notch: Weather, Quick controls, Shortcuts, Apps, Focus timer, Music, and Tasks"
            width={1480}
            height={580}
            sizes="(min-width: 1152px) 643px, 100vw"
            className={`reveal ${imageStyle}`}
          />
          <dl className="grid gap-5">
            {choices.map((feature) => (
              <div key={feature.name} className="reveal">
                <FeatureText {...feature} />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
