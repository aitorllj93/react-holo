import React, { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { useActiveCard } from './contexts/ActiveCardContext.jsx';
import { useOrientation } from './contexts/OrientationContext.jsx';
import { clamp, round, adjust } from '../lib/math.js';
import './HoloCard.css';

/**
 * HoloCard - A holographic card component with 3D effects
 *
 * @param {string} id - Unique identifier for the card
 * @param {string} name - Name of the card (for accessibility)
 * @param {string} image - URL or path to the front image
 * @param {string} backImage - URL or path to the back image
 * @param {string} effect - The holographic effect type (e.g., 'holo', 'cosmos', 'rainbow', etc.)
 * @param {string} foilMask - Optional foil mask image URL
 * @param {boolean} showcase - Whether to auto-animate on load
 * @param {object} customStyles - Additional inline styles
 * @param {string} className - Additional CSS classes
 */
export default function HoloCard({
  id = "",
  name = "",
  image = "",
  backImage = "",
  effect = "holo",
  foilMask = "",
  showcase = false,
  customStyles = {},
  className = ""
}) {
  const { activeCard, setActiveCard } = useActiveCard();
  const { orientation, resetBaseOrientation } = useOrientation();

  const thisCardRef = useRef(null);
  const repositionTimerRef = useRef(null);
  const showcaseIntervalRef = useRef(null);
  const showcaseTimerStartRef = useRef(null);
  const showcaseTimerEndRef = useRef(null);

  const [active, setActive] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [firstPop, setFirstPop] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(document.visibilityState === "visible");
  const [showcaseRunning, setShowcaseRunning] = useState(showcase);
  const [foilStyles, setFoilStyles] = useState("");

  const randomSeed = useMemo(() => ({
    x: Math.random(),
    y: Math.random()
  }), []);

  const cosmosPosition = useMemo(() => ({
    x: Math.floor(randomSeed.x * 734),
    y: Math.floor(randomSeed.y * 1280)
  }), [randomSeed]);

  const [frontImg, setFrontImg] = useState("");
  const defaultBackImg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 921'%3E%3Crect fill='%23ddd' width='660' height='921'/%3E%3C/svg%3E";

  // Spring configuration
  const springInteractSettings = { stiffness: 100, damping: 10, mass: 1 };
  const springPopoverSettings = { stiffness: 50, damping: 18, mass: 1 };

  // Motion values
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareO = useMotionValue(0);
  const backgroundX = useMotionValue(50);
  const backgroundY = useMotionValue(50);
  const rotateDeltaX = useMotionValue(0);
  const rotateDeltaY = useMotionValue(0);
  const translateX = useMotionValue(0);
  const translateY = useMotionValue(0);
  const scale = useMotionValue(1);

  // Springs
  const springRotateX = useSpring(rotateX, springInteractSettings);
  const springRotateY = useSpring(rotateY, springInteractSettings);
  const springGlareX = useSpring(glareX, springInteractSettings);
  const springGlareY = useSpring(glareY, springInteractSettings);
  const springGlareO = useSpring(glareO, springInteractSettings);
  const springBackgroundX = useSpring(backgroundX, springInteractSettings);
  const springBackgroundY = useSpring(backgroundY, springInteractSettings);
  const springRotateDeltaX = useSpring(rotateDeltaX, springPopoverSettings);
  const springRotateDeltaY = useSpring(rotateDeltaY, springPopoverSettings);
  const springTranslateX = useSpring(translateX, springPopoverSettings);
  const springTranslateY = useSpring(translateY, springPopoverSettings);
  const springScale = useSpring(scale, springPopoverSettings);

  // Build dynamic styles
  const [dynamicStyles, setDynamicStyles] = useState({});

  useEffect(() => {
    const unsubscribers = [
      springRotateX.on('change', updateStyles),
      springRotateY.on('change', updateStyles),
      springGlareX.on('change', updateStyles),
      springGlareY.on('change', updateStyles),
      springGlareO.on('change', updateStyles),
      springBackgroundX.on('change', updateStyles),
      springBackgroundY.on('change', updateStyles),
      springRotateDeltaX.on('change', updateStyles),
      springRotateDeltaY.on('change', updateStyles),
      springTranslateX.on('change', updateStyles),
      springTranslateY.on('change', updateStyles),
      springScale.on('change', updateStyles)
    ];

    return () => unsubscribers.forEach(unsub => unsub());
  }, []);

  const updateStyles = useCallback(() => {
    const gx = springGlareX.get();
    const gy = springGlareY.get();
    const pointerFromCenter = clamp(
      Math.sqrt((gy - 50) * (gy - 50) + (gx - 50) * (gx - 50)) / 50,
      0,
      1
    );

    setDynamicStyles({
      '--pointer-x': `${gx}%`,
      '--pointer-y': `${gy}%`,
      '--pointer-from-center': pointerFromCenter,
      '--pointer-from-top': gy / 100,
      '--pointer-from-left': gx / 100,
      '--card-opacity': springGlareO.get(),
      '--rotate-x': `${springRotateX.get() + springRotateDeltaX.get()}deg`,
      '--rotate-y': `${springRotateY.get() + springRotateDeltaY.get()}deg`,
      '--background-x': `${springBackgroundX.get()}%`,
      '--background-y': `${springBackgroundY.get()}%`,
      '--card-scale': springScale.get(),
      '--translate-x': `${springTranslateX.get()}px`,
      '--translate-y': `${springTranslateY.get()}px`
    });
  }, [springRotateX, springRotateY, springGlareX, springGlareY, springGlareO,
      springBackgroundX, springBackgroundY, springRotateDeltaX, springRotateDeltaY,
      springTranslateX, springTranslateY, springScale]);

  const staticStyles = useMemo(() => ({
    '--seedx': randomSeed.x,
    '--seedy': randomSeed.y,
    '--cosmosbg': `${cosmosPosition.x}px ${cosmosPosition.y}px`
  }), [randomSeed, cosmosPosition]);

  const endShowcase = useCallback(() => {
    if (showcaseRunning) {
      clearTimeout(showcaseTimerEndRef.current);
      clearTimeout(showcaseTimerStartRef.current);
      clearInterval(showcaseIntervalRef.current);
      setShowcaseRunning(false);
    }
  }, [showcaseRunning]);

  const updateSprings = useCallback((background, rotate, glare) => {
    const interactConfig = { stiffness: 100, damping: 10, mass: 1 };

    springBackgroundX.set(background.x, interactConfig);
    springBackgroundY.set(background.y, interactConfig);
    springRotateX.set(rotate.x, interactConfig);
    springRotateY.set(rotate.y, interactConfig);
    springGlareX.set(glare.x, interactConfig);
    springGlareY.set(glare.y, interactConfig);
    springGlareO.set(glare.o, interactConfig);
  }, [springBackgroundX, springBackgroundY, springRotateX, springRotateY, springGlareX, springGlareY, springGlareO]);

  const interact = useCallback((e) => {
    endShowcase();

    if (!isVisible) {
      setInteracting(false);
      return;
    }

    if (activeCard && activeCard !== thisCardRef.current) {
      setInteracting(false);
      return;
    }

    setInteracting(true);

    if (e.type === "touchmove") {
      e.clientX = e.touches[0].clientX;
      e.clientY = e.touches[0].clientY;
    }

    const $el = e.target;
    const rect = $el.getBoundingClientRect();
    const absolute = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    const percent = {
      x: clamp(round((100 / rect.width) * absolute.x)),
      y: clamp(round((100 / rect.height) * absolute.y)),
    };
    const center = {
      x: percent.x - 50,
      y: percent.y - 50,
    };

    updateSprings(
      {
        x: adjust(percent.x, 0, 100, 37, 63),
        y: adjust(percent.y, 0, 100, 33, 67),
      },
      {
        x: round(-(center.x / 3.5)),
        y: round(center.y / 2),
      },
      {
        x: round(percent.x),
        y: round(percent.y),
        o: 1,
      }
    );
  }, [endShowcase, isVisible, activeCard, updateSprings]);

  const interactEnd = useCallback((e, delay = 500) => {
    setTimeout(() => {
      setInteracting(false);

      const snapConfig = { stiffness: 15, damping: 2.4, mass: 1 };

      springRotateX.set(0, snapConfig);
      springRotateY.set(0, snapConfig);
      springGlareX.set(50, snapConfig);
      springGlareY.set(50, snapConfig);
      springGlareO.set(0, snapConfig);
      springBackgroundX.set(50, snapConfig);
      springBackgroundY.set(50, snapConfig);
    }, delay);
  }, [springRotateX, springRotateY, springGlareX, springGlareY, springGlareO, springBackgroundX, springBackgroundY]);

  const activate = useCallback((e) => {
    if (activeCard && activeCard === thisCardRef.current) {
      setActiveCard(undefined);
    } else {
      setActiveCard(thisCardRef.current);
      resetBaseOrientation();
    }
  }, [activeCard, setActiveCard, resetBaseOrientation]);

  const deactivate = useCallback((e) => {
    interactEnd();
    setActiveCard(undefined);
  }, [interactEnd, setActiveCard]);

  const setCenter = useCallback(() => {
    const rect = thisCardRef.current.getBoundingClientRect();
    const view = document.documentElement;

    const delta = {
      x: round(view.clientWidth / 2 - rect.x - rect.width / 2),
      y: round(view.clientHeight / 2 - rect.y - rect.height / 2),
    };

    const popoverConfig = { stiffness: 50, damping: 18, mass: 1 };

    springTranslateX.set(delta.x, popoverConfig);
    springTranslateY.set(delta.y, popoverConfig);
  }, [springTranslateX, springTranslateY]);

  const reposition = useCallback((e) => {
    clearTimeout(repositionTimerRef.current);
    repositionTimerRef.current = setTimeout(() => {
      if (activeCard && activeCard === thisCardRef.current) {
        setCenter();
      }
    }, 300);
  }, [activeCard, setCenter]);

  const popover = useCallback(() => {
    const rect = thisCardRef.current.getBoundingClientRect();
    let delay = 100;
    let scaleW = (window.innerWidth / rect.width) * 0.9;
    let scaleH = (window.innerHeight / rect.height) * 0.9;
    let scaleF = 1.75;

    const popoverConfig = { stiffness: 50, damping: 18, mass: 1 };

    setCenter();

    if (firstPop) {
      delay = 1000;
      springRotateDeltaX.set(360, popoverConfig);
      springRotateDeltaY.set(0, popoverConfig);
    }

    setFirstPop(false);
    springScale.set(Math.min(scaleW, scaleH, scaleF), popoverConfig);
    interactEnd(null, delay);
  }, [setCenter, firstPop, springRotateDeltaX, springRotateDeltaY, springScale, interactEnd]);

  const retreat = useCallback(() => {
    const popoverConfig = { stiffness: 50, damping: 18, mass: 1 };

    springScale.set(1, popoverConfig);
    springTranslateX.set(0, popoverConfig);
    springTranslateY.set(0, popoverConfig);
    springRotateDeltaX.set(0, popoverConfig);
    springRotateDeltaY.set(0, popoverConfig);
    interactEnd(null, 100);
  }, [springScale, springTranslateX, springTranslateY, springRotateDeltaX, springRotateDeltaY, interactEnd]);

  const reset = useCallback(() => {
    interactEnd(null, 0);

    const immediateConfig = { stiffness: 300, damping: 30, mass: 1 };

    springScale.set(1, immediateConfig);
    springTranslateX.set(0, immediateConfig);
    springTranslateY.set(0, immediateConfig);
    springRotateDeltaX.set(0, immediateConfig);
    springRotateDeltaY.set(0, immediateConfig);
    springRotateX.set(0, immediateConfig);
    springRotateY.set(0, immediateConfig);
  }, [interactEnd, springScale, springTranslateX, springTranslateY, springRotateDeltaX, springRotateDeltaY, springRotateX, springRotateY]);

  const orientate = useCallback((e) => {
    const x = e.relative.gamma;
    const y = e.relative.beta;
    const limit = { x: 16, y: 18 };

    const degrees = {
      x: clamp(x, -limit.x, limit.x),
      y: clamp(y, -limit.y, limit.y)
    };

    updateSprings(
      {
        x: adjust(degrees.x, -limit.x, limit.x, 37, 63),
        y: adjust(degrees.y, -limit.y, limit.y, 33, 67),
      },
      {
        x: round(degrees.x * -1),
        y: round(degrees.y),
      },
      {
        x: adjust(degrees.x, -limit.x, limit.x, 0, 100),
        y: adjust(degrees.y, -limit.y, limit.y, 0, 100),
        o: 1,
      }
    );
  }, [updateSprings]);

  const imageLoader = useCallback((e) => {
    setLoading(false);
    if (foilMask) {
      setFoilStyles(`--mask: url(${foilMask});`);
    }
  }, [foilMask]);

  // Effect: active card state
  useEffect(() => {
    if (activeCard && activeCard === thisCardRef.current) {
      popover();
      setActive(true);
    } else {
      retreat();
      setActive(false);
    }
  }, [activeCard, popover, retreat]);

  // Effect: orientation for active card
  useEffect(() => {
    if (activeCard && activeCard === thisCardRef.current) {
      setInteracting(true);
      orientate(orientation);
    }
  }, [activeCard, orientation, orientate]);

  // Effect: visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(document.visibilityState === "visible");
      endShowcase();
      reset();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [endShowcase, reset]);

  // Effect: mount - load image and showcase
  useEffect(() => {
    setFrontImg(image);

    if (showcase && isVisible) {
      let r = 0;

      showcaseTimerStartRef.current = setTimeout(() => {
        setInteracting(true);
        setActive(true);

        if (isVisible) {
          const showcaseConfig = { stiffness: 30, damping: 20, mass: 1 };

          showcaseIntervalRef.current = setInterval(() => {
            r += 0.05;
            springRotateX.set(Math.sin(r) * 25, showcaseConfig);
            springRotateY.set(Math.cos(r) * 25, showcaseConfig);
            springGlareX.set(55 + Math.sin(r) * 55, showcaseConfig);
            springGlareY.set(55 + Math.cos(r) * 55, showcaseConfig);
            springGlareO.set(0.8, showcaseConfig);
            springBackgroundX.set(20 + Math.sin(r) * 20, showcaseConfig);
            springBackgroundY.set(20 + Math.cos(r) * 20, showcaseConfig);
          }, 20);

          showcaseTimerEndRef.current = setTimeout(() => {
            clearInterval(showcaseIntervalRef.current);
            interactEnd(null, 0);
          }, 4000);
        } else {
          setInteracting(false);
          setActive(false);
        }
      }, 2000);
    }

    return () => {
      clearTimeout(showcaseTimerStartRef.current);
      clearTimeout(showcaseTimerEndRef.current);
      clearInterval(showcaseIntervalRef.current);
    };
  }, [springRotateX, springRotateY, springGlareX, springGlareY, springGlareO, springBackgroundX, springBackgroundY, showcase, isVisible, interactEnd, image]);

  const allStyles = { ...staticStyles, ...dynamicStyles, ...customStyles };
  const cardClasses = `react-holo ${effect} interactive ${active ? 'active' : ''} ${interacting ? 'interacting' : ''} ${loading ? 'loading' : ''} ${foilMask ? 'masked' : ''} ${className}`.trim();

  return (
    <>
      <style>{foilStyles}</style>
      <div
        className={cardClasses}
        data-effect={effect}
        style={allStyles}
        ref={thisCardRef}
        onScroll={reposition}
      >
        <div className="react-holo__translater">
          <button
            className="react-holo__rotator"
            onClick={activate}
            onPointerMove={interact}
            onMouseOut={interactEnd}
            onBlur={deactivate}
            aria-label={`Expand holographic card: ${name}`}
            tabIndex="0"
          >
            <img
              className="react-holo__back"
              src={backImage || defaultBackImg}
              alt="Card back"
              loading="lazy"
              width="660"
              height="921"
            />
            <div className="react-holo__front">
              <img
                src={frontImg}
                alt={name || "Holographic card"}
                onLoad={imageLoader}
                loading="lazy"
                width="660"
                height="921"
              />
              <div className="react-holo__shine"></div>
              <div className="react-holo__glare"></div>
            </div>
          </button>
        </div>
      </div>
    </>
  );
}

