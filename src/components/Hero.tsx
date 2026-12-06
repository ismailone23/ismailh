"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Cube from "./cube";

export const roles = ["AI", "Frontend", "Backend", "Fullstack"];

const EASE = [0.22, 1, 0.36, 1] as const;
const HOLD_MS = 2200;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [widths, setWidths] = useState<number[]>([]);
  const measureRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((i) => (i + 1) % roles.length),
      HOLD_MS,
    );
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const measure = () =>
      setWidths(measureRefs.current.map((el) => el?.offsetWidth ?? 0));
    measure();
    const ro = new ResizeObserver(measure);
    measureRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  const width = widths[current];

  return (
    <div className="w-full flex items-center justify-center">
      <div className="max-w-container-max w-full px-margin-mobile md:px-margin-desktop">
        <div className="flex w-full items-center justify-between">
          <h1 className="relative text-2xl whitespace-nowrap">
            <span
              aria-hidden
              className="pointer-events-none invisible absolute"
            >
              {roles.map((role, i) => (
                <span
                  key={role}
                  ref={(el) => {
                    measureRefs.current[i] = el;
                  }}
                  className="absolute left-0 top-0 whitespace-nowrap"
                >
                  {role}
                </span>
              ))}
            </span>

            <span aria-hidden>[</span>
            <motion.span
              aria-hidden
              className="inline-grid overflow-hidden align-bottom"
              initial={false}
              animate={{ width: width ?? "auto" }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE }}
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={roles[current]}
                  className="col-start-1 row-start-1 justify-self-start whitespace-nowrap"
                  initial={
                    reduceMotion ? { opacity: 0 } : { y: "110%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  exit={
                    reduceMotion ? { opacity: 0 } : { y: "-110%", opacity: 0 }
                  }
                  transition={{
                    duration: reduceMotion ? 0.2 : 0.5,
                    ease: EASE,
                  }}
                >
                  {roles[current]}
                </motion.span>
              </AnimatePresence>
            </motion.span>
            <span aria-hidden> Engineer]</span>
            <span className="sr-only">{roles[current]} Engineer</span>
          </h1>
        </div>
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2">
          <Cube className="relative mx-auto aspect-square w-full max-w-2xl" />
          <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-6">
            <h2 className="max-w-[24ch] font-headline-md text-xl leading-tight text-text-primary md:text-headline-md">
              We make your website feel as good as your brand
            </h2>
            <a
              className="voxel-cta font-headline-md text-sm font-semibold uppercase tracking-wide motion-safe:transition-[transform,filter] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
              href="#contact"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
        <div className="mx-auto mt-10 md:mt-0 grid w-full grid-cols-1 items-start gap-6 text-left md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-8">
          <h2 className="w-full max-w-3xl text-balance text-2xl font-semibold leading-tight text-text-primary">
            I’m <span>Ismail</span>, a Bangladesh-based software engineer
            exploring tech and sharing my journey.
          </h2>
          <p className="w-full max-w-sm font-body-md text-body-md text-on-surface-variant">
            I build scalable web and embedded apps while exploring emerging
            tech.
          </p>
        </div>
      </div>
    </div>
  );
}
