import { Skiper30 } from '@/components/ui/skiper-ui/skiper30'
import React from 'react'

const GridCarousel = () => {
  const image = [
    "/Assets/Images/1.jpeg",
    "/Assets/Images/2.jpeg",
    "/Assets/Images/3.jpeg",
    "/Assets/Images/4.jpeg",
    "/Assets/Images/5.jpeg",
    "/Assets/Images/6.jpeg",
    "/Assets/Images/7.jpeg",
    "/Assets/Images/8.jpg",
    "/Assets/Images/9.jpeg",
    "/Assets/Images/10.jpeg",
    "/Assets/Images/11.jpeg",
    "/Assets/Images/12.jpeg",
    "/Assets/Images/13.jpeg",
  ];
  return (
    <div>
      <Skiper30 img={image} />
    </div>
  )
}

export default GridCarousel
