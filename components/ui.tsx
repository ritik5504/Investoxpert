import Image from "next/image";

export function Img({ name, alt = "", className, loading }: { name: string; alt?: string; className?: string; loading?: "eager" | "lazy" }) {
  return <Image className={className} src={`/img/${name}.jpg`} alt={alt} width={1200} height={800} sizes="(max-width: 700px) 100vw, 50vw" loading={loading} />;
}

export function Heading({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="heading">
      <p className="label">{label}</p>
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}
