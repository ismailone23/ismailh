"use client";

import { CSSProperties, memo, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const S = 96;
const AXIS = [-1, 0, 1] as const;

/* ------------------------------------------------------------------ */
/*  Palette (matched to the reference photo)                           */
/* ------------------------------------------------------------------ */
const BODY = "#050506"; // glossy black plastic
const GAP = "#000000"; // deep black seams

const TONE = {
  W: "#f3f3f5", // white
  L: "#b9b9be", // light gray
  M: "#8a8a8f", // mid gray
  D: "#4d4d52", // dark gray
} as const;
type Tone = keyof typeof TONE;

type Cubie = { x: number; y: number; z: number };
type Face = "front" | "back" | "right" | "left" | "top" | "bottom";

const FACES: Face[] = ["front", "back", "right", "left", "top", "bottom"];

const FACE_TRANSFORM: Record<Face, string> = {
  front: `translateZ(${S / 2}px)`,
  back: `rotateY(180deg) translateZ(${S / 2}px)`,
  right: `rotateY(90deg) translateZ(${S / 2}px)`,
  left: `rotateY(-90deg) translateZ(${S / 2}px)`,
  top: `rotateX(90deg) translateZ(${S / 2}px)`,
  bottom: `rotateX(-90deg) translateZ(${S / 2}px)`,
};

/* ------------------------------------------------------------------ */
/*  Sticker layouts copied from the photo.                             */
/*  With rotateY(+45) the visible faces are: left, front (on the       */
/*  right) and top. Each grid is [row][col] as seen on screen.         */
/* ------------------------------------------------------------------ */
// left face: col = z (back -> near corner), row = y (top -> bottom)
const LEFT: Tone[][] = [
  ["W", "W", "M"],
  ["D", "D", "D"],
  ["D", "D", "W"],
];

// front face: col = x (near corner -> right edge), row = y
const FRONT: Tone[][] = [
  ["D", "W", "W"],
  ["L", "M", "D"],
  ["D", "W", "M"],
];

// top face: row = z (back -> near), col = x (left corner -> right)
const TOP: Tone[][] = [
  ["L", "L", "W"],
  ["M", "W", "D"],
  ["W", "M", "L"],
];

const cubies: Cubie[] = AXIS.flatMap((y) =>
  AXIS.flatMap((x) => AXIS.map((z) => ({ x, y, z }))),
);

const topLayer = cubies.filter((c) => c.y === -1);
const lowerLayers = cubies.filter((c) => c.y !== -1);

/* Per-face light: top catches the most light, left the least. */
const FACE_LIGHT: Partial<Record<Face, string>> = {
  top: "linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.10) 100%)",
  front:
    "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.16) 100%)",
  left: "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.20) 100%)",
};

function stickerFor(face: Face, c: Cubie): CSSProperties | null {
  let tone: Tone;

  if (face === "front" && c.z === 1) {
    tone = FRONT[c.y + 1][c.x + 1];
  } else if (face === "left" && c.x === -1) {
    tone = LEFT[c.y + 1][c.z + 1];
  } else if (face === "top" && c.y === -1) {
    tone = TOP[c.z + 1][c.x + 1];
  } else {
    return null;
  }

  return {
    backgroundColor: TONE[tone],
    backgroundImage: FACE_LIGHT[face],
    boxShadow: [
      "inset 0 1px 0 rgba(255,255,255,0.55)", // top-edge highlight
      "inset 0 -4px 8px rgba(0,0,0,0.22)", // bevel
      "0 2px 4px rgba(0,0,0,0.75)", // lifts tile off the body
    ].join(", "),
  };
}

const CubieMesh = memo(function CubieMesh({ c }: { c: Cubie }) {
  return (
    <div
      className="absolute"
      style={{
        width: S,
        height: S,
        left: -S / 2,
        top: -S / 2,
        transformStyle: "preserve-3d",
        transform: `translate3d(${c.x * S}px, ${c.y * S}px, ${c.z * S}px)`,
      }}
    >
      {FACES.map((face) => {
        const fill = stickerFor(face, c);

        return (
          <div
            key={face}
            className="absolute inset-0"
            style={{
              backgroundColor: BODY,
              border: `2px solid ${GAP}`,
              boxShadow: "inset 0 0 16px rgba(0,0,0,0.95)",
              transform: FACE_TRANSFORM[face],
              backfaceVisibility: "hidden",
            }}
          >
            {fill && (
              <div className="absolute inset-[8%] rounded-[14%]" style={fill} />
            )}
          </div>
        );
      })}
    </div>
  );
});

/* Timeline (seconds): cube builds 0.1 -> 1.2, slides right 1.3 -> 2.0, text 1.9 */
const T_MOVE = 1300;
const T_TEXT = 1900;

function useIsLg() {
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLg(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isLg;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const isLg = useIsLg();
  const [moved, setMoved] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    if (reduce) {
      setMoved(true);
      setShowText(true);
      return;
    }
    const a = setTimeout(() => setMoved(true), T_MOVE);
    const b = setTimeout(() => setShowText(true), T_TEXT);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [reduce]);

  const startX = isLg ? "calc(-50% - 2rem)" : 0;

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="relative flex items-center">
        <div className="mx-auto grid w-full max-w-container-max items-center gap-12 px-margin-mobile py-24 md:px-margin-desktop lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 min-w-0"
          >
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-text-primary mb-5 text-balance">
              Ismail Hossain
            </h1>

            <p className="mb-4 max-w-[22ch] font-headline-md text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.2] font-normal tracking-[-0.02em] text-text-primary text-balance">
              Full-stack engineer shipping AI products.
            </p>

            <p className="mb-3 max-w-[52ch] font-body-md text-body-md text-on-surface-variant">
              Two apps on the App Store, a live AI support platform, and a ROS 2
              vision pipeline for a MIST robotics project.
            </p>

            <p className="mb-8 font-body-md text-sm text-text-muted">
              CSE at MIST, Dhaka
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary-container px-5 font-body-md font-medium text-surface-container-low transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                href="#projects"
              >
                See projects
              </a>

              <a
                className="inline-flex h-11 items-center justify-center rounded-xl border border-surface-stroke bg-surface-container-low px-5 font-body-md font-medium text-text-primary transition-colors duration-150 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                href="#contact"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative order-first flex h-80 w-full items-center justify-center sm:h-100 lg:order-last lg:h-140 lg:justify-self-end"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1, x: moved ? 0 : startX }}
            transition={{
              opacity: { duration: 0.3, delay: 0.1 },
              x: moved
                ? { duration: 0.7, ease: [0.65, 0, 0.35, 1] }
                : { duration: 0 },
            }}
          >
            <div className="pointer-events-none absolute bottom-10 left-1/2 h-10 w-72 -translate-x-1/2 rounded-full bg-black/60 blur-2xl lg:bottom-20" />

            <div className="relative z-10 origin-center scale-[0.48] sm:scale-[0.7] lg:scale-[1.05]">
              <div
                className="relative"
                style={{
                  width: S * 3,
                  height: S * 3,
                  perspective: 1800,
                }}
              >
                <motion.div
                  initial={
                    reduce
                      ? false
                      : {
                          rotateX: -10,
                          rotateY: 0,
                          scale: 0.8,
                        }
                  }
                  animate={{
                    rotateX: -35,
                    rotateY: 45,
                    scale: 1,
                  }}
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          rotateX: -40,
                          rotateY: 52,
                          scale: 1.05,
                          y: -8,
                        }
                  }
                  whileTap={
                    reduce
                      ? undefined
                      : {
                          scale: 0.98,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 18,
                    mass: 0.8,
                  }}
                  className="absolute inset-0"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* top layer turns into place on load */}
                  <motion.div
                    initial={reduce ? false : { rotateY: 90 }}
                    animate={{ rotateY: 0 }}
                    transition={{
                      duration: 1.0,
                      delay: reduce ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute left-1/2 top-1/2 h-0 w-0"
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {topLayer.map((c) => (
                      <CubieMesh key={`${c.x}${c.y}${c.z}`} c={c} />
                    ))}
                  </motion.div>

                  <div
                    className="absolute left-1/2 top-1/2 h-0 w-0"
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {lowerLayers.map((c) => (
                      <CubieMesh key={`${c.x}${c.y}${c.z}`} c={c} />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
