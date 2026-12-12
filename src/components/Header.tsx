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
  const shadowColor = headerBg.darken(2.5).alpha(0.15).css();
  const textColor = chroma.contrast(headerBg, "#18181b") >= 4.5 ? "#18181b" : "#ffffff";

  return (
    <header
      style={{
        backgroundColor: headerBg.hex(),
        borderBottomColor: borderColor,
        boxShadow: `0 1px 2px ${shadowColor}`,
      }}
      className="absolute left-0 top-0 z-10 flex h-16 w-full select-none items-center border-b px-6 md:px-16"
    >
      <h1
        style={{ color: textColor }}
        className="text-2xl tracking-wide font-normal"
      >
        {title}
      </h1>
    </header>
  );
}


