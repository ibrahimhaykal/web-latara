/** Judul bagian yang katanya naik satu per satu. */
export function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="reveal reveal-words font-display text-4xl leading-tight sm:text-5xl">
      {children.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="word">
            <span style={{ "--word": index } as React.CSSProperties}>{word}</span>
          </span>
        </span>
      ))}
    </h2>
  );
}
