import React, { useEffect, useRef } from "react";
import download0 from "../cloud/download.svg";
import download1 from "../cloud/download1.svg";
import download2 from "../cloud/download2.svg";
import download3 from "../cloud/download3.svg";
import download4 from "../cloud/download4.svg";
import download5 from "../cloud/download5.svg";
import download6 from "../cloud/download6.svg";
import download7 from "../cloud/download7.svg";
import download8 from "../cloud/download8.svg";
import download9 from "../cloud/download9.svg";
import download10 from "../cloud/download10.svg";
import download11 from "../cloud/download11.svg";
import download12 from "../cloud/download12.svg";
import download13 from "../cloud/download13.svg";
import download14 from "../cloud/download14.svg";
import download15 from "../cloud/download15.svg";
import download16 from "../cloud/download16.svg";
import download17 from "../cloud/download17.svg";
import download18 from "../cloud/download18.svg";
import download19 from "../cloud/download19.svg";
import download20 from "../cloud/download20.svg";
import download21 from "../cloud/download21.svg";
import download22 from "../cloud/download22.svg";
import download23 from "../cloud/download23.svg";
import download24 from "../cloud/download24.svg";
import download25 from "../cloud/download25.svg";
import download26 from "../cloud/download26.svg";
import download27 from "../cloud/download27.svg";
import download28 from "../cloud/download28.svg";
import download29 from "../cloud/download29.svg";
import download30 from "../cloud/download30.svg";
import download31 from "../cloud/download31.svg";
import download32 from "../cloud/download32.svg";
import download33 from "../cloud/download33.svg";
import download34 from "../cloud/download34.svg";
import download35 from "../cloud/download35.svg";

const icons = [
  download0, download1, download2, download3, download4,
  download5, download6, download7, download8, download9,
  download10, download11, download12, download13, download14,
  download15, download16, download17, download18, download19,
  download20, download21, download22, download23, download24,
  download25, download26, download27, download28, download29,
  download30, download31, download32, download33, download34, download35
];

const CanvasLogoCloud = ({ width = 500, height = 500, onLogoClick }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 180;
    let angleX = 0;
    let angleY = 0;
    let speed = 0.002;

    const images = [];
    let loadedCount = 0;
    let hoveredIndex = null;

    // For touch rotation
    let isDragging = false;
    let lastTouchX = 0;
    let lastTouchY = 0;

    icons.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => loadedCount++;
      images.push({ img, x: 0, y: 0, z: 0 });
    });

    const N = images.length;
    images.forEach((p, i) => {
      const phi = Math.acos(-1 + (2 * i) / N);
      const theta = Math.sqrt(N * Math.PI) * phi;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      p.x = x;
      p.y = y;
      p.z = z;
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      images.forEach((p, i) => {
        let y1 = cosX * p.y - sinX * p.z;
        let z1 = sinX * p.y + cosX * p.z;
        let x1 = cosY * p.x + sinY * z1;
        let z2 = -sinY * p.x + cosY * z1;

        const perspective = 300;
        const scale = perspective / (perspective + z2);
        const x2d = centerX + x1 * scale;
        const y2d = centerY + y1 * scale;

        let size = 40 * scale;
        if (hoveredIndex === i) size *= 1.3;

        p.screenX = x2d;
        p.screenY = y2d;
        p.screenSize = size;

        ctx.drawImage(p.img, x2d - size / 2, y2d - size / 2, size, size);
      });

      angleX += speed;
      angleY += speed * 0.7;
      requestAnimationFrame(render);
    };

    const checkLoaded = setInterval(() => {
      if (loadedCount === images.length) {
        clearInterval(checkLoaded);
        render();
      }
    }, 50);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      hoveredIndex = null;
      for (let i = 0; i < images.length; i++) {
        const p = images[i];
        if (
          mx >= p.screenX - p.screenSize / 2 &&
          mx <= p.screenX + p.screenSize / 2 &&
          my >= p.screenY - p.screenSize / 2 &&
          my <= p.screenY + p.screenSize / 2
        ) {
          hoveredIndex = i;
          break;
        }
      }
      canvas.style.cursor = hoveredIndex !== null ? "pointer" : "default";
    };

    const handleClick = () => {
      if (hoveredIndex !== null && onLogoClick) {
        onLogoClick(hoveredIndex);
      }
    };

    // Touch handlers
    const handleTouchStart = (e) => {
      isDragging = true;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      const touchX = e.touches[0].clientX;
      const touchY = e.touches[0].clientY;

      const deltaX = touchX - lastTouchX;
      const deltaY = touchY - lastTouchY;

      angleY += deltaX * 0.005; // rotate horizontally
      angleX -= deltaY * 0.005; // rotate vertically

      lastTouchX = touchX;
      lastTouchY = touchY;
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", handleClick);
    canvas.addEventListener("touchstart", handleTouchStart);
    canvas.addEventListener("touchmove", handleTouchMove);
    canvas.addEventListener("touchend", handleTouchEnd);

    return () => {
      clearInterval(checkLoaded);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", handleClick);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [width, height, onLogoClick]);

  return <canvas ref={canvasRef} width={width} height={height} className="mx-auto block" />;
};

export default CanvasLogoCloud;








