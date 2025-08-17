import React from 'react';
import Section from "@/components/Section";
import Image from "next/image";
import {smallSphere, stars} from "../../public/assets";
import TagLine from "@/components/TagLine";

const Footer = () => {
    return (
        <Section  ClassName={"overflow-hidden w-full"} id="footer">
            <div className={"container relative  z-2 text-center w-full"}>
                <div className={"hidden relative justify-center mb-[6.5rem] lg:flex"}>
                    <Image src={smallSphere} alt={"sphere"} className={"relative z-1"} width={255} height={255}/>
                    <div className={"absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"}>
                        <Image src={stars} alt={"stars"} className={"w-full "} width={550} height={400}/>
                    </div>
                </div>
                <div className={"text-center flex items-center justify-center"}>
                    <TagLine className={""}> That was fun :))) developed by @bneoxy || some Bloody Footer </TagLine>
                </div>
            </div>
        </Section>
    );
};

export default Footer;
