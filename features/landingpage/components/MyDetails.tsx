import React from 'react'
import {
  AnimatedNumber_002,
  AnimatedNumber_003,

} from '@/components/ui/skiper-ui/skiper37'
import { div } from 'framer-motion/client'
import { cormorant_garamond, geist, inter, pacifico, playfair_Display, poppins, yatraOne } from '@/lib/fonts'
import { SlidingNumber } from '@/components/motion-primitives/sliding-number'
import CardFlip from '@/components/kokonutui/card-flip'
import ShimmerText from '@/components/kokonutui/shimmer-text'
const MyDetails = () => {
  const data = [
    {
      title: "Interests",
      subtitle: "Deewan-e-Kamil",
      value: 5,
      numberIn: 10,
      emptyRgba: "rgba(255, 99, 132, 0.5)",
      halfRgba: "rgba(255, 99, 132, 0.5)",
      fullRgba: "rgba(255, 99, 132, 0)",
      features: ["Movies", "WWE", "Chess", "Poetry", "Coding", "Many more"]
    },
    {
      title: "New things learned",
      subtitle: "Still polishing....",
      value: 4,
      numberIn: 10,
      emptyRgba: "rgba(255, 159, 64, 0.5)",
      halfRgba: "rgba(255, 159, 64, 0.5)",
      fullRgba: "rgba(255, 159, 64, 0)",
      features: ["Ukelele", "Harmonica", "Kickboxing", "Many more"]

    },
    {
      title: "Dreams",
      subtitle: "Someday...",
      value: 3,
      numberIn: 100.3,
      emptyRgba: "rgba(255, 205, 86, 0.5)",
      halfRgba: "rgba(255, 205, 86, 0.5)",
      fullRgba: "rgba(255, 205, 86, 0)",
      features: ["Wrestle in WWE ring", "Recite all my poetry to someone worth", "Helping the ones in need"]
    },
    {
      title: "People I wanna meet once",
      subtitle: "Maybe even cry",
      value: 1,
      numberIn: 10,
      emptyRgba: "rgba(57, 255, 20, 0.9)  ",
      halfRgba: "rgba(57, 255, 20, 0.9)  ",
      fullRgba: "rgba(57, 255, 20, 0)  ",
      features: ["John Cena"]
    },
    {
      title: "My comfort shows",
      subtitle: "Is Sheher me kisse mile, Hamse to chhooti Mehfile",
      value: 2,
      numberIn: 10,
      emptyRgba: "rgba(153, 102, 255, 0.5)",
      halfRgba: "rgba(153, 102, 255, 0.5)",
      fullRgba: "rgba(153, 102, 255, 0)",
      features: ["How I met your mother", "Bojack Horseman"]
    }

  ]
  return (
    <div

      style={{
        background: "radial-gradient(125% 125% at 50% 90%, #000000 40%, #0d1a36 100%)",
      }}


      className=' pb-15 pt-10'>
      <div className=" flex justify-center flex-col mt-30 mb-15 ">
        <ShimmerText className='  text-6xl' text={"MY STATS"} />
        {/* <ShimmerText className=' text-5xl' text={"THIS YEAR"} /> */}
      </div>
      <div className=' grid grid-cols-3 gap-4'>
        {
          data.map((item, i) => (
            <div className=' text-white flex flex-col items-center  ' key={i}>

              {/* <h1 className={` ${geist.className} text-center  font-medium text-5xl`}>{item.title}</h1>
               <AnimatedNumber_003  data={item.value} des={item.numberIn} />
               <SlidingNumber value={10000}/> */}
              <CardFlip description={`${item.value}`} title={item.title} subtitle={item.subtitle} features={item.features} />



            </div>

          ))
        }


      </div>

      {/* <AnimatedNumber_002/> */}
    </div>
  )
}

export default MyDetails
