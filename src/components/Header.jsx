import React from "react";
import { HomeBanner } from "./HomeBanner";
import Image from "next/image";

export const Header = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 p-4">
            <div className="container">
                <div className="flex items-center justify-between">
                    <div className="logo">
                        <Image src={"/logo.png"} alt="logo" width={161} height={39}/>
                    </div>

                    <nav className="flex item-center justify-end gap-6">
                        <span className="text-gray-300 hover:text-white transition-all cursor-pointer">Home</span>
                        <span className="text-gray-300 hover:text-white transition-all cursor-pointer">Features</span>
                        <span className="text-gray-300 hover:text-white transition-all cursor-pointer">Specs</span>
                        <span className="text-gray-300 hover:text-white transition-all cursor-pointer">Product</span>
                        <span className="text-gray-300 hover:text-white transition-all cursor-pointer">FAQ</span>
                        <span className="text-gray-300 hover:text-white transition-all cursor-pointer">Contact</span>
                    </nav>
                </div>
            </div>
        </header>
    )
}