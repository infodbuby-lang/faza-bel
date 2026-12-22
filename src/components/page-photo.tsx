export function PagePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="h-56 w-full rounded-lg object-cover md:h-72"
    />
  );
}
