"use client";

import { ReactNode, useEffect, useRef, createContext, useContext } from "react";
import Lenis from "@studio-freight/lenis";

// Create a context to access Lenis instance from other components
const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

interface SmoothScrollProps {
	children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
	const lenisRef = useRef<Lenis | null>(null);
	const rafIdRef = useRef<number | null>(null);

	// Initialize Lenis smooth scrolling
	useEffect(() => {
		try {
			const lenis = new Lenis({
				duration: 1.2,
				easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
				touchMultiplier: 2,
				orientation: "vertical",
				wheelMultiplier: 1,
			});

			lenisRef.current = lenis;

			function raf(time: number) {
				lenis.raf(time);
				rafIdRef.current = requestAnimationFrame(raf);
			}

			rafIdRef.current = requestAnimationFrame(raf);

			return () => {
				if (rafIdRef.current) {
					cancelAnimationFrame(rafIdRef.current);
					rafIdRef.current = null;
				}
				lenis.destroy();
				lenisRef.current = null;
			};
		} catch (error) {
			console.error("Failed to initialize Lenis:", error);
			return () => {};
		}
	}, []);

	return (
		<LenisContext.Provider value={lenisRef.current}>
			{children}
		</LenisContext.Provider>
	);
}
