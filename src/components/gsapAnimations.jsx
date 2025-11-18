// src/components/LeafGSAP.jsx
import { useEffect } from "react";
import { gsap } from "gsap";

export default function gsapAnimations() {
  useEffect(() => {
    // select all leaf elements
    const leaves = gsap.utils.toArray(".leaf-flow");

    // store idle tweens for pause/resume on hover
    const idleTweens = [];

    // create gentle floating for each leaf with some random variance
    leaves.forEach((el, i) => {
      const t = gsap.to(el, {
        y: "+=8",                       // float distance
        rotation: () => (Math.random() * 6 - 3), // subtle random rotation
        duration: 3 + Math.random() * 2, // 3-5s
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        repeatRefresh: true,
        delay: Math.random() * 1.4,
      });
      idleTweens.push(t);

      // Hover handlers: pause idle, play a short "lift/tilt" tween
      const onEnter = () => {
        // pause idle so hover tween can take control
        t.pause();

        // stronger lift on hover
        gsap.to(el, {
          y: "-=18",
          rotation: 8,
          duration: 0.6,
          ease: "power1.out",
          overwrite: true,
        });
      };

      const onLeave = () => {
        // smoothly return to resting position then resume idle tween
        gsap.to(el, {
          y: "+=6",
          rotation: () => (Math.random() * 6 - 3),
          duration: 0.6,
          ease: "power1.out",
          overwrite: true,
          onComplete: () => {
            // resume idle animation
            t.resume();
          },
        });
      };

      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);

      // store refs on element so cleanup can remove listeners
      el._gsapListeners = { onEnter, onLeave };
    });

    // Respect prefers-reduced-motion: pause animations if user requested
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduceHandler = () => {
      if (mediaQuery.matches) {
        idleTweens.forEach((tw) => tw.pause());
      } else {
        idleTweens.forEach((tw) => tw.resume());
      }
    };
    mediaQuery.addEventListener?.("change", reduceHandler);
    reduceHandler();

    // cleanup on unmount
    return () => {
      leaves.forEach((el, i) => {
        const listeners = el._gsapListeners;
        if (listeners) {
          el.removeEventListener("mouseenter", listeners.onEnter);
          el.removeEventListener("mouseleave", listeners.onLeave);
          delete el._gsapListeners;
        }
      });
      idleTweens.forEach((tw) => tw.kill());
      mediaQuery.removeEventListener?.("change", reduceHandler);
    };
  }, []);

  return null; // this component only initializes GSAP side-effects
}
