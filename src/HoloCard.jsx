import React, { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { useActiveCard } from './contexts/ActiveCardContext.jsx';
import { useOrientation } from './contexts/OrientationContext.jsx';
import { clamp, round, adjust } from '../lib/math.js';
import './HoloCard.css';

/**
 * Helper function to convert string URLs to img elements for backward compatibility
 * @param {string|React.ReactNode} content - String URL or React node
 * @param {string} alt - Alt text for image
 * @returns {React.ReactNode} - React node (img element if string, otherwise as-is)
 */
const normalizeContent = (content, alt = '') => {
  if (!content) return null;
  if (typeof content === 'string') {
    return (
      <img
        src={content}
        alt={alt}
        loading="lazy"
        width="660"
        height="921"
      />
    );
  }
  return content;
};

/**
 * HoloCard - A holographic card component with 3D effects
 *
 * @param {string} id - Unique identifier for the card
 * @param {string} name - Name of the card (for accessibility)
 * @param {string|React.ReactNode} image - React node for the front content (can be any HTML element) or image URL string (for backward compatibility)
 * @param {string|React.ReactNode} backImage - React node for the back content (can be any HTML element) or image URL string (for backward compatibility)
 * @param {string} effect - The holographic effect type (e.g., 'holo', 'cosmos', 'rainbow', etc.)
 * @param {string} foil - Optional foil image URL
 * @param {string} mask - Optional mask image URL
 * @param {boolean} showcase - Whether to auto-animate on load
 * @param {object} customStyles - Additional inline styles
 * @param {string} className - Additional CSS classes
 * @param {string|function} onClickAction - Action to perform on click: 'popover' (default), 'flip', 'popover-flip', or a custom function
 */
export default function HoloCard({
  id = "",
  name = "",
  image = null,
  backImage = null,
  effect = "holo",
  foil = "",
  mask = "",
  showcase = false,
  customStyles = {},
  className = "",
  onClickAction = "popover"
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
  const [isFlipped, setIsFlipped] = useState(false);

  const randomSeed = useMemo(() => ({
    x: Math.random(),
    y: Math.random()
  }), []);

  const cosmosPosition = useMemo(() => ({
    x: Math.floor(randomSeed.x * 734),
    y: Math.floor(randomSeed.y * 1280)
  }), [randomSeed]);

  const defaultBackImg = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 921">
      <title>Card back</title>
      <rect fill="#ddd" width="660" height="921" />
    </svg>
  );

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
  const flipRotateY = useMotionValue(0);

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
  const springFlipRotateY = useSpring(flipRotateY, springPopoverSettings);

  // Build dynamic styles
  const [dynamicStyles, setDynamicStyles] = useState({});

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
      '--flip-rotate-y': `${springFlipRotateY.get()}deg`,
      '--background-x': `${springBackgroundX.get()}%`,
      '--background-y': `${springBackgroundY.get()}%`,
      '--card-scale': springScale.get(),
      '--translate-x': `${springTranslateX.get()}px`,
      '--translate-y': `${springTranslateY.get()}px`
    });
  }, [springRotateX, springRotateY, springGlareX, springGlareY, springGlareO,
      springBackgroundX, springBackgroundY, springRotateDeltaX, springRotateDeltaY,
      springTranslateX, springTranslateY, springScale, springFlipRotateY]);

  useEffect(() => {
    // Initial styles update
    updateStyles();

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
      springScale.on('change', updateStyles),
      springFlipRotateY.on('change', updateStyles)
    ];

    return () => unsubscribers.forEach(unsub => unsub());
  }, [updateStyles]);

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

  const flip = useCallback(() => {
    const flipConfig = { stiffness: 50, damping: 18, mass: 1 };
    const newFlipState = !isFlipped;
    setIsFlipped(newFlipState);
    springFlipRotateY.set(newFlipState ? 180 : 0, flipConfig);
  }, [isFlipped, springFlipRotateY]);

  const flipAndPopover = useCallback(() => {
    const flipConfig = { stiffness: 50, damping: 18, mass: 1 };
    const newFlipState = !isFlipped;
    setIsFlipped(newFlipState);
    springFlipRotateY.set(newFlipState ? 180 : 0, flipConfig);

    if (activeCard && activeCard === thisCardRef.current) {
      setActiveCard(undefined);
    } else {
      setActiveCard(thisCardRef.current);
      resetBaseOrientation();
    }
  }, [isFlipped, springFlipRotateY, activeCard, setActiveCard, resetBaseOrientation]);

  const activate = useCallback((e) => {
    // Handle custom function
    if (typeof onClickAction === 'function') {
      onClickAction(e, {
        flip,
        setActiveCard: (card) => {
          if (card) {
            setActiveCard(thisCardRef.current);
            resetBaseOrientation();
          } else {
            setActiveCard(undefined);
          }
        },
        flipAndPopover
      });
      return;
    }

    // Handle string actions
    switch (onClickAction) {
      case 'flip':
        flip();
        break;
      case 'popover-flip':
        flipAndPopover();
        break;
      case 'popover':
      default:
        if (activeCard && activeCard === thisCardRef.current) {
          setActiveCard(undefined);
        } else {
          setActiveCard(thisCardRef.current);
          resetBaseOrientation();
        }
        break;
    }
  }, [onClickAction, activeCard, setActiveCard, resetBaseOrientation, flip, flipAndPopover]);

  const deactivate = useCallback((e) => {
    interactEnd();
    setActiveCard(undefined);
    // Restore flip state when deactivating (clicking outside popover)
    if (isFlipped) {
      const popoverConfig = { stiffness: 50, damping: 18, mass: 1 };
      setIsFlipped(false);
      springFlipRotateY.set(0, popoverConfig);
    }
  }, [interactEnd, setActiveCard, isFlipped, springFlipRotateY]);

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
    // Restore flip state when retreating
    if (isFlipped) {
      setIsFlipped(false);
      springFlipRotateY.set(0, popoverConfig);
    }
    interactEnd(null, 100);
  }, [springScale, springTranslateX, springTranslateY, springRotateDeltaX, springRotateDeltaY, springFlipRotateY, isFlipped, interactEnd]);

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

  // Handle loading state and foil styles
  useEffect(() => {
    setLoading(false);
    if (mask || foil) {
      setFoilStyles(`--mask: url(${mask}); --foil: url(${foil});`);
    }
  }, [mask, foil]);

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

  // Effect: mount - showcase
  useEffect(() => {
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
  }, [springRotateX, springRotateY, springGlareX, springGlareY, springGlareO, springBackgroundX, springBackgroundY, showcase, isVisible, interactEnd]);

  const getAriaLabel = useCallback(() => {
    if (typeof onClickAction === 'function') {
      return `Interact with holographic card: ${name}`;
    }
    switch (onClickAction) {
      case 'flip':
        return `Flip holographic card: ${name}`;
      case 'popover-flip':
        return `Expand and flip holographic card: ${name}`;
      case 'popover':
      default:
        return `Expand holographic card: ${name}`;
    }
  }, [onClickAction, name]);

  const allStyles = { ...staticStyles, ...dynamicStyles, ...customStyles };
  const cardClasses = `react-holo ${effect} interactive ${active ? 'active' : ''} ${interacting ? 'interacting' : ''} ${loading ? 'loading' : ''} ${mask ? 'masked' : ''} ${isFlipped ? 'flipped' : ''} ${className}`.trim();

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
            type="button"
            className="react-holo__rotator"
            onClick={activate}
            onPointerMove={interact}
            onMouseOut={interactEnd}
            onBlur={deactivate}
            aria-label={getAriaLabel()}
            tabIndex="0"
          >
            <div className="react-holo__back">
              {normalizeContent(backImage, 'Card back') || defaultBackImg}
            </div>
            <div className="react-holo__front">
              {normalizeContent(image, name || 'Holographic card')}
              <div className="react-holo__shine"></div>
              <div className="react-holo__glare"></div>
            </div>
          </button>
        </div>
      </div>
    </>
  );
}

