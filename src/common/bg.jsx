import React from "react";
import holographicBg from "../assets/BG.optimized.jpg";

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050b1a] flex items-center justify-center">
      <img
        src={holographicBg}
        alt="Holographic Dashboard Background"
        className="h-full w-full object-contain object-center"
      />
      <div className="absolute inset-0 bg-[#020817]/45" />
    </div>
  );
};

export default Background;