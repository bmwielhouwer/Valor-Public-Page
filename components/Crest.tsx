import Image from "next/image";

export default function Crest({
  size,
  preload = false,
  className = "",
}: {
  size: number;
  preload?: boolean;
  className?: string;
}) {
  return (
    <Image
      src="/brand/valor-crest.jpg"
      alt="Valor Horses for Heroes crest"
      width={size}
      height={size}
      preload={preload}
      sizes={`${size}px`}
      className={`crest-blend ${className}`}
    />
  );
}
