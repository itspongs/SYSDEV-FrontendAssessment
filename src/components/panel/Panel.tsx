import Image from "next/image"
import FigmaLogo from "@/src/assets/logos/figma-colored.avif"
import Verified from "@/src/assets/icons/verified.png"

export default function Panel(){
    return (
        <div className="box-border w-full flex flex-col items-start gap-1 p-0 md:py-1 md:px-7 md:sticky md:top-24">
                <div className="flex items-center gap-4 py-4 max-[640px]:py-2 mb-[8px] md:mb-0">
                    <Image
                        src={FigmaLogo}
                        alt="Figma Logo"
                        width={64}
                        height={64}
                        className="mx-auto my-auto align-center w-12 h-12 shrink-0 rounded-lg"
                    />
                    <div>
                        <p className="text-white text-[14px] font-medium">Figma</p>
                        <div className="flex items-center">
                            <p className="text-[#8a8f98] text-[14px] font-medium tracking-normal">
                                By Linear
                            </p>
                            <Image
                                src={Verified}
                                alt="Verified Badge"
                                width={64}
                                height={64}
                                className="mx-[1px] my-auto align-center w-[15px] h-[15px] shrink-0 opacity-35 invert"
                            />
                        </div>
                    </div>
                </div>
                <hr className="border-[#28282a] border-t-2 w-full h-2 my-2"/>
                <div className="flex flex-col items-start gap-3 w-full max-w-full md:max-w-[260px]">
                    <div>
                        <p className="text-white text-[14px] font-medium">Website</p>
                        <a
                            href="https://figma.com" 
                            className="text-[#8a8f98] text-[14px] font-medium tracking-normal hover:text-white transition-colors duration-100 "
                            target="_blank"
                            rel="noopener noreferrer">figma.com
                        </a>
                    </div>
                    <div className="max-[640px]:hidden">
                        <p className="text-white text-[14px] font-medium">Category</p>
                        <a
                            href="https://linear.app/integrations/media-and-design" 
                            className="text-[#8a8f98] text-[14px] font-medium tracking-normal hover:text-white transition-colors duration-100 "
                            rel="noopener noreferrer">Media & Design, 
                        </a>
                        <a
                            href="https://linear.app/integrations/linear-crafted" 
                            className="text-[#8a8f98] text-[14px] font-medium tracking-normal hover:text-white transition-colors duration-100 "
                            rel="noopener noreferrer"> Linear crafted, 
                        </a> 
                        <a 
                            href="https://linear.app/integrations/essentials" 
                            className="text-[#8a8f98] text-[14px] font-medium tracking-normal hover:text-white transition-colors duration-100 "
                            rel="noopener noreferrer"> Essentials
                        </a>
                    </div>
                    <div className="max-[640px]:hidden">
                        <p className="text-white text-[14px] font-medium">Docs</p>
                        <a
                            href="https://linear.app/docs/figma" 
                            className="text-[#8a8f98] text-[14px] font-medium tracking-normal hover:text-white transition-colors duration-100 "
                            target="_blank"
                            rel="noopener noreferrer">Figma Docs
                        </a>
                    </div>
                    <div>
                        <p className="text-white text-[14px] font-medium">Contact</p>
                        <a
                            href="mailto:support@linear.app" 
                            className="text-[#8a8f98] text-[14px] font-medium tracking-normal hover:text-white transition-colors duration-100 "
                            target="_blank"
                            rel="noopener noreferrer">Email Linear
                        </a>
                    </div>
                    <div className="w-full self-stretch max-[640px]:hidden">
                        <a href="https://linear.app/settings/integrations/figma" className="block w-full">
                            <button
                            className="text-black font-medium w-full bg-[#e5e5e6] hover:bg-white rounded-full py-[7px] px-[13px] mt-8 transition-colors duration-100 text-[13px] cursor-pointer"
                            >Add to Linear</button>
                        </a>
                    </div>
                </div>
            </div>
    )
}