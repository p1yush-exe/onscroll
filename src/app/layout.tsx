import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Saturnalia - Coming Soon",
	description: "Saturnalia 2025",
};

export default function RootLayout({
	children,
}: {
	readonly children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<head></head>
			<body
				className={inter.className}
				suppressHydrationWarning={true}
			>
				{children}
			</body>
		</html>
	);
}
