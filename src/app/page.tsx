import IntegrationCard from '@/components/integration/IntegrationCard';
import { integrations } from '../data/integrations';

export default function Home() {
  return (
    <div className="flex items-center flex-col gap-4 w-full my-[80px] px-[6px]">
      <p className="text-[#8a8f98] text-[14px] font-medium tracking-normal"> 
        <a 
          className="hover:text-white transition-colors duration-100 group text-[14px]" 
          href="https://linear.app/integrations"
        > Integrations 
        </a> / Essentials
      </p>
      <div>
        <h1 className="text-[27px] px-4 sm:text-[28px] md:text-[38px] lg:text-[45px] sm:px-0 md:px-0 m-1 mx-auto max-w-[min(100%,420px)] md:max-w-none text-center font-semibold text-white tracking-tight leading-[1.05]">
          Key integrations to enhance <br />your Linear experience
        </h1>
      </div>
      <div className="w-full pt-5 md:pt-20 px-[clamp(18px,calc((100vw-1200px)/2),250px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:max-w-[1024px] lg:mx-auto">
          {integrations.map((item) => (
            <IntegrationCard 
            key={item.name}
            name={item.name}
            description={item.description}
            logo={item.logo}
            href={item.href}
            />
          ))}
        </div>
      </div>
    </div>
    
  );
}
