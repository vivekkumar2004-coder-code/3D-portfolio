import React, { useRef } from "react";
import AnimatedHeaderSection from "../component/AnimatedHeaderSection";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { servicesData } from "../constants";
import { div } from "three/tsl";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);
const Services = () => {
  const text = `I build secure, high-performances
   full -stack web applications 
   smooth UX to drive growth not headaches`;
  const serviceRef = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem" });

  useGSAP(()=>{
    serviceRef.current.forEach((el)=>{
      if(!el)return ;
      gsap.from(el,{
        y:200,
        scrollTrigger:{
          trigger:el,
          start:"top 80%",
        },
        duration:1,
        ease:"circ.out",
      })
    })
  },[])

  return (
    <section id="services" className="min-h-screen bg-black rounded-t-4xl ">
      <AnimatedHeaderSection
        subTitle={"Behind the screen beyond the screen"}
        title={"Services"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      {servicesData.map((service, index) => (
        <div
          ref={(el) => (serviceRef.current[index] = el)}
          key={index}
          className="sticky px-10 pt-6 pb-12 text-white bg-black border-t-2 border-white/30 "
          style={
            isDesktop
              ? {
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${(servicesData.length - index - 1) * 5}rem`,
                }
              : { top: 0 }
          }
        >
          <div className="flex items-center justify-between gap-4 font-light ">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl lg:text-5xl">{service.title}</h2>
              <p className="text-xl leading-relaxed lg:text-2xl text-white/60 text-pretty tracking-widest">
                {service.description}
              </p>
              <div className="flex flex-col gap-2 text-2xl sm:gp-4 lg:text-3xl text-white/80 ">
                {service.items.map((item, itemIndex) => (
                  <div key={`item-${index}-${itemIndex}`}>
                    <h3 className="flex  ">
                      <span className="mr-12 text-lg text-white/30">
                        0{itemIndex + 1}
                      </span>
                      {item.title}
                    </h3>
                    {itemIndex < service.items.length - 1 && (
                      <div className="w-full h-px my-2 bg-white/30  "></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;
