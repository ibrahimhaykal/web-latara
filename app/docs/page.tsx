import type { Metadata } from "next";
import { PageTitle } from "@/components/site-frame";

export const metadata: Metadata = {
  title: "Guide",
  description: "How to apply wallpapers, adjust effects, and solve problems in Latara.",
};

const guides = [
  {
    title: "Apply your first wallpaper",
    steps: [
      "Open Latara and drag in a video, GIF, or photo. You can also click Add wallpaper.",
      "Click the wallpaper you like.",
      "Click Apply. Only want it on one screen? Choose Per monitor first.",
    ],
  },
  {
    title: "Turn on effects and music reaction",
    steps: [
      "Click the wallpaper, then click Adjust.",
      "Want rain, snow, fog, leaves, or fireflies? Choose one under Effect.",
      "Want it to follow your music? Choose Pulse or Spectrum under Music reaction, then set how strong it feels with Reaction strength.",
    ],
  },
  {
    title: "Make water and clouds move in your photo",
    steps: [
      "Click your photo, then click Adjust.",
      "Next to Water & clouds, check Move.",
      "Brush over the water, then switch to Clouds and brush over the sky. Went too far? Check Erase.",
      "Click Done. To change it later, click Paint.",
    ],
  },
  {
    title: "Give your photo depth",
    steps: [
      "Click your photo, then click Adjust.",
      "Under Motion, check Follow the mouse, then click Make it 3D.",
      "Brush over what's closest to you, a little past its edges, then click Done.",
    ],
  },
  {
    title: "Use the live ocean",
    steps: [
      "Click Ocean in your collection, then click Apply. It follows your PC's clock right away.",
      "Want your weather too? Turn on the Weather widget and set your city.",
      "Want calmer waves or slower rain? Click Adjust, then move the speed and height sliders.",
    ],
  },
  {
    title: "Turn on the Dock and Start menu",
    steps: [
      "Click Settings in the gallery, then turn on Dock.",
      "Want only the Dock? Check Hide the Windows taskbar. The Windows key now opens Latara's Start menu.",
      "Right-click an app in the Dock to pin or close it.",
    ],
  },
  {
    title: "Change wallpapers automatically",
    steps: [
      "Click Settings in the top right.",
      "Choose how often to change, from 5 minutes to 1 hour.",
      "Turn on Shuffle for a surprise, or Favorites only to stick to the ones you love.",
    ],
  },
  {
    title: "Go back to your Windows wallpaper",
    steps: ["Click Reset to Windows in the left panel. Your collection and settings are kept."],
  },
];

const questions = [
  {
    question: "How do I update Latara?",
    answer:
      "When there is a new version, a notice appears at the top of the gallery. Click View update, download the installer, and install it as usual. Your collection and settings are kept.",
  },
  {
    question: "Does my wallpaper keep running when I close the gallery?",
    answer:
      "Yes. To close Latara completely, right-click its icon near the clock and choose Quit.",
  },
  {
    question: "Why does my wallpaper stop by itself?",
    answer:
      "That's on purpose, to save battery. Latara pauses when another app covers the wallpaper or the screen is locked, then resumes when you can see your desktop.",
  },
  {
    question: "How do I get the Windows taskbar back?",
    answer:
      "Open Settings in the gallery and uncheck Hide the Windows taskbar. It also comes back when you quit Latara. Nothing in Windows is changed for good.",
  },
  {
    question: "Why won't my video work?",
    answer:
      "Your Windows may not be able to play that format. Convert the video to MP4 (H.264), then try again.",
  },
  {
    question: "Why can't I jump to another part of a Spotify song from the Music widget?",
    answer:
      "Spotify only shares the song's position with Windows when one setting is on. In Spotify, open Settings, find Display, and turn on Show desktop overlay when using media keys. Then quit Spotify completely and open it again. After that, you can drag the song bar, and the time shown matches Spotify exactly.",
  },
  {
    question: "Why does the Music widget say No lyrics for this song?",
    answer:
      "Lyrics come from LRCLIB, a free library filled in by music fans, so not every song is there. Sometimes two different songs are saved under the same name and length, and Latara can't tell which one you're playing. Rather than show the wrong words, it shows nothing. When the right lyrics are added to LRCLIB, they show up in Latara too.",
  },
  {
    question: "How do I uninstall Latara?",
    answer:
      "Open Windows Settings, then Apps, then Installed apps. Find Latara and choose Uninstall. You'll be asked about your data: choose No to keep your collection and settings for next time, or Yes to delete them permanently. Your original files in other folders are not touched.",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <PageTitle title="Guide">
        New to Latara? Start here. It only takes a few clicks.
      </PageTitle>
      <div className="grid gap-x-12 md:grid-cols-2">
        {guides.map(({ title, steps }) => (
          <section key={title} className="reveal border-t border-line py-8">
            <h2 className="text-xl font-semibold">{title}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted marker:text-gold">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <h2 className="pt-12 pb-6 font-display text-4xl">Common questions</h2>
      <div className="border-b border-line">
        {questions.map(({ question, answer }) => (
          // `name` yang sama membuat hanya satu jawaban terbuka dalam satu waktu.
          <details key={question} name="faq" className="faq reveal border-t border-line">
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-lg font-semibold transition-colors hover:text-gold">
              {question}
              <svg
                viewBox="0 0 24 24"
                width={22}
                height={22}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                className="faq-arrow shrink-0 text-gold"
                aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="max-w-[65ch] pb-6 leading-relaxed text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
