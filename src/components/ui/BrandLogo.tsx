const logos = {
  react: { src: "/logos/react.svg", label: "React" },
  next: { src: "/logos/nextjs.svg", label: "Next.js" },
  flutter: { src: "/logos/flutter.svg", label: "Flutter" },
  node: { src: "/logos/nodejs.svg", label: "Node.js" },
  aws: { src: "/logos/aws.svg", label: "AWS" },
  typescript: { src: "/logos/typescript.svg", label: "TypeScript" },
  mongodb: { src: "/logos/mongodb.svg", label: "MongoDB" },
} as const;

export type BrandName = keyof typeof logos;

export function BrandLogo({ name, chip = false }: { name: BrandName; chip?: boolean }) {
  const logo = logos[name];
  return (
    <span className={chip ? `vp-logo vp-logo-chip vp-logo-${name}` : `vp-logo vp-logo-${name}`}>
      <img src={logo.src} alt="" width={name === "aws" ? 34 : 22} height={22} />
    </span>
  );
}
