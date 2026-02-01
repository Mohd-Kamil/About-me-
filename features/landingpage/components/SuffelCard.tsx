"use client"
import ShimmerText from '@/components/kokonutui/shimmer-text';
import { TextLoop } from '@/components/motion-primitives/text-loop';
import { Carousel_002 } from '@/components/ui/skiper-ui/skiper48';
import React, { useState } from 'react'


const SuffelCard = () => {
  const [cIn, setcIn] = useState(0);
  const images = [
    {
      src: "/Assets/Shuffle/Movie.jpg",
      alt: "FAV Movie",
    },
    {
      src: "/Assets/Shuffle/Charecter.jpg",
      alt: "FAV CHARACTER",
    },
    {
      src: "/Assets/Shuffle/Colour.png",
      alt: "FAV COLOR",
    },
    {
      src: "/Assets/Shuffle/Hobby.jpg",
      alt: "FAV HOBBY",
    }, {
      src: "/Assets/Shuffle/behaviour.jpg",
      alt: "MY BEHAVIOUR",
    },
    {
      src: "/Assets/Shuffle/Wrestler.jpg",
      alt: "FAV Wrestler",
    },
    // ... more images 	
  ];
  return (
    <div
      style={{
        background: "radial-gradient(125% 125% at 50% 10%, #000000 40%, #0d1a36 100%)",
      }}
      className=' w-full flex  pt-10  ' >
      <div className=' w-full grid grid-cols-3 ' >
        <ShimmerText className=' text-7xl' text={images[cIn].alt.split(" ")[0]} />
        <Carousel_002
          className=' '
          cIndex={(i) => { setcIn(i) }}
          images={images}
          showPagination={true}
          showNavigation={true}
          loop={true}
          //autoplay={true}
          spaceBetween={40}
        />

        <ShimmerText className=' text-amber-300 text-7xl' text={images[cIn].alt.split(" ")[1]} />
      </div>


    </div>
  )
}

export default SuffelCard
