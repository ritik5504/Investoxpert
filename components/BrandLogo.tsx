import Image from "next/image";

export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <a className={`brand-logo ${className}`} href="/" aria-label="InvestoXpert home">
      <Image src="/img/investoxpert-logo.svg" alt="" width={143} height={60} />
    </a>
  );
}
