import React from 'react';
import Section from "@/components/Section";
import Heeding from "@/components/Heeding";
import {benefits} from "@/constants";
import Image from "next/image";
import Arrow from "../../public/assets/svg/Arrow";
import {GradientLight} from "@/components/design/design/Benefits";
import ClipPath from "../../public/assets/svg/ClipPath";

const Benefits = () => {
    return (
        <Section id={"features"}>
            <div className={"container relative z-2"}>
                <Heeding
                className="md:max-w-md lg:max-w-2xl"
                title="Chat Smarter Not Harder with BrainWave"/>
            </div>
            <div className={"flex flex-wrap gap-10 mb-10 w-full p-10 items-center justify-center"}>
                {benefits.map((item)=>(
                    <div key={item.id} className={"block relative p-0.5 bg-no-repeat  bg-[length:100%_100%] md:max-w-[24rem]"}
                    style={{backgroundImage:`url(${item.backgroundUrl})`}}>
                        <div className={"relative z-2 flex flex-col min-h-[22rem] p-[2.4rem] pointer-events-none"}>
                            <h5 className={"h5 mb-5"}>{item.title}</h5>
                            <p className={"body-2 mb-6 text-n-3"}>{item.text}</p>
                            <div className={"flex items-center mt-auto"}>
                                <Image src={item.iconUrl} alt={"icon"} width={48} height={48}/>
                                <p className={"ml-auto font-family-code text-xs font-bold text-n-1 uppercase tracking-wider" }>Explore More</p>
                                <Arrow/>
                            </div>
                        </div>
                        {/*fix this later */}
                        {/*{item.light && <GradientLight />}*/}
                        <div className={"absolute inset-0.5 bg-n-8"} style={{ clipPath: "url(#benefits)" }}>
                            <div className={"absolute inset-0 opacity-0 transition-opacity hover:opacity-10"}>
                                {item.imageUrl && <Image src={item.imageUrl} alt={"image"} width={318} height={362} className={"w-full h-full object-cover"} />}
                            </div>
                        </div>
                        <ClipPath />
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Benefits;
