import React from 'react'
import Hero from '../../components/hero'
import img3 from '/public/5.png'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Reliablity',
}

export default function Page() {
  return (
    <Hero imgUrl={img3} altTxt="hero" content="Reliablity Professional Cloud Hosting" />
  )
}
