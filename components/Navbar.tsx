import React from "react";
import Image from "next/image";
import { Pixelify_Sans } from 'next/font/google'

const pixelifySans = Pixelify_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
})


type NavbarProps = {
	className?: string;
};

const Navbar: React.FC<NavbarProps> = ({ className }) => {
	const navItems = [
		{ label: "HOME", href: "/" },
		{ label: "ABOUT", href: "/about" },
		{ label: "SPONSOR", href: "/sponsor" },
		{ label: "FAQS", href: "/faqs" },
	];

	const rightNavItems = [
		{ label: "EVENTS", href: "/events" },
		{ label: "GALLERY", href: "/gallery" },
		{ label: "TEAM", href: "/team" },
	];

	return (
		<nav
			className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-center pointer-events-none ${
				className ?? ""
			}`}
			style={{ background: "transparent" }}
		>
			<div className="w-full flex items-center justify-center py-7">
				<div className="relative flex justify-center pointer-events-auto" style={{ width: "100vw", maxWidth: 2080, height: 64 }}>
					{/* <Image
						src="/images/Asset 6@4x.png"
						alt="Navbar decorative bar"
						fill
						sizes="95vw"
						className="object-contain"
						priority
					/> */}
					
					{/* Navigation Content */}
					<div className={`${pixelifySans.className}  absolute rounded-4xl bg-[#FF9800] [box-shadow:7px_7px_10px_0px_rgba(0,0,0,0.75)]  flex items-center justify-center gap-12 px-8 md:px-16`}>
						{/* Left Navigation Items */}
						<div className="flex items-center space-x-8">
							{/* Logo/Number */}
							<img src="/images/thapar.png" className="text-white font-bold h-12 w-12 object-contain tracking-wider" style={{ fontFamily: 'serif' }}>
							</img>
							
							{/* Left Nav Items */}
							<div className="hidden md:flex items-center space-x-6">
								{navItems.map((item) => (
									<a
										key={item.label}
										href={item.href}
										className="text-white font-semibold text-lg hover:text-gray-300 transition-colors duration-200"
									>
										{item.label}
									</a>
								))}
							</div>
						</div>

						{/* Center Logo */}
							<img src="/images/sat.png" className="text-white font-bold text-xl tracking-wider" style={{ fontFamily: 'serif' }}>
							</img>

						{/* Right Navigation Items */}
						<div className="flex items-center space-x-8">
							{/* Right Nav Items */}
							<div className="hidden md:flex items-center space-x-6">
								{rightNavItems.map((item) => (
									<a
										key={item.label}
										href={item.href}
										className="text-white font-semibold text-lg hover:text-gray-300 transition-colors duration-200"
									>
										{item.label}
									</a>
								))}
							</div>
							
							{/* Profile Avatar */}
							{/* <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
								<div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
									<div className="w-4 h-4 rounded-full bg-pink-300"></div>
								</div>
							</div> */}
													<button
								className={`bg-[#BB56D1] text-white px-5 py-2 rounded-[20px] cursor-pointer border-2 border-[#1A1B35] text-[1.05rem] font-bold hover:bg-[#A548C4] transition-colors duration-200 ${pixelifySans.className}`}
						>
							REGISTER
						</button>
						</div>
					</div>

					{/* Mobile Menu Button */}
					<div className="absolute right-4 top-1/2 transform -translate-y-1/2 md:hidden pointer-events-auto">
						<button className="text-white p-2">
							<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
							</svg>
						</button>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;