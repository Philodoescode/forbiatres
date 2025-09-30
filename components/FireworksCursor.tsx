"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

const FireworksCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;

    let pointerX = 0;
    let pointerY = 0;
    const numberOfParticules = 30;
    // CHANGED: color palette to shades of pink and magenta
    const colors = ["#FF69B4", "#FF1493", "#C71585", "#DB7093", "#FFC0CB"];

    const setCanvasSize = () => {
      canvasEl.width = window.innerWidth * 2;
      canvasEl.height = window.innerHeight * 2;
      canvasEl.style.width = window.innerWidth + "px";
      canvasEl.style.height = window.innerHeight + "px";
      canvasEl.getContext("2d")?.scale(2, 2);
    };

    const updateCoords = (e: MouseEvent | TouchEvent) => {
      pointerX = "clientX" in e ? e.clientX : e.touches[0].clientX;
      pointerY = "clientY" in e ? e.clientY : e.touches[0].clientY;
    };

    const setParticuleDirection = (p: { x: number; y: number }) => {
      const angle = (anime.random(0, 360) * Math.PI) / 180;
      const value = anime.random(50, 180);
      const radius = [-1, 1][anime.random(0, 1)] * value;
      return {
        x: p.x + radius * Math.cos(angle),
        y: p.y + radius * Math.sin(angle),
      };
    };

    const createParticule = (x: number, y: number) => {
      const p: any = {};
      p.x = x;
      p.y = y;
      p.color = colors[anime.random(0, colors.length - 1)];
      p.radius = anime.random(16, 32);
      p.endPos = setParticuleDirection(p);
      p.draw = function () {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI, true);
        ctx.fillStyle = p.color;
        ctx.fill();
      };
      return p;
    };

    const createCircle = (x: number, y: number) => {
      const p: any = {};
      p.x = x;
      p.y = y;
      p.color = "#FFF";
      p.radius = 0.1;
      p.alpha = 0.5;
      p.lineWidth = 6;
      p.draw = function () {
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI, true);
        ctx.lineWidth = p.lineWidth;
        ctx.strokeStyle = p.color;
        ctx.stroke();
        ctx.globalAlpha = 1;
      };
      return p;
    };

    const renderParticule = (anim: anime.AnimeInstance) => {
      for (let i = 0; i < anim.animatables.length; i++) {
        (anim.animatables[i].target as any).draw();
      }
    };

    const animateParticules = (x: number, y: number) => {
      const circle = createCircle(x, y);
      const particules = [];
      for (let i = 0; i < numberOfParticules; i++) {
        particules.push(createParticule(x, y));
      }
      anime
        .timeline()
        .add({
          targets: particules,
          x: (p: any) => p.endPos.x,
          y: (p: any) => p.endPos.y,
          radius: 0.1,
          duration: anime.random(1200, 1800),
          easing: "easeOutExpo",
          update: renderParticule,
        })
        .add({
          targets: circle,
          radius: anime.random(80, 160),
          lineWidth: 0,
          alpha: {
            value: 0,
            easing: "linear",
            duration: anime.random(600, 800),
          },
          duration: anime.random(1200, 1800),
          easing: "easeOutExpo",
          update: renderParticule,
          offset: 0,
        });
    };

    const mainLoop = anime({
      duration: Infinity,
      update: () => {
        ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
      },
    });

    const handleUserClick = (e: MouseEvent | TouchEvent) => {
      mainLoop.play();
      updateCoords(e);
      animateParticules(pointerX, pointerY);
    };

    const tap = "ontouchstart" in window || navigator.maxTouchPoints ? "touchstart" : "mousedown";
    document.addEventListener(tap, handleUserClick);
    window.addEventListener("resize", setCanvasSize, false);
    setCanvasSize();

    return () => {
      document.removeEventListener(tap, handleUserClick);
      window.removeEventListener("resize", setCanvasSize, false);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-cursor" />;
};

export default FireworksCursor;