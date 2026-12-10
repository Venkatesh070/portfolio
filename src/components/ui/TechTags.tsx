export function TechTags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
