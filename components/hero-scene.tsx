"use client"

import { useRef } from "react"
import { useScroll } from "framer-motion"
import BoxGrid from "./box-grid"
import Logo from "./logo"

export default function HeroScene() {
  const sceneRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  })

  return (
    <section
      ref={sceneRef}
      aria-label="Saturnalia immersive landing"
      className="relative isolate overflow-hidden"
      style={{ minHeight: "220vh" }}
    >
      {/* Background color wash and subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(60% 40% at 50% 55%, rgba(245,158,11,0.15) 0%, rgba(0,0,0,0) 60%)",
        }}
      />

      {/* Low-opacity reference texture for atmosphere (decorative) */}
      <img
        src="/images/saturnalia-reference.jpeg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-10 mix-blend-plus-lighter"
        aria-hidden="true"
      />

      {/* Layer: floating boxes that drop sequentially on scroll */}
      <BoxGrid progress={scrollYProgress} />

      {/* Layer: center logo reveal towards the end of the scroll */}
      <Logo progress={scrollYProgress} />

      {/* Spacer to enable a smooth single-scroll journey */}
      <div className="h-[120vh]" aria-hidden="true" />
    </section>
  )
}
