// components/VideoScrub.tsx
"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VideoScrubProps {
  videoSrc: string;
}

const VideoScrub: React.FC<VideoScrubProps> = ({ videoSrc }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;

    if (!video || !section) return;

    // Wait for the video to load metadata
    const onVideoLoaded = () => {
      // Create the GSAP timeline
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1, // Smooth scrubbing
        },
      });

      // Animate the video's current time from 0 to its duration
      timeline.fromTo(
        video,
        {
          currentTime: 0,
        },
        {
          currentTime: video.duration,
          ease: 'none',
        }
      );
    };

    if (video.readyState >= 2) {
      // If video metadata is already loaded
      onVideoLoaded();
    } else {
      // If not, wait for the 'loadedmetadata' event
      video.addEventListener('loadedmetadata', onVideoLoaded);
    }

    // Clean up event listener
    return () => {
      video.removeEventListener('loadedmetadata', onVideoLoaded);
    };
  }, []);

  return (
    <div className="video-scrub-container" ref={sectionRef}>
      <div className="video-wrapper">
        <video
          ref={videoRef}
          src={videoSrc}
          className="video-element"
          muted
          playsInline
          preload="auto"
        />
      </div>
      {/* Add extra height to make the scrubbing section long enough */}
      <div className="spacer" /> 
    </div>
  );
};

export default VideoScrub;