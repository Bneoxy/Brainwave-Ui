import React from 'react';
import {notificationImages} from "@/constants";
import Image from "next/image";
import {notification1} from "../../public/assets";

interface NotificationProps {
    className?: string;
    title?: string;
}

const Notification:React.FC<NotificationProps> = ({className,title}) => {
    return (
        <div className={`${className|| ""} flex items-center p-4 pr-6 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl gap-5`}>
            <Image src={notification1} alt={"generate"}  width={62} height={62} className={"rounded-xl"}/>
            <div className={"flex-1 flex items-center flex-col gap-2"}>
                <h6 className={"mb-1 font-semibold text-base"}>{title}</h6>
                <div className={"flex items-center justify-between gap-4.5"}>
                    <ul className={"flex -m-0.5 gap-1 items-center"}>
                        {notificationImages.map((item,index) => (<li key={index} className={""}>
                            <Image src={item} className={"w-full  flex items-center rounded-full "} alt={"title"} width={50} height={50} />
                        </li>))}
                    </ul>
                    <div className={"body-2 text-n-13"}>
                        1m ago
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Notification;
