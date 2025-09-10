"use client";

import { useMemo, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

type Box = {
  content: string;
  contentType: "image" | "video";
};

function BoxItem({
  box,
  i,
  numColumns,
}: {
  box: Box;
  i: number;
  numColumns: number;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const column = i % numColumns;
  const isCenter = column === 1 || column === 2;
  const isLeft = column < numColumns / 2;

  const scale = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    [0.5, 1, 1, 0.5]
  );
  const z = useTransform(scrollYProgress, [0, 1], [-500, 200]);
  const rotateY = isCenter
    ? 0
    : useTransform(scrollYProgress, [0, 1], isLeft ? [45, -45] : [-45, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      className="relative w-full overflow-hidden aspect-square"
      style={{
        boxShadow:
          "inset 0 0 0 2px rgba(245,158,11,0.65), 0 0 36px rgba(245,158,11,0.32), 0 0 96px rgba(245,158,11,0.20)",
        background:
          "linear-gradient(180deg, rgba(255,236,179,0.10), rgba(255,220,120,0.03))",
        transformOrigin: "center",
        scale,
        rotateY,
        z,
        opacity,
      }}
    >
      {box.contentType === "image" ? (
        <Image
          src={box.content}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
      ) : (
        <video
          src={box.content}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
      )}
    </motion.div>
  );
}

export default function BoxGrid() {
  const numBoxes = 30;

  const boxes: Box[] = useMemo(
    () =>
      Array.from({ length: numBoxes }, (_, i) => ({
        content: `/images/home/${1}.jpeg`,
        contentType: "image",
      })),
    [numBoxes]
  );

  // This is a simplification. For a truly responsive number of columns,
  // you might need to use a resize observer to get the current column count.
  // We'll use the largest column count for the animation logic.
  const numColumns = 4;

  return (
    <div
      className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 md:p-8"
      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
    >
      {boxes.map((box, i) => (
        <BoxItem box={box} i={i} key={i} numColumns={numColumns} />
      ))}
    </div>
  );
}
