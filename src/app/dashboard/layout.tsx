'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const linkData = [
    { name: "About", href: "/dashboard/about" },
    { name: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  const [count, setCount] = useState(0);
  const pathname = usePathname();
  // console.log("pathname:", pathname);

  return (
    <div className="border-2 border-dashed border-black p-4 w-1/2 mx-auto mt-10">
        <div className="flex gap-4 font-bold text-lg mb-4 ">

            {/* <Link className={pathname === "/dashboard/about" ? "text-purple-500" : ""} href="/dashboard/about"> About </Link>
            <Link className={pathname === "/dashboard/settings" ? "text-purple-500" : ""} href="/dashboard/settings"> Settings </Link> */}

            {
                linkData.map(({ name, href }) => (
                    <Link key={name} className={pathname === href ? "text-purple-500" : ""} href={href}> {name} </Link>
                ))
            }
        </div>
        <h2>Dashboard Layout {count} </h2>
        <button onClick={() => setCount(count + 1)} className="bg-black text-white p-2 my-4 rounded-md">Increment</button>

        {children}
    </div>
  );
}