import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center text-sm flex-wrap gap-y-1 mb-5" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          {i > 0 && (
            <span className="mx-2 text-base font-medium" style={{ color: "var(--primary)", opacity: 0.5 }}>›</span>
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium" style={{ color: "var(--text)" }}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
