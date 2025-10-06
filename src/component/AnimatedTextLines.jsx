import { useGSAP } from "@gsap/react"
import React, { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
gsap.registerPlugin(ScrollTrigger)
export const AnimatedTextLines = ({text,className}) => {
    const containerRef = useRef(null)
    const lineRefs = useRef([])
  const lines = text.split("\n").filter((line) => line.trim() !== "")
   console.log("tetx",text)
useGSAP(()=>{
  if(lineRefs.current.length>0){
    gsap.from(
      lineRefs.current,
      {
        y:100,
        opacity:0,
        stagger:0.3,
        duration:1,
        ease:"back.out",
        scrollTrigger:{
          trigger:containerRef.current,
        }
      }
    )
  }
})

  return (
    <div ref={containerRef} className={className}> 
    {lines.map((line, index) => (
      <span ref={(el) => (lineRefs.current[index] = el)} key={index } className="block leading-relaxed tracking-wide text-pretty"> {line} </span>
    ))}
    </div>
  )
}
