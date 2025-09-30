"use client";

import { useEffect, useRef } from "react";

const Balloons = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Off-screen canvas for double buffering to prevent flickering
    const bufferCanvas = document.createElement("canvas");
    const bufferCtx = bufferCanvas.getContext("2d");
    if (!bufferCtx) return;

    let canvasWidth: number;
    let canvasHeight: number;

    let frames = 0;
    let requestId: number | null = null;
    const rad = Math.PI / 180;
    const kappa = 0.5522847498; // Constant for oval approximation with Bezier curves

    interface IBalloon {
      r: number;
      R: number;
      x: number;
      y: number;
      a: number;
      pm: number;
      speed: number;
      k: number;
      hue: string;
      cx: number;
      cy: number;
    }

    let balloons: IBalloon[] = [];

    const randomIntFromInterval = (mn: number, mx: number) => {
      return Math.floor(Math.random() * (mx - mn + 1) + mn);
    };

    class Balloon {
      r: number;
      R: number;
      x: number;
      y: number;
      a: number;
      pm: number;
      speed: number;
      k: number;
      hue: string;

      constructor() {
        this.r = randomIntFromInterval(20, 70);
        this.R = 1.4 * this.r;
        this.x = randomIntFromInterval(this.r, canvasWidth - this.r);
        this.y = canvasHeight + 2 * this.r;
        this.a = this.r * 4.5;
        this.pm = Math.random() < 0.5 ? -1 : 1;
        this.speed = randomIntFromInterval(1.5, 4);
        this.k = this.speed / 5;
        // CHANGED: hue values to pink (330) and purple (280)
        this.hue = this.pm > 0 ? "330" : "280";
      }
    }

    const createGradient = (x: number, y: number, r: number, hue: string) => {
      const gradient = ctx.createRadialGradient(
        x - 0.5 * r,
        y - 1.7 * r,
        0,
        x - 0.5 * r,
        y - 1.7 * r,
        r
      );
      gradient.addColorStop(0, `hsla(${hue},100%,65%,.95)`);
      gradient.addColorStop(0.4, `hsla(${hue},100%,45%,.85)`);
      gradient.addColorStop(1, `hsla(${hue},100%,25%,.80)`);
      return gradient;
    };

    const drawThread = (b: IBalloon, context: CanvasRenderingContext2D) => {
      context.beginPath();
      let x = 0,
        y = 0;
      for (let i = b.a; i > 0; i -= 1) {
        const t = i * rad;
        x = b.x + b.pm * 50 * Math.cos(b.k * t - frames * rad);
        y = b.y + b.pm * 25 * Math.sin(b.k * t - frames * rad) + 50 * t;
        context.lineTo(x, y);
      }
      context.stroke();
      return { x, y };
    };

    const drawBalloon = (b: IBalloon, context: CanvasRenderingContext2D) => {
      const or = b.r * kappa;
      const p1 = { x: b.cx - b.r, y: b.cy };
      const pc11 = { x: p1.x, y: p1.y + or }, pc12 = { x: p1.x, y: p1.y - or };
      const p2 = { x: b.cx, y: b.cy - b.r };
      const pc21 = { x: b.cx - or, y: p2.y }, pc22 = { x: b.cx + or, y: p2.y };
      const p3 = { x: b.cx + b.r, y: b.cy };
      const pc31 = { x: p3.x, y: p3.y - or }, pc32 = { x: p3.x, y: p3.y + or };
      const p4 = { x: b.cx, y: b.cy + b.R };
      const pc41 = { x: p4.x + or, y: p4.y }, pc42 = { x: p4.x - or, y: p4.y };
      const t1 = { x: p4.x + 0.2 * b.r * Math.cos(70 * rad), y: p4.y + 0.2 * b.r * Math.sin(70 * rad) };
      const t2 = { x: p4.x + 0.2 * b.r * Math.cos(110 * rad), y: p4.y + 0.2 * b.r * Math.sin(110 * rad) };

      context.beginPath();
      context.moveTo(p4.x, p4.y);
      context.bezierCurveTo(pc42.x, pc42.y, pc11.x, pc11.y, p1.x, p1.y);
      context.bezierCurveTo(pc12.x, pc12.y, pc21.x, pc21.y, p2.x, p2.y);
      context.bezierCurveTo(pc22.x, pc22.y, pc31.x, pc31.y, p3.x, p3.y);
      context.bezierCurveTo(pc32.x, pc32.y, pc41.x, pc41.y, p4.x, p4.y);
      context.lineTo(t1.x, t1.y);
      context.lineTo(t2.x, t2.y);
      context.closePath();
      context.fill();
    };

    const updateBalloons = (context: CanvasRenderingContext2D) => {
      frames++;
      if (frames % 37 === 0 && balloons.length < 37) {
        balloons.push(new Balloon() as IBalloon);
      }
      context.clearRect(0, 0, canvasWidth, canvasHeight);

      for (let i = 0; i < balloons.length; i++) {
        const b = balloons[i];
        if (b.y > -b.a) {
          b.y -= b.speed;
        } else {
          b.y = canvasHeight + b.r + b.R;
        }

        const p = drawThread(b, context);
        b.cx = p.x;
        b.cy = p.y - b.R;
        context.fillStyle = createGradient(p.x, p.y, b.r, b.hue);
        drawBalloon(b, context);
      }
    };

    const animate = () => {
      updateBalloons(bufferCtx);
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(bufferCanvas, 0, 0);
      requestId = window.requestAnimationFrame(animate);
    };

    const init = () => {
      if (requestId) {
        window.cancelAnimationFrame(requestId);
      }
      canvasWidth = canvas.width = bufferCanvas.width = window.innerWidth;
      canvasHeight = canvas.height = bufferCanvas.height = window.innerHeight + 100;
      // CHANGED: Thread color to pink
      bufferCtx.strokeStyle = "#ffc0cb";
      bufferCtx.lineWidth = 1;
      animate();
    };

    init();
    window.addEventListener("resize", init);

    return () => {
      if (requestId) {
        window.cancelAnimationFrame(requestId);
      }
      window.removeEventListener("resize", init);
    };
  }, []);

  return <canvas ref={canvasRef} id="c" />;
};

export default Balloons;