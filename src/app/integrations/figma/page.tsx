import Panel from "@/src/components/panel/Panel"
import IntegrationDescription from "@/src/components/integration/IntegrationDescription"

export const metadata = {
  title: "Figma Integration | Linear"
}

export default function FigmaIntegration() {

    return (
        <div className="flex flex-col gap-4 my-[65px] px-[12px] max-md:mx-3 md:px-[clamp(18px,calc((100vw-1000px)/2),450px)]">
            <p className="text-[#8a8f98] text-[14px] font-medium tracking-normal">
                <a
                    className="hover:text-white transition-colors duration-100"
                    href="https://linear.app/integrations"
                > Integrations
                </a> / Figma
            </p>
            <div>
                <h1 className="text-[37px] max-[640px]:text-[28px] text-start text-white font-semibold mb-[22px] max-[640px]:mb-3 tracking-tight leading-tight">
                    Create and link issues <br className="block md:hidden" />
                    directly from Figma
                </h1>
            </div>
            <hr className="border-[#28282a] border-t-2 w-full h-2 mb-[7px]"/>
            <div className="flex flex-col gap-4 w-full md:flex-row md:gap-8">
                <div className="order-1 md:order-2 flex w-full flex-col gap-4 md:w-[300px] shrink-0 md:sticky md:top-24 self-start md:ml-5">
                    <Panel />
                </div>
                <div className="order-2 md:order-1 flex-1">
                    <IntegrationDescription />
                </div>
            </div>
        </div>
    )
}