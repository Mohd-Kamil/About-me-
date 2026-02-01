import { Skiper28 } from "@/components/ui/skiper-ui/skiper28";
import React from "react";


const Scroll3DText = () => {
  const array = ["KON", "VO", "ABEY", "OYY", "SUN", "DEKH"]
  let text = " You Know Me, The Mohd Kaaaaamil"
  return (
    <div className=" bg-amber-700 ">
      <Skiper28 text={text} arr={array} />


    </div>
  );
};

export default Scroll3DText;
