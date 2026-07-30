type MobileMenuProps = {
    isOpen: boolean
}

export default function MobileMenu({ isOpen }: MobileMenuProps) {
    if (!isOpen) return null

    return (
        <div className="absolute top-18 left-0 w-full border-b border-[#28282a] md:hidden"
        style={{ background: 'var(--header-bg)' }}>
            <nav className="flex flex-col px-6 py-4 text-[#8a8f98]">
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px] cursor-pointer">Product</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px] cursor-pointer">Resources</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px] cursor-pointer">Customers</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px] cursor-pointer">Pricing</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px] cursor-pointer">Now</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px] cursor-pointer">Contact</a>
            </nav>
        </div>
    )
}
