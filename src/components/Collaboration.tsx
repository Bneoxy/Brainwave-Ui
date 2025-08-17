import React from 'react';
import Section from "@/components/Section";
import {collabApps, collabContent, collabText} from "@/constants";
import Image from "next/image";
import {brainwaveSymbol, check} from "../../public/assets";
import Button from "@/components/Button";
import {LeftCurve, RightCurve} from "@/components/design/design/Collaboration";

const Collaboration = () => {
    return (
        <Section crosses>
            <div className={"container  lg:flex"}>
                <div className={"max-w-[25rem] "}>
                    <h2 className={"h2 mb-4 md:mb-8"}>Ai Chat App for Seamless Collaboration</h2>
                    <ul className={"max-w-[22rem] mb-10 md:mb-14"}>
                        {collabContent.map((item)=>(
                            <li key={item.id} className={"mb-3 py-3 xl:mb-9"}>
                                <div className={"flex items-center"}>
                                    <Image src={check} alt={"check"} width={24} height={24}/>
                                    <h6 className={"body-2 ml-5"}>{item.title}</h6>
                                </div>
                                    {item.text && <p className={"body-2 mt-3 text-n-4"}>{item.text}</p>}
                            </li>
                        ))}
                    </ul>
                    <Button>Try it Now</Button>
                </div>
                <div className={"lg:ml-auto xl:w-[38rem]"}>
                    <p className={"body-2 mb-4 text-n-4 md:mb-16 lg:mb-32 lg:w-[32rem] lg:mx-auto mt-4 "}>{collabText}</p>
                    <div className={"relative left-1/2 flex w-[22rem] aspect-square border border-n-6 rounded-full -translate-x-1/2 scale-100 md:scale-130"}>
                        <div className={"flex w-60 aspect-square  m-auto border border-n-6 rounded-full"}>
                            <div className={"w-[6rem] aspect-square m-auto p-[0.2rem] bg-conic-gradient rounded-full"}>
                                <div className={"flex items-center justify-center w-full h-full bg-n-8  rounded-full"}>
                                    <Image src={brainwaveSymbol} alt={"symbol"} width={48} height={48}/>
                                </div>
                            </div>
                        </div>
                        <ul>
                            {collabApps.map((item,index) => (
                                <li key={item.id} className="absolute top-0 left-1/2 h-1/2 -ml-[1.6rem] origin-bottom"
                                    style={{ transform: `rotate(${index * 45}deg)` }}>
                                    <div className={`relative -t-[1.6rem] flex w-[2.98rem] h-[2.98rem] bg-n-7 border border-n-1/20 rounded-xl `} style={{transform:`rotate(${index * -45}deg)`}}>
                                        <Image src={item.icon} alt={item.title} width={45} height={45} className={"mx-auto p-0.5"}/>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <LeftCurve/>
                        <RightCurve/>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Collaboration;
