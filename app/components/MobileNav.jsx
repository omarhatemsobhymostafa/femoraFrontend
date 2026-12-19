"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Home, MonitorActivity, Baby } from "lucide-react";

const items = [
  { icon: Home, label: "الرئيسية", href: "/" },
  { icon: MonitorActivity, label: "داشبورد", href: "/dashboard" },
  { icon: Calendar, label: "اسابيع الحمل", href: "/pregnancy-journey" },
  { icon: Baby, label: "نمو الطفل", href: "/child-journey" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t bg-background md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {items.map(({ icon: Icon, label, href }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 py-3 text-xs transition-colors ${
                active
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.5 : 1.8}
              />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}