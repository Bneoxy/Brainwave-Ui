"use client"
import React, {useRef} from 'react';
import Section from "@/components/Section";
import Image from "next/image";
import {curve, heroBackground, robot} from "../../public/assets";
import Button from "@/components/Button";
import {BackgroundCircles,BottomLine,Gradient} from "@/components/design/design/Hero";
import { heroIcons} from "@/constants";
import { ScrollParallax } from "react-just-parallax";
import Generating from "@/components/Generating";
import Notification from "@/components/Notification";
import CompanyLogos from "@/components/CompanyLogos";

const Hero = () => {
    const parallaxRef = useRef<HTMLDivElement>(null);
    return (
        <Section ClassName={"xl:pt-[12rem] -mt-[5.25]"}
        crosses
        crossesOffset={"lg:translate-y-[5.25rem]"}
        customPaddings={""}
        id={"/hero"}
        >
            <div>
                <div className="absolute inset-0 z-0 top-[4.7%]">
                    <Image
                        src={heroBackground}
                        alt="hero-bg"
                        fill
                        className="object-cover"
                    />
                </div>

            <div className={"container relative"} ref={parallaxRef}>
            <div className={"relative z-1 max-w-[62rem] mx-auto text-center mb-[4rem] md:mb-20 lg:mb-[6rem]"}>
                <h1 className={"h1 mb-2 z-5"}>Explore Nevermore the Possibilities Of Ai Chatting With BrainWave robot
                <span className={"inline-block h1 relative"}>Brainwave<Image src={curve} alt={"curve"} width={624} height={28}
                                                                          className={"absolute top-full left-0 w-full xl:-mt-1"}/></span>

                </h1>
                <p className={"body-1 max-w-3xl mx-auto mb-6 text-n-2 lg:mb-8 mt-10"}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. At autem blanditiis, cupiditate debitis dignissimos eaque fugit inventore non obcaecati officia, possimus rerum tenetur voluptas. Asperiores nam nemo odit placeat voluptates.</p>
                <Button href={"/pricing"} white={true} className={"inline-flex"}>Get started </Button>
                <div className={"relative max-w-[23rem] m-10 xl:mt-15 mx-auto md:max-w-5xl xl:mb-24"}>
                    <div className={"relative z-1 p-0.5 rounded-2xl bg-conic-gradient"}>
                        <div className={"relative bg-n-8 rounded-[1rem]"}>
                            <div className={"h-[1.4rem] bg-n-10 rounded-t-[0.9rem]"}/>
                            <div className={"aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[994/490]"}>
                                <Image src={robot} alt={"robot"} className={"w-full"} width={1024} height={490}/>
                                <Generating className={"absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[31rem] md:-translate-x-1/2"}/>
                                <ScrollParallax isAbsolutelyPositioned>
                                    <ul className={"hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl xl:flex"}>
                                        {heroIcons.map((icon, index) => (
                                            <li key={index} className={"p-5"}> <Image src={icon} alt={"icon"} width={24} height={25}/> </li>
                                        ))}
                                    </ul>
                                </ScrollParallax>
                                <ScrollParallax isAbsolutelyPositioned>
                                    <Notification
                                    className={"hidden absolute -right-[5.5rem] bottom-[11rem] w-[18rem] xl:flex"}
                                    title={"Code generation"}/>
                                </ScrollParallax>
                            </div>
                        </div>
                        <Gradient/>
                    </div>
                    <BackgroundCircles parallaxRef={parallaxRef}/>
                </div>
                <CompanyLogos className={"hidden  relative z-10 mt-20  lg:block"}/>
            </div>
            </div>
        </div>
        <BottomLine/>
        </Section>
    );
};

export default Hero;
