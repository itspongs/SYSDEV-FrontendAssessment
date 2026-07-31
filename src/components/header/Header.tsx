"use client"

import Image from "next/image";
import LinearLogo from "@/assets/logos/wordmark-light.png"
import NavBar from "@/assets/icons/navbar.png"
import { useState } from "react"
import MobileMenu from "./HeaderMobile"

export default function Header(){
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 w-full h-18 flex items-center backdrop-blur-lg border-b border-[#28282a]" 
        style={{ background: 'linear-gradient(180deg, var(--header-bg) 0%, color-mix(in oklab, var(--header-bg) 100%, transparent 30%) 100%)' }}>
            <div className="flex items-center justify-between w-full px-4 md:px-[clamp(0px,calc((100vw-1024px)/2),87px)] md:mx-[35px]">
                <Image
                    src={LinearLogo}
                    alt="Linear Logo"
                    width={120}
                    height={30}
                    className="my-auto w-22 h-[22px]"
                />

                <div className="hidden md:flex items-center text-[#8a8f98]">
                    <nav aria-label="Main Navigation">
                        <ul className="flex items-center">
                            <li><a className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">Product</a></li>
                            <li><a className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">Resources</a></li>
                            <li><a className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">Customers</a></li>
                            <li><a className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">Pricing</a></li>
                            <li className="hidden lg:block"><a className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">Now</a></li>
                            <li><a className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">Contact</a></li>
                        </ul>
                    </nav>
                    <div className="w-px h-4 bg-[#28282a] mx-3 inline-block align-middle" />
                    <button className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">
                        Log in
                    </button>
                    <button className="text-black bg-[#e5e5e6] hover:bg-white rounded-full ml-3 py-[7px] px-[13px] transition-colors duration-100 text-[13px] cursor-pointer">
                        Sign up
                    </button>
                </div>

                <div className="md:hidden flex items-center justify-end gap-3 text-[#8a8f98]">
                    <button className="hover:text-white hover:bg-[#1c1c1d] rounded-full py-2 px-3 transition-colors duration-100 text-[11px] sm:text-[12px] whitespace-nowrap cursor-pointer">
                        Log in
                    </button>
                    <button className="text-black bg-[#e5e5e6] hover:bg-white rounded-full py-2 px-3 transition-colors duration-100 text-[11px] sm:text-[12px] whitespace-nowrap cursor-pointer">
                        Sign up
                    </button>
                    <button className="text-[#8a8f98] p-2 ml-1" onClick={() => setIsOpen(!isOpen)}>
                        <Image 
                            src={NavBar}
                            alt="Menu"
                            width={24}
                            height={24}
                            className="invert w-5 h-5 cursor-pointer"
                        />
                    </button>
                </div>
            </div>
            <MobileMenu isOpen={isOpen} />
        </header>
    )
}
