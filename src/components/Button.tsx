

import React from 'react';
import ButtonSvg from "../../public/assets/svg/ButtonSvg";

interface ButtonProps{
    className?: string,
    href?: string,
    onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    children?: React.ReactNode;
    px?:string,
    white?:boolean,
}

const Button: React.FC<ButtonProps> = ({className,href,onClick,children,px,white}) => {
    const classes = `button relative  items-center justify-center h-11 transition-colors hover:text-color-1 ${px || "px-7"} ${white ? "text-n-8" : "text-n-1"} ${className || ""}`;


    const spanClasses= "relative z-10"
    const renderButton = () =>(
        <button className={classes} onClick={onClick}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg(white)}
        </button>
    )
    const renderLink = () =>(
        <a href={href} className={classes} onClick={onClick}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg(white)}
        </a>
    )


    return href? renderLink() : renderButton();
};

export default Button;
