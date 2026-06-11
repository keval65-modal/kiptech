import Image from "next/image";

interface LogoProps {
  height?: number;
  className?: string;
  light?: boolean;
}

export default function Logo({ height = 36, className = "", light = false }: LogoProps) {
  const iconSize = Math.round(height * 0.88);
  const fontSize = Math.round(height * 0.48);

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo-icon.png"
        alt=""
        width={iconSize}
        height={iconSize}
        className="object-contain shrink-0"
        style={{ height: iconSize, width: iconSize }}
        priority
        aria-hidden
      />
      <span
        className={`font-brand font-bold tracking-tight leading-none ${light ? "text-foreground" : "text-foreground"}`}
        style={{ fontSize }}
      >
        KIPTECH
      </span>
    </span>
  );
}
