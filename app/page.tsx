"use client";

import { useState, useEffect } from "react";
import Balloons from "@/components/Balloons";
import CurvedLoop from "@/components/curved-loop";
import FireworksCursor from "@/components/FireworksCursor";
import BirthdayCake from "@/components/BirthdayCake";
import CircularGallery from "@/components/CircularGallery";

// Array of all .jpg photos from the public folder (excluding main.jpg)
const jpgImages = [
  '20250930_205628-1d05.jpg', '20250930_205628-1ff5.jpg',
  '20250930_205628-41e0.jpg', '20250930_205628-5a1e.jpg',
  '20250930_205628-7055.jpg', '20250930_205628-a518.jpg',
  '20250930_205628-cb85.jpg', '20250930_205628-d2ea.jpg',
  '20250930_205628-e012.jpg', '20250930_205628-e5a0.jpg',
  '20250930_210238-0058.jpg', '20250930_210238-248f.jpg',
  '20250930_210238-2b3f.jpg', '20250930_210238-431f.jpg',
  '20250930_210238-59fe.jpg', '20250930_210238-77a0.jpg',
  '20250930_210238-8ac9.jpg', '20250930_210238-94a9.jpg',
  '20250930_210238-99f7.jpg', '20250930_210238-9a32.jpg',
  '20250930_210238-9e0a.jpg', '20250930_210238-ace9.jpg',
  '20250930_210238-d5d4.jpg', '20250930_210238-e788.jpg',
  '20250930_210238-eb24.jpg', '20250930_210238-fbaf.jpg'
];

// Format the image list for the CircularGallery component
const galleryImages = jpgImages.map((img) => ({
  image: `/${img}`,
  text: ''
}));

export default function Home() {
  const [activeSection, setActiveSection] = useState(0);
  const [cardInteracted, setCardInteracted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [hintText, setHintText] = useState("");

  useEffect(() => {
    // Prevent browser from restoring scroll position on refresh, which caused auto-scrolling
    if ('history' in window) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Detect touch device for appropriate hint text
    const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchDevice);
    setHintText(touchDevice ? "Tap the card to open!" : "Hover to open the card!");

    const handleScroll = () => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      let currentSection = 0;
      if (scrollY >= vh * 0.7 && scrollY < vh * 1.7) {
        currentSection = 1;
      } else if (scrollY >= vh * 1.7) {
        currentSection = 2;
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // This effect updates the hint text based on user actions and scroll position
  useEffect(() => {
    if (!cardInteracted) {
      setHintText(isTouchDevice ? "Tap the card to open!" : "Hover to open the card!");
    } else {
      if (activeSection === 0) {
        setHintText("Scroll down for a surprise!");
      } else if (activeSection === 1) {
        setHintText("Scroll for more memories...");
      } else {
        // Text is kept for a smooth fade-out as section-2 is applied via CSS
        setHintText("Scroll for more memories...");
      }
    }
  }, [cardInteracted, activeSection, isTouchDevice]);

  const handleCardInteraction = () => {
    if (!cardInteracted) {
      setCardInteracted(true);
    }
  };

  return (
    <main className={`section-${activeSection}`}>
      <FireworksCursor />
      <Balloons />

      <div 
        className="card-wrapper"
        onMouseEnter={handleCardInteraction}
        onClick={handleCardInteraction}
      >
        <div className="card">
          <div className="imgBox">
            <div className="bark"></div>
            {/* seashell / beach themed image for Tota */}
            <img
              src="/main.jpg"
              alt="card"
            />
          </div>

          <div className="details">
            <h4 className="color1">Happy Birthday, Tota!</h4>
            <h4 className="color2">(Seashell Seeker Extraordinaire)</h4>

            {/* Replaced original "Dad" message with the user's new birthday message for Tota */}
            <p>
              Sending birthday wishes sailing across the sea to the sweetest shell collector I know.
            </p>
            <p>
              May you find a special shell that sparkles like your smile, get an extra-big slice of cake,
              and laugh with friends all day.
            </p>
            <p>
              Hope your pockets fill with tiny treasures and your day is full of happy surprises.
            </p>
            <p>Can’t wait to hear all about the party!</p>
            <p className="text-right">— Philoo</p>
          </div>
        </div>

        <p className="click-hint">{hintText}</p>
      </div>

      <div className="curved-loop-container">
        <CurvedLoop
          marqueeText="Happy ✦ Birthday ✦ Tota ✦"
          speed={1}
          curveAmount={80}
          className="birthday-text-loop"
          interactive={true}
        />
      </div>

      <BirthdayCake animate={false} />

      <div className="gallery-container">
        <div style={{ height: '100%', position: 'relative' }}>
          <CircularGallery items={galleryImages} bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02} />
        </div>
      </div>

      <div className="scroll-area"></div>

      {/* Scoped styles to prevent overlapping and ensure paragraphs stack vertically */}
      
    </main>
  );
}