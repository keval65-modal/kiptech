interface BrandNameProps {
  className?: string;
  height?: number;
  light?: boolean;
}

export default function BrandName({ className = "", height = 22, light = false }: BrandNameProps) {
  return (
    <span
      className={`font-brand font-bold tracking-tight inline-block align-middle leading-none text-foreground ${className}`}
      style={{ fontSize: height }}
    >
      KIPTECH
    </span>
  );
}
