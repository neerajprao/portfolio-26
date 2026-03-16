"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useTransform, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 240;

export default function ScrollyCanvas({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    // Immediately create array of 240 empty slots
    const initializeImages = async () => {
      const promises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          const fileNumber = (i + 1).toString().padStart(3, "0");
          img.src = `/sequence/ezgif-frame-${fileNumber}.png`;
          img.onload = () => {
            loadedImages[i] = img;
            
            // Draw the first frame as soon as it loads
            if (i === 0 && canvasRef.current) {
              const ctx = canvasRef.current.getContext("2d");
              if (ctx) drawFrame(ctx, canvasRef.current, img);
            }
            resolve();
          };
        });
      });

      // We still map them immediately so scroll events don't break,
      // but they render immediately as they become available
      setImages(loadedImages);
    };

    initializeImages();
  }, []);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length === 0 || !canvasRef.current) return;
    const index = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(latest) - 1));
    const img = images[index];
    const ctx = canvasRef.current.getContext("2d");
    if (ctx && img) drawFrame(ctx, canvasRef.current, img);
  });

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover bg-black"
    />
  );
}

function drawFrame(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) {
  if (canvas.width !== img.width || canvas.height !== img.height) {
    canvas.width = img.width;
    canvas.height = img.height;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);
}
