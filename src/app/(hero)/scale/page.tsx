import React from 'react'
import Hero from '../../components/hero'
import img3 from '/public/4.jpg'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'scale',
}
export default function Page() {
  return (
    <Hero imgUrl={img3} altTxt="scale" content="Scale your app to infinity!" />
  )
}
