import React from 'react';
import Image from "next/image";
import {loading} from "../../public/assets";

interface IProps {
    className?: string;
}

const Generating:React.FC<IProps> = ({className}) => {
    return (
        <div className={`flex items-center h-[3.5rem] px-6 bg-n-8/80 rounded-[1.7rem] ${className||""} text-base`}>
            <Image src={loading} alt={"loader"} className={"mr-4"} width={25} height={25}/>
            Ai is generating
        </div>
    );
};

export default Generating;
