const platforms = [
  { label: "Web Application", src: "/logos/web.svg" },
  { label: "Android App", src: "/logos/android.svg" },
  { label: "iOS App", src: "/logos/ios.svg" },
] as const;

export function PlatformChips({ className = "wk-platforms" }: { className?: string }) {
  return (
    <ul className={className}>
      {platforms.map((item) => (
        <li key={item.label}>
          <img src={item.src} alt="" />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
