//@ts-ignore

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import './VideoComponent.css'
gsap.registerPlugin(ScrollTrigger);

const VideoPlayer: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoUrl =
    "https://www.youtube.com/embed/uvGQhTO3D_U?controls=0&enablejsapi=1&rel=0";

  useEffect(() => {
    const onYouTubeIframeAPIReady = () => {
      const iframeElement = iframeRef.current;

      if (iframeElement) {
        const player = new window.YT.Player(iframeElement, {
          events: {
            onReady: (event) => {
              ScrollTrigger.create({
                trigger: iframeElement,
                start: "top 50%",
                end: "bottom 50%",
                onEnter: () => event.target.playVideo(),
                onLeave: () => event.target.pauseVideo(),
                onEnterBack: () => event.target.playVideo(),
                onLeaveBack: () => event.target.pauseVideo(),
              });
            },
          },
        });
      }
    };

    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
    } else {
      onYouTubeIframeAPIReady();
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
    <div className="vid-div relative">
      <div className="video-container">
        <iframe
          ref={iframeRef}
          className="video-iframe"
          src={videoUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      {/* Floating geometric shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      {/* Ambient particles for surreal effect */}
      <div className="ambient-particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 12}s`,
              animationDuration: `${10 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>


        <div className="VideoGradientBridge" ></div>
    </div>
            


    </>
  );
};

export default VideoPlayer;
