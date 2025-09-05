// components/ImageScrub.tsx
"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { imageLoader } from '@/utils/imageLoader'; // Import the loader

gsap.registerPlugin(ScrollTrigger);

interface ImageScrubProps {
  imagePath: string;
  numFrames: number;
  frameNamePrefix?: string;
  frameNameSuffix?: string;
  startIndex?: number;
}

const ImageScrub: React.FC<ImageScrubProps> = ({
  imagePath,
  numFrames,
  frameNamePrefix = '',
  frameNameSuffix = '.png',
  startIndex = 1,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPreloading, setIsPreloading] = useState(true);

  // Use a ref to store preloaded images for a faster swap
  const preloadedImagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const framePaths = Array.from({ length: numFrames }, (_, i) => {
      const frameNumber = String(i + startIndex).padStart(2, '0');
      return `${imagePath}${frameNamePrefix}${frameNumber}${frameNameSuffix}`;
    });

    // Preload all images and store them in the ref
    const preloadImages = () => {
      let loadedCount = 0;
      framePaths.forEach((path) => {
        const img = new window.Image();
        img.onload = () => {
          loadedCount++;
          if (loadedCount === numFrames) {
            setIsPreloading(false);
          }
        };
        img.src = path;
        preloadedImagesRef.current.push(img);
      });
    };

    preloadImages();
  }, [imagePath, numFrames, frameNamePrefix, frameNameSuffix, startIndex]);

  useEffect(() => {
    if (!isPreloading && containerRef.current) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${containerRef.current.clientHeight * 2}`,
          scrub: 0.25,
          pin: true,
        },
      });

      timeline.to(
        { frame: 0 },
        {
          frame: numFrames - 1,
          snap: 'frame',
          ease: 'none',
          onUpdate: function () {
            const newFrameIndex = Math.round(this.targets()[0].frame);
            if (newFrameIndex !== currentFrameIndex) {
              setCurrentFrameIndex(newFrameIndex);
            }
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isPreloading, numFrames, currentFrameIndex]);

  const currentFramePath = `${imagePath}${frameNamePrefix}${String(currentFrameIndex + startIndex).padStart(2, '0')}${frameNameSuffix}`;

  return (
    <div className="image-scrub-container" ref={containerRef}>
      <div className="image-wrapper">
        {isPreloading ? (
          <div className="loading-indicator">Loading images...</div>
        ) : (
          <Image
            src={currentFramePath}
            loader={imageLoader}
            alt="Animated frames"
            width={1920} // Set your image dimensions
            height={1080}
            priority={true} // High-priority image to load early
            style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
            unoptimized={true} 
          />
        )}
      </div>
      <div className="spacer" style={{ height: `${numFrames * 200}px` }} />
    </div>
  );
};

export default ImageScrub;