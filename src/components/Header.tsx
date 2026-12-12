import chroma from "chroma-js";

interface HeaderProps {
  baseColor?: string;
  title?: string;
}

export default function Header({
  baseColor = "#ffe169",
  title = "Scribble",
}: HeaderProps) {
  const headerBg = chroma(baseColor);
  const borderColor = headerBg.darken(1.6).desaturate(0.8).hex();
  const textColor =
    chroma.contrast(headerBg, "#18181b") >= 4.5 ? "#18181b" : "#ffffff";

  return (
    <header
      style={{
        backgroundColor: headerBg.hex(),
        borderBottomColor: borderColor,
      }}
      className="relative z-10 flex w-full flex-1 items-center p-4 shadow-[0px_5px_0px_rgba(0,0,0,0.2)] 2xl:px-0"
    >
      <nav className="max-w-8xl mx-auto w-full">
        <h1
          style={{ color: textColor }}
          className="text-xl font-semibold tracking-wide text-shadow-[1px_1px_0px_rgba(0,0,0,0.2)] lg:text-2xl"
        >
          {title}
        </h1>
      </nav>
    </header>
  );
}
