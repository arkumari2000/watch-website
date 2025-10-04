import Image from "next/image";
import React from "react";
import { AiOutlineNotification } from "react-icons/ai";
import { LiaMapMarkerAltSolid } from "react-icons/lia";
import { LuAlarmClock } from "react-icons/lu";



export const HomeBanner = () => {
    return (
        <section className="homeBanner w-full h-screen flex items-center justify-center">
            <div className="container grid grid-cols-2 relative z-50">
                <div className="info pr-10 flex flex-col gap-3 pt-28">
                    <h1 className="text-white font-normal text-[40px]">Multiple <span className="text-red-600">Sports</span> modes <br /> available</h1>
                    <p className="text-gray-200 text-[18px] leading-8">Our design projects are fresh and simple and will benefit your buisness greatly. Learn more about our work</p>

                    <div className="flex items-center gap-10 mt-4">
                        <div className="flex flex-col gap-2">
                            <span className="rounded-full bg-white w-14 h-14 flex items-center justify-center">
                                <AiOutlineNotification size={25} className="text-red-500" />
                            </span>
                            <span className="text-gray-200 text-[12px]">App Notifications</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="rounded-full bg-white w-14 h-14 flex items-center justify-center">
                                <LiaMapMarkerAltSolid size={25} className="text-red-500" />
                            </span>
                            <span className="text-gray-200 text-[12px]">Location Tracker</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="rounded-full bg-white w-14 h-14 flex items-center justify-center">
                                <LuAlarmClock size={25} className="text-red-500" />
                            </span>
                            <span className="text-gray-200 text-[12px]">Alarm Clock</span>
                        </div>
                    </div>
                </div>
                <div className="imgBox">
                    <Image priority={false} src="/product-6.png" width={500} height={572} alt='image' className="ele_mover" />
                </div>
            </div>
        </section>
    )
}