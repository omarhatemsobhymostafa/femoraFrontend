"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Calendar, Home, MonitorActivity, Baby } from "lucide-react";



const items = [
  { icon: Home, label: "الرئيسية", href: "/" },
  { icon: MonitorActivity, label: "داشبورد", href: "/dashboard" },
  { icon: Calendar, label: "اسابيع الحمل", href: "/pregnancy-journey" },
  { icon: Baby, label: "نمو الطفل", href: "/child-journey" },
];

export default function DesktopNav() {
    const pathname = usePathname();

    return (
        <aside dir="rtl" className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-l  bg-[#0E0E0E]  p-5 text-gray-900 lg:flex"   >
            <Link href="/" className="mb-10 flex items-center gap-3 px-3">
                    <Image src={'/logo.png'} width={100} height={100} alt="logo" className="w-full "/>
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
                                    ? "bg-primary-container font-semibold text-shadow-on-primary-container"
                                    : "text-on-surface-variant hover:bg-surface-container"
                                }`}
                        >
                            <Icon size={20} />
                            <span>{label}</span>
                        </Link>
                    );
                })}
            </nav>

        </aside>


    );
}
