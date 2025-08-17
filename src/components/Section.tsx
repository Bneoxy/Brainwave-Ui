import React from 'react';
import SectionSvg from "../../public/assets/svg/SectionSvg";

interface SectionProps {
    ClassName?: string;
    id?: string;
    crosses?: boolean;
    crossesOffset?: string;
    customPaddings?: string;
    children?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
                                             ClassName,
                                             id,
                                             crosses,
                                             crossesOffset,
                                             customPaddings,
                                             children
                                         }) => {
    return (
        <div
            id={id}
            className={`relative ${customPaddings || `py-10 lg:py-16 xl:py-20 ${crosses ? "zlg:py-32 xl:py-40" : ""}`} ${ClassName || ""}`}
        >
            {children}

            <div className="hidden absolute top-0 left-5 w-0.25 h-full bg-stroke-1 pointer-events-none md:block lg:left-0.5 xl:left-10"></div>
            <div className="hidden absolute top-0 right-5 w-0.25 h-full bg-stroke-1 pointer-events-none md:block lg:right-0.5 xl:right-10"></div>

            {crosses && (
                <>
                    <div
                        className={`hidden absolute top-0 left-7.5 right-0.75 h-0.25 bg-stroke-1 ${crossesOffset ?? ""} pointer-events-none lg:block xl:left-10 right-10`}
                    />
                    <SectionSvg crossesOffset={crossesOffset} />
                </>
            )}
        </div>
    );
};

export default Section;
