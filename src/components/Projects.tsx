"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";
import { projects } from "@/constants";

const MESHES = [
  ["#0b0b0d", "#17171c", "#26262e", "#0b0b0d"],
  ["#0b0b0d", "#1a1717", "#2c2626", "#0b0b0d"],
  ["#0b0b0d", "#141a17", "#232d28", "#0b0b0d"],
  ["#0b0b0d", "#1a1814", "#2d2a22", "#0b0b0d"],
  ["#0b0b0d", "#18161c", "#292530", "#0b0b0d"],
  ["#0b0b0d", "#151a1c", "#242d31", "#0b0b0d"],
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="group relative overflow-hidden rounded-[12px] border border-surface-stroke bg-surface-container-low transition-colors duration-150 hover:border-on-surface-variant/40 hover:bg-surface-container">
      <Link
        className="absolute inset-0 z-20 rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        href={`/projects/${project.slug}`}
        aria-label={`Open ${project.title} project details`}
      />
      {project.image && (
        <div className="relative aspect-video overflow-hidden border-b border-surface-stroke">
          <Image
            src={project.image}
            alt={`Preview of ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="font-headline-md text-2xl text-text-primary">
            {project.title}
          </h3>
          <svg
            className="mt-1.5 shrink-0 text-text-muted transition-colors duration-150 group-hover:text-text-primary"
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </div>
        <p className="mb-6 font-body-md text-on-surface-variant">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-surface-stroke px-2 py-1 font-body-md text-label-caps text-on-surface-variant"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const count = projects.length;
  const index = ((Math.round(progress) % count) + count) % count;
  const activeProject = projects[index] ?? projects[0];
  const total = String(count).padStart(2, "0");

  const cards = useMemo<WarpCard[]>(
    () =>
      projects.map((project, i) => ({
        title: project.title,
        subtitle: project.subtitle,
        tags: project.tags.slice(0, 3),
        image: project.image,
        mesh: MESHES[i % MESHES.length],
      })),
    [],
  );

  const titleFontSize =
    activeProject.title.length > 15
      ? "clamp(3rem, 7.5vw, 7rem)"
      : "clamp(4rem, 11vw, 9.5rem)";

  function handleProgressChange(next: number) {
    setProgress(next);
  }

  function handleSelect(target: number) {
    if (target === index) {
      router.push(`/projects/${projects[target].slug}`);
      return;
    }

    let step = (target - index) % count;
    if (step > count / 2) step -= count;
    if (step < -count / 2) step += count;
    setProgress(Math.round(progress) + step);
  }

  return (
    <section id="projects" className="w-full md:mt-40">
      <div className="mx-auto max-w-container-max px-margin-mobile py-24 md:hidden">
        <h2 className="mb-4 font-headline-md text-headline-md text-text-primary">
          Projects
        </h2>
        <p className="mb-12 font-body-md text-body-md text-on-surface-variant">
          A selection of my work across web, mobile and robotics.
        </p>
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <div className="hidden md:block">
        <div className="flex h-svh flex-col overflow-hidden pb-8 pt-20">
          <header className="mx-auto flex w-full max-w-container-max shrink-0 items-center justify-between gap-8 px-margin-desktop">
            <div className="flex items-center gap-8">
              <h2 className="font-headline-md text-headline-md text-text-primary">
                Projects
              </h2>
              {/* <Link
                href="/projects"
                className="font-body-md text-label-caps text-on-surface-variant transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                View all projects →
              </Link> */}
            </div>
            <span
              className="min-w-16 text-right font-body-md text-label-caps tabular-nums text-text-muted"
              aria-label={`Project ${index + 1} of ${count}`}
            >
              {String(index + 1).padStart(2, "0")} / {total}
            </span>
          </header>

          <div className="relative min-h-0 flex-1">
            <AnimatePresence initial={false}>
              <motion.h3
                key={activeProject.slug}
                className="pointer-events-none absolute inset-x-0 top-[6%] z-0 w-full whitespace-nowrap text-center font-headline-lg leading-[0.9] text-text-primary"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.9, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                style={{ fontSize: titleFontSize }}
                transition={{
                  duration: reducedMotion ? 0 : 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
              >
                {activeProject.title}
              </motion.h3>
            </AnimatePresence>

            <div className="absolute inset-0 z-10">
              <WarpCarousel
                cards={cards}
                progress={progress}
                onProgressChange={handleProgressChange}
                onSelect={handleSelect}
                ariaLabel="Featured projects"
              />
            </div>
          </div>

          <div className="mx-auto grid w-full max-w-container-max shrink-0 grid-cols-[minmax(0,1fr)_auto] items-end gap-8 px-margin-desktop pt-4">
            <motion.div
              key={activeProject.slug}
              className="max-w-3xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
                ease: "easeOut",
              }}
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="font-body-md text-label-caps text-text-muted">
                {activeProject.subtitle}
              </p>
              <p className="mt-2 max-w-2xl font-body-md text-lg leading-snug text-on-surface-variant lg:text-2xl">
                {activeProject.description}
              </p>
              <Link
                href={`/projects/${activeProject.slug}`}
                className="voxel-cta mt-4 gap-2 font-headline-md text-sm font-semibold uppercase tracking-wide motion-safe:transition-[transform,filter] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
              >
                Project details
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </Link>
            </motion.div>

            <div className="flex max-w-sm flex-wrap justify-end gap-2">
              {activeProject.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-surface-stroke px-2 py-1 font-body-md text-label-caps text-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
