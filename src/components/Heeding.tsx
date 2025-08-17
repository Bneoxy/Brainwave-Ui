import React from 'react';
import TagLine from "@/components/TagLine";

interface props{
    className?: string;
    title?: string;
    text?: string;
}

const Heeding:React.FC<props> = ({className,title,text,}) => {
    return (
        <div
        className={`${className} max-w-[45rem] mx-auto mb-12 lg:mb-20`}>
            {title && <h2 className={"h2 text-n-1 "}>{title}</h2>}
            {text && <p className={"body-2 mt-4 text-n-4 text-center"}>{text}</p>}
        </div>
    );
};

export default Heeding;
