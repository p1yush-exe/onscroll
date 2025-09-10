"use client";

import { useEffect, useState } from "react";

export default function VideoLoader() {
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		const video = document.getElementById("loader-video") as HTMLVideoElement;

		const onVideoEnd = () => {
			// Start fade out of video
			if (video.parentElement) {
				video.parentElement.style.opacity = "0";
			}

			// After video fades out, hide it and show main content
			setTimeout(() => {
				if (video.parentElement) {
					video.parentElement.style.display = "none";
				}
				const mainContent = document.getElementById("main-content");
				if (mainContent) {
					mainContent.style.opacity = "1";
				}
				setIsLoaded(true);
			}, 1000); // Corresponds to fade-out duration
		};

		video.addEventListener("ended", onVideoEnd);

		const playVideo = async () => {
			try {
				if (video.duration) {
					const desiredDuration = 2; // seconds
					video.playbackRate = video.duration / desiredDuration;
				}
				await video.play();
			} catch (error) {
				console.error(
					"Video autoplay failed, showing content immediately.",
					error,
				);
				onVideoEnd();
			}
		};

		// HAVE_METADATA state is 1.
		// If readyState is already there, play, otherwise wait for the event.
		if (video.readyState >= 1) {
			playVideo();
		} else {
			video.addEventListener("loadedmetadata", playVideo);
		}

		return () => {
			video.removeEventListener("ended", onVideoEnd);
			video.removeEventListener("loadedmetadata", playVideo);
		};
	}, []);

	if (isLoaded) {
		return null;
	}

	return (
		<div className="fixed top-0 left-0 w-screen h-screen bg-black z-[1000] transition-opacity duration-1000">
			<video
				id="loader-video"
				className="w-full h-full object-contain bg-black"
				muted
				playsInline
				preload="auto"
			>
				<source
					src="/videos/loader_new.mp4"
					type="video/mp4"
				/>
				Your browser does not support the video tag.
			</video>
		</div>
	);
}
