import ShimmerText from "@/components/kokonutui/shimmer-text";
import SocialButton from "@/components/kokonutui/social-button";
import TweetCard from "@/components/kokonutui/tweet-card";
import React from "react";

const XCards = () => {
  return (
    <div
      style={{
        background: "radial-gradient(125% 125% at 50% 100%, #000000 40%, #010133 100%)",
      }}
      className=" flex flex-col ">
      <div className=" flex justify-center mt-30 ">
        <ShimmerText className=' text-6xl' text={"MY TWEETS"} />
      </div>
      <div className=" h-[50vh] items-center w-full flex justify-evenly">
        <TweetCard
          authorName={"John Cena"}
          authorHandle={"JohnCena"}
          authorImage={
            ""
          }
          reply={{
            authorName: "Mohd Kamil",
            authorHandle: "Kamilyapsalot",
            authorImage:
              "https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg",
            content: "Hustle, Loyalty , Respect.",
            isVerified: true,
            timestamp: "Aug 13, 2025",
          }}
          content={["Retirement tour starting."]}
          timestamp={"Aug 13, 2025"}
        />

      </div>
      <div className=" p-10 flex justify-center ">
        <SocialButton />
      </div>
    </div>
  );
};

export default XCards;
