import Image from 'next/image'
import React from 'react'

import homeSrc from '/public/1.jpg';
import { Metadata } from 'next';


export const metadata: Metadata = {
  title: 'Home',
}

export default function Page() {
  return (
    <div className='h-screen relative'>
      <div className='absolute inset-0  -z-10'>
        <Image src={homeSrc} fill style={{objectFit: 'cover'}} priority={true} alt="首页图片" />
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900'></div>
      </div>

      <div className='flex justify-center pt-48'>
        <h1 className='text-white text-6xl'>Professional Cloud Hosting</h1>
      </div>
    </div>
  )
}
