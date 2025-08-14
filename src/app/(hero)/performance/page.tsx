import React from 'react'
import Hero from '../../components/hero'

import img2 from '/public/2.jpg'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Performance',
}

export default function Page() {
  return (
    <Hero imgUrl={img2} altTxt="hero" content="We serve high performance applications" />
  )
}
