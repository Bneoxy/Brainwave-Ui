import React from 'react';
import Section from "@/components/Section";
import Heeding from "@/components/Heeding";
import Image from "next/image";
import {check, service1, service2, service3} from "../../public/assets";
import {brainwaveServices, brainwaveServicesIcons} from "@/constants";
import Generating from "@/components/Generating";
import {Gradient, PhotChatMessage, VideoBar, VideoChatMessage} from "@/components/design/design/Services";


const Services = () => {
    return (
        <Section id={"how-to-use"}>
            <div className={"container"}>
                <Heeding title={"Generative Ai Made for creators."} text={"Brainwave Unlocks the Potential of Ai-Powered applications"}/>
            </div>
            <div className={"relative"}>
                <div className={"relative z-1 flex items-center justify-center max-w-[105rem] xl:ml-[5rem] p-10  h-[39rem] mb-5 p-6 border border-n-1/10 rounded-3xl overflow-hidden lg:p-20  xl:h-[46rem]"}>
                    <div className={"absolute top-0 left-0 w-full h-full pointer-events-none md:w-3/5 xl:w-auto"}>
                        <Image src={service1} alt={"service1"} width={800} height={730} className={"w-full h-full object-cover md:object-right"}  />
                    </div>
                    <div className={"relative z-1 max-w-[17rem] ml-auto"}>
                        <h4 className={"h4 mb-4"}>Smartest AI</h4>
                        <p className={"body-2 mb-[3rem] text-n-3"}>Brainwave Unlocks the Potential of Ai-Powered applications</p>
                        <ul className={"body-2"}>
                            {brainwaveServices.map((service,index) => (
                                <li key={index} className={"flex items-start py-4 border-t border-n-6"}>
                                    <Image src={check} alt={"check"} width={24} height={24}/>
                                    <p className={"ml-4"}>{service}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <Generating className={"absolute left-4 right-4 bottom-4 border border-n-1/10 lg:left-1/2 lg-right-auto lg:bottom-8 lg:-translate-x-1/2"} />
                </div>
            </div>
            <div className={"relative z-1 grid gap-5 lg:grid-cols-2  items-center justify-center max-w-[105rem] xl:ml-[5rem]"}>
                <div className={"relative min-h-[46rem] border border-n-1/10 rounded-3xl overflow-hidden"}>
                    <div className={"absolute inset-0"}>
                        <Image src={service2} alt={"service2"} width={630} height={750} className={"h-full w-full object-cover"}/>
                        <div className={"absolute inset-0 flex flex-col justify-end p-8 bg-gradiant-to-b from-n-8/0 to-n-8/90 lg:p-15"}>
                            <h4 className={"h4 mb-4"}>Photo Editing</h4>
                            <p className={"body-2 mb-[3rem] text-n-3"}>Automatically enhance your photos using our ai app try it it now !</p>
                        </div>
                        <PhotChatMessage />
                    </div>
                </div>
                <div className={"p-4 bg-n-7  rounded-3xl overflow-hidden lg:min-h-[46rem]"}>
                    <div className={"py-12 px-4 xl:px-8"}>
                        <h4 className={"h4 mb-4"}>Video Generation</h4>
                        <p className={"body-2 mb-[2rem] text-n-3"}>The World Most PowerFull Ai photo and Video Art  Generation engine what will you create?</p>
                        <ul className={"flex items-center justify-between"}>
                            {brainwaveServicesIcons.map((service,index) => (
                                <li key={index} className={`flex items-center  rounded-2xl justify-center ${index === 2? "w-[3rem] h-[3rem] p-0.25 bg-conic-gradient md:w-[4.5rem] md:h-[4.5rem]"
                                    :"flex w-10 h-10 bg-n-6 md:w-15 md:h-15 "} `}>
                                    <div className={index === 2 ? `flex items-center justify-center w-full h-full bg-n-7 rounded-[1rem] `:``}>
                                        <Image src={service} alt={service} width={24} height={24} />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className={"relative h-[20rem] bg-n-8 rounded-xl overflow-hidden md:h-[25rem] "}>
                        <Image src={service3} alt={"angry-robot"} className={"w-full h-full object-cover"} width={520} height={400}/>
                        <VideoChatMessage />
                        <VideoBar />
                    </div>
                    <Gradient />
                </div>
            </div>
        </Section>
    );
};

export default Services;
