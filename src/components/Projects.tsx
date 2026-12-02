import { projects } from "@/constants";
import Image from "next/image";
import Link from "next/link";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <div
      className={`group rounded-[12px] bg-surface-container-low border border-surface-stroke overflow-hidden transition-colors duration-150 relative ${
        project.link
          ? "hover:border-on-surface-variant/40 hover:bg-surface-container"
          : ""
      }`}
    >
      {project.link && (
        <Link
          className="absolute inset-0 z-20 rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          href={`/projects/${project.slug}`}
          aria-label={project.linkLabel}
          rel="noopener noreferrer"
        />
      )}
      <div className="aspect-video overflow-hidden border-b border-surface-stroke relative">
        <Image
          src={project.image}
          alt={`Illustrative preview of ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="font-headline-md text-2xl text-text-primary">
            {project.title}
          </h3>
          {project.link ? (
            <svg
              className="shrink-0 mt-1.5 text-text-muted transition-colors duration-150 group-hover:text-text-primary"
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
          ) : (
            <span className="shrink-0 mt-1.5 font-label-caps text-label-caps text-text-muted">
              Private project
            </span>
          )}
        </div>
        <p className="font-body-md text-on-surface-variant mb-4">
          {project.description}
        </p>
        <p className="font-body-md text-sm text-text-primary mb-6">
          <span className="text-text-muted">Outcome: </span>
          {project.outcome.title}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-1 rounded-lg border border-surface-stroke text-on-surface-variant font-label-caps text-label-caps"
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
  const left = projects.filter((_, i) => i % 2 === 0);
  const right = projects.filter((_, i) => i % 2 !== 0);

  return (
    <section
      className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32"
      id="projects"
    >
      <h1 className="font-headline-lg text-headline-lg text-text-primary mb-12">
        Projects
      </h1>
      <p className="font-body-md text-body-md text-on-surface-variant mb-12">
        A selection of my work, showcasing my skills and experience in web
        development. Some of these projects are private and cannot be shared
        publicly.
      </p>
      <div className="flex flex-col gap-6 md:hidden">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      <div className="hidden md:flex gap-6 items-start">
        <div className="flex-1 flex flex-col gap-6">
          {left.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-6">
          {right.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
