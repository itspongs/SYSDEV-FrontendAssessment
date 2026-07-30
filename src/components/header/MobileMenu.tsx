type MobileMenuProps = {
    isOpen: boolean
}

export default function MobileMenu({ isOpen }: MobileMenuProps) {
    if (!isOpen) return null

    return (
        <div className="absolute top-18 left-0 w-full border-b border-[#28282a] md:hidden"
        style={{ background: 'var(--header-bg)' }}>
            <nav className="flex flex-col px-6 py-4 text-[#8a8f98]">
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px]">Product</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px]">Resources</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px]">Customers</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px]">Pricing</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px]">Now</a>
                <a className="hover:text-white rounded-lg py-[10px] px-[13px] transition-colors duration-100 text-[14px]">Contact</a>
            </nav>
        </div>
    )
}
