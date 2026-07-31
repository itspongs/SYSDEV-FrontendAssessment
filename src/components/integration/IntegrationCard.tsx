import Image, { StaticImageData } from "next/image"
import arrowButton from '@/src/assets/icons/arrow-button-right.png'

type IntegrationCardProps = {
    name: string
    description: string
    logo: StaticImageData
    href: string
}

export default function IntegrationCard({ name, description, logo, href }: IntegrationCardProps) {
    return (
        <a href={href} className="bg-[#151616] border-1 border-[#28282a] rounded-xl block cursor-pointer hover:bg-[#1c1c1f] transition-colors group w-full">
            <div className="py-8 px-2 flex justify-center items-center w-full h-[240px] md:h-[230px]">
                <Image
                    src={logo}
                    alt="Logo"
                    width={64}
                    height={64}
                    className="mx-auto my-auto align-center invert w-27 h-27 p-4 shrink-0"
                />
            </div>
            <div className="flex flex-col p-[27px] border-t-1 border-[#28282a]">
                <p className="text-[#8a8f98] text-[15px] font-medium">
                    {name}
                </p>
                <div className="flex items-end justify-between gap-2 pt-[10px]">
                    <p className="text-white text-[17px] font-medium tracking-normal line-clamp-2">
                        {description}
                    </p>
                    <button className="shrink-0 bg-transparent border border-[#28282a] text-white h-10 w-10 rounded-full flex items-center justify-center group-hover:bg-[#28282a] cursor-pointer">
                        <Image 
                            src={arrowButton} 
                            alt="Arrow Button" 
                            width={20} height={20} 
                            className="invert opacity-50 w-3 h-3" 
                        />
                    </button>
                </div>
            </div>
        </a>
    )
}


