import React, { useState, useEffect } from "react";

const LandingNew: React.FC = () => {
	const [imagesLoaded, setImagesLoaded] = useState(false);
	const [loadedCount, setLoadedCount] = useState(0);
	const totalImages = 9;

	useEffect(() => {
		if (loadedCount === totalImages) {
			setImagesLoaded(true);
		}
	}, [loadedCount]);

	const handleImageLoad = () => {
		setLoadedCount((prev) => prev + 1);
	};


	return (
		<>
<style jsx global>{`
	@keyframes cloudFloat {
		0% { 
			transform: translateX(-100vw); 
		}
		100% { 
			transform: translateX(100vw); 
		}
	}

	 .orangeToArchitectureGradient {
  height: 5rem;
  width: 100%;
  background: linear-gradient(to bottom, transparent 0%, #FF6B00 80%);
  position: absolute;
  bottom: 10px;
  z-index: 20;
  margin-bottom: -40px; 
} 
`}</style>

			<section
				className="relative w-full h-screen overflow-hidden"
				style={{
					backgroundImage: "url('/images/home/custom-bg.png')",
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
				}}
			>
			{/* Architecture layer: full width, stuck to bottom */}
			{/* Centered sun/card below B/W */}
			{/* <img
				src="/images/Asset 5@4x.png"
				alt="Sun and pattern card"
				className="absolute left-1/2 bottom-6 -translate-x-1/2 w-[60vw] max-w-[900px] h-auto object-contain"
				style={{ zIndex: 5 }}
			/> */}

			{/* Architecture layer: full width, stuck to bottom */}
			<img
				src="/images/Asset 4@4x.png"
				alt="Architecture foreground"
				className="absolute left-0 w-full -bottom-[2rem] h-full object-cover"
				style={{ zIndex: 19 }}
			/>
			{/* Red clouds layer: full width, above architecture */}
			<img
				src="/images/Layer 5.png"
				alt="Red clouds"
				className="absolute left-12 bottom-16 opacity-50 w-[58rem] h-auto object-contain"
				style={{ zIndex: 3 }}
			/>
			<img
				src="/images/home/Layer.png"
				alt="Red clouds"
				className="absolute left-44 opacity-25 bottom-44 w-[58rem] h-auto object-contain"
				style={{ zIndex:  2}}
			/>
			<img
				src="/images/home/sun.png"
				alt="Sun"
				className="absolute left-72 bottom-48 w-[58rem] h-auto object-contain"
				style={{ zIndex: 1 }}
			/>

			{/* Static cloud layers */}
			{[
				{ src: "/images/Layer 2.png", edge: "left", top: "-15%", left:"-4rem", width: "50vw", z: 8 },
				{ src: "/images/Layer 3.png", edge: "right", top: "0%", right:"-1rem", width: "32vw", z: 8 },
				// { src: "/images/Layer 5.png", edge: "left", left:"4rem", top: "12%", width: "38vw", z: 18 },
				{ src: "/images/Layer 7.png", edge: "right", top: "15%",right:"20%" ,width: "25vw", z: 7 },
			].map((c, i) => (
				<img
					key={`static-${i}`}
					src={c.src}
					alt={`Static cloud ${i + 1}`}
					className="absolute h-auto object-contain pointer-events-none"
					style={{
						left: c.edge === "left" ? c.left : undefined,
						right: c.edge === "right" ? c.right : undefined,
						top: c.top as string,
						width: c.width as string,
						zIndex: c.z as number,
					}}
				/>
			))}

			{/* Animated Layer 4 and 6 (with duplicates) */}
			{/* {[
				// { src: "/images/Layer 4.png", left: "50%", top: "10%", width: "55vw", duration: 8, delay: 0 },
				{ src: "/images/Layer 4.png", left: "20%", top: "18%", width: "42vw", duration: 10, delay: 1 },
				// { src: "/images/Layer 6.png", left: "14%", top: "5%", width: "36vw", duration: 7, delay: 0.5 },
				// { src: "/images/Layer 6.png", left: "65%", top: "12%", width: "28vw", duration: 9, delay: 1.5 },
			].map((c, i) => (
				<img
					key={`animated-${i}`}
					src={c.src}
					alt={`Animated cloud ${i + 1}`}
					className="absolute h-auto object-contain pointer-events-none"
					style={{
						left: c.left as string,
						top: c.top as string,
						width: c.width as string,
						zIndex: 18,
						animation: `cloudFloat ${c.duration}s ease-in-out ${c.delay}s infinite alternate`,
					}}
				/>
			))} */}

			{/* Animated Layer 4 and 6 (with duplicates) */}
{[
	{ src: "/images/Layer 4.png", left: "20%", top: "15%", width: "44vw", duration: 20, delay: 0,z:18 },
	{ src: "/images/Layer 6.png", left: "65%", top: "25%", width: "20vw", duration: 18, delay: 4,z:7 },
	{ src: "/images/Layer 4.png", left: "20%", top: "15%", width: "20vw", duration: 20, delay: 10,z:10 },
	{ src: "/images/Layer 6.png", left: "22%", top: "28%", width: "12vw", duration: 25, delay: 8,z:15 },
].map((c, i) => (
	<img
		key={`animated-${i}`}
		src={c.src}
		alt={`Animated cloud ${i + 1}`}
		className="absolute h-auto object-contain pointer-events-none"
		style={{
			left: c.left as string,
			top: c.top as string,
			width: c.width as string,
			zIndex: c.z,
			animation: `cloudFloat ${c.duration}s linear ${c.delay}s infinite alternate`,
		}}
	/>
))}

			{/* Saturnalia title: centered above all */}
			<img
				src="/images/Asset 3@4x.png"
				alt="Saturnalia 2025 title"
				className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42vw] max-w-[1100px] h-auto object-contain"
				style={{ zIndex: 30 }}
			/>
		        <div className="orangeToArchitectureGradient"></div>
		</section>

		</>
	);
};

export default LandingNew;
