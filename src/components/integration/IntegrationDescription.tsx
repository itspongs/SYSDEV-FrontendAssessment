"use client"

import Image from "next/image"
import { useState } from "react"
import figma1 from "@/src/assets/integrations/figma-1.avif"
import figma2 from "@/src/assets/integrations/figma-2.avif"
import figma3 from "@/src/assets/integrations/figma-3.avif"
import arrowButtonLeft from '@/src/assets/icons/arrow-button-left.png'
import arrowButtonRight from '@/src/assets/icons/arrow-button-right.png'

export default function IntegrationDescription(){
    const slides = [
        {image: figma1, caption: "Streamline work across design and engineering with the Figma plugin for Linear"},
        {image: figma2, caption: "Create and link issues to frames, sections, and pages"},
        {image: figma3, caption: "Update status and assign issues from the canvas"},
    ]

    const [current, setCurrent] = useState(0)

    return (
        <div>
            <div className="mt-5 mb-15">
                <div className="hidden md:block">
                    <Image
                        src={slides[current].image}
                        alt="slide"
                        width={1024}
                        height={768}
                        className="w-full rounded-2xl"
                    />
                    <div className="flex items-center justify-between">
                        <p className="text-[#8a8f98] text-[12px] my-[15px] font-medium tracking-normal">{slides[current].caption}</p>
                        <div className="flex item-row shrink-0">
                            <button 
                                onClick={() => setCurrent(current - 1)} disabled={current === 0}
                                className="rounded-full hover:bg-[#1c1c1d] p-3"
                            > 
                                <Image 
                                    src={arrowButtonLeft} 
                                    alt="Left Arrow Button" 
                                    width={20} height={20} 
                                    className="invert opacity-50 cursor-pointer w-3 h-3 p-[1px] hover:opacity-100 duration-100" 
                                />
                            </button>
                            <button 
                                onClick={() => setCurrent(current + 1)} disabled={current === slides.length - 1}
                                className="rounded-full hover:bg-[#1c1c1d] p-3"
                            > 
                                <Image 
                                    src={arrowButtonRight} 
                                    alt="Right Arrow Button" 
                                    width={20} height={20} 
                                    className="invert opacity-50 cursor-pointer w-3 h-3 p-[1px] hover:opacity-100 duration-100" 
                                /> 
                            </button>
                        </div>
                    </div>
                </div>
                <div className="md:hidden flex overscroll-x-contain overflow-x-auto snap-x snap-mandatory gap-4 pb-6 px-[12px]">
                    {slides.map((slide, index) => (
                        <div key={index} className="snap-start min-w-[300px] max-w-[300px] flex-shrink-0">
                            <div className="overflow-hidden rounded-md bg-[#111113] shadow-lg shadow-black/20">
                                <Image
                                    src={slide.image}
                                    alt={slide.caption}
                                    width={300}
                                    height={180}
                                    className="w-full h-auto rounded-md"
                                />
                            </div>
                            <p className="mt-3 text-[#8a8f98] text-[12px] leading-snug whitespace-normal break-words max-w-[280px]">
                                {slide.caption}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mb-15">
                <h1 className="text-2xl font-semibold mb-2 text-white">Overview</h1>
                <p className="text-gray-300 text-[15px]">Streamline design and development with integrated tooling for Figma. Install the Linear plugin for Figma to create and link issues to designs. You can also enable embedded previews of your designs in Linear issues and documents.</p>
            </div>
            <div className="mb-15">
                <h1 className="text-2xl font-semibold mb-4 text-white">Linear Plugin for Figma</h1>
                <p className="text-gray-300 text-[15px]">Run the Linear plugin to see all Linear issues linked to your design in Figma. You can link individual frames, sections, and pages to existing Linear issues or create new issues directly from the canvas.</p><br />
                <p className="text-gray-300 text-[15px]">Selecting an issue takes you to the linked design and shows you key issues details related to it, letting you navigate designs in context and understand the current state of work. From the plugin, mark issues done or assign issues to team members when designs are ready for development. When an issue changes status in Linear, it is synced across to the plugin on Figma instantly.</p>
            </div>
            <div className="mb-15">
                <h1 className="text-2xl font-semibold mb-4 text-white">Configure</h1>
                <p className="text-gray-300 text-[15px]">Anyone with a Linear account can install and run the plugin from Figma under{' '} 
                    <a 
                    href="https://figma.com/resources/plugins/linear"
                    rel="noopener noreferrer"
                    className="text-white text-[15px]tracking-normal hover:text-white transition-colors duration-100 underline decoration-[#8a8f98] decoration-1 underline-offset-2  hover:decoration-white duration-100">
                        Resources {'>'} Plugins {'>'} Linear
                    </a>
                    {' '}(also available under Plugins in Dev Mode). If you do not have a Linear account, you will not be able to access the plugin.</p>
            </div>
            <div className="mb-15">
                <h1 className="text-2xl font-semibold mb-4 text-white">Embed Figma Previews</h1>
                <p className="text-gray-300 text-[15px]">Embedding Figma files into Linear issues is simple - just paste a Figma link into Linear’s Markdown editor. The app will turn the link into an embed that shows the Figma file name along with an image snapshot of what the file looked like at the moment that you embedded it. When viewing an embed, click on the image to preview the file in Linear or on the file or canvas name to open it in Figma.</p>
            </div>
            <div className="mb-15">
                <h1 className="text-2xl font-semibold mb-4 text-white">Configure</h1>
                <p className="text-gray-300 text-[15px]">A Linear admin can go to{' '} 
                    <a 
                    href="https://linear.app/settings/integrations/figma"
                    rel="noopener noreferrer"
                    className="text-white text-[15px]tracking-normal hover:text-white transition-colors duration-100 underline decoration-[#8a8f98] decoration-1 underline-offset-2  hover:decoration-white duration-100">
                        settings
                    </a>
                    {' '}to connect your organization’s Figma account to Linear. Once enabled, the integration will work for everyone in your workspace when they paste a Figma link.</p>
            </div>
        </div>
        
    )
}