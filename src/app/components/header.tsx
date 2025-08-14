'use client';

import Link from 'next/link'
import { notFound, usePathname } from 'next/navigation'
import React from 'react'

const linkData = [
    { name: 'Performance', href: '/performance' },
    { name: 'Reliability', href: '/reliability' },
    { name: 'Scale', href: '/scale' },
]

const accessLink = ['/', '/performance', '/reliability', '/scale'];

export default function Header() {
    const pathname = usePathname()
    // if ( !accessLink.includes(pathname) ) return null;

    return (
        <div className="absolute w-full z-10">
            <div className="flex justify-between container mx-auto text-white p-8 items-center">
                <Link className="text-3xl font-bold" href="/"> Home </Link>
                <div className="text-xl space-x-4">
                    {/* <Link className={pathname === '/performance' ? 'text-purple-500' : ''} href="/performance"> Perfomance </Link>
                    <Link className={pathname === '/reliability' ? 'text-purple-500' : ''} href="/reliability"> Reliability </Link>
                    <Link className={pathname === '/scale' ? 'text-purple-500' : ''} href="/scale"> Scale </Link> */}

                    {
                        linkData.map((el, i) => {
                            return <Link className={pathname === el.href ? 'text-purple-500' : ''} key={i} href={el.href}>{el.name}</Link>
                        })
                    }

                </div>
            </div>
        </div>
    )
}
