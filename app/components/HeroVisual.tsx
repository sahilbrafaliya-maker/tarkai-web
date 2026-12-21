import React from "react";
import Image from "next/image";

export default function HeroVisual() {
  return (
    <div className="relative hidden md:flex w-full items-center justify-center lg:justify-end pointer-events-none z-0">
      <div className="relative z-10 w-full max-w-[540px] lg:max-w-[600px] transition-transform duration-700 ease-out flex items-center justify-center">
        <Image
          src="/images/hero-ai-3d.png"
          alt="TARK AI Intelligence & Machine Learning Workspace"
          width={811}
          height={667}
          quality={90}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(15,28,30,0.14)]"
          unoptimized
          priority
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
