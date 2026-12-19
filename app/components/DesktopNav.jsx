"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Home,
    Search,
    Bell,
    User,
    Baby,
    Heart,
    Settings,
} from "lucide-react";

const items = [
    { icon: Home, label: "الرئيسية", href: "/" },
    { icon: Baby, label: "رحلة النمو", href: "/journey" },
    { icon: Search, label: "استكشاف", href: "/search" },
    { icon: Heart, label: "قرة عيني", href: "/product" },
    { icon: Bell, label: "الإشعارات", href: "/notifications" },
    { icon: User, label: "حسابي", href: "/account" },
];

export default function DesktopNav() {
    const pathname = usePathname();

    return (
        <aside dir="rtl" className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-l   p-5 text-gray-900 lg:flex"   >
            <Link href="/" className="mb-10 flex items-center gap-3 px-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-on-primary">
                    <Baby size={25} />
                </div>


                <div>
                    <h2 className="text-lg font-bold text-on-surface">
                        Femora
                    </h2>
                    <p className="text-xs text-on-surface-variant">
                        رحلة أمومة مطمئنة
                    </p>
                </div>
            </Link>

            <p className="mb-3 px-3 text-xs font-medium text-on-surface-variant">
                القائمة الرئيسية
            </p>

            <nav className="flex flex-1 flex-col gap-2">
                {items.map(({ icon: Icon, label, href }) => {
                    const active =
                        pathname === href ||
                        (href === "/journey" &&
                            pathname.startsWith("/journey/"));

                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${active
                                    ? "bg-primary-container font-semibold text-on-surface"
                                    : "text-on-surface-variant hover:bg-surface-container"
                                }`}
                        >
                            <Icon size={20} />
                            <span>{label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto border-t border-outline-variant pt-4">
                <Link
                    href="/settings"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-on-surface-variant hover:bg-surface-container"
                >
                    <Settings size={20} />
                    الإعدادات
                </Link>
            </div>
        </aside>


    );
}
