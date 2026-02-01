import ShimmerText from '@/components/kokonutui/shimmer-text';
import { Carousel_003 } from '@/components/ui/skiper-ui/skiper49';
import React from 'react'

const FavSongs = () => {
  const images = [
    {
      src: "/Assets/Spotify/1.png",
      alt: "Description 1",
    },
    {
      src: "/Assets/Spotify/2.png",
      alt: "Description 2",
    },
    {
      src: "/Assets/Spotify/3.png",
      alt: "Description 3",
    }, {
      src: "/Assets/Spotify/4.png",
      alt: "Description 4",
    }, {
      src: "/Assets/Spotify/5.png",
      alt: "Description 5",
    }, {
      src: "/Assets/Spotify/6.png",
      alt: "Description 6",
    }, {
      src: "/Assets/Spotify/7.png",
      alt: "Description 7",
    }, {
      src: "/Assets/Spotify/8.png",
      alt: "Description 8",
    }, {
      src: "/Assets/Spotify/9.png",
      alt: "Description 9",
    }, {
      src: "/Assets/Spotify/10.png",
      alt: "Description 10",
    },
    // ... more images
  ];
  return (
    <div
      style={{
        background: "radial-gradient(125% 125% at 50% 90%, #000000 40%, #0d1a36 100%)",
      }}
      className='   flex justify-center flex-col pt-10  bg-transparent w-full'>
      <ShimmerText className=' p-3 text-6xl' text={'Current Playlist'} />
      <Carousel_003
        images={images}
        showPagination={true}
        showNavigation={true}
        loop={true}
        autoplay={true}
        spaceBetween={0}
      />

    </div>
  )
}

export default FavSongs
