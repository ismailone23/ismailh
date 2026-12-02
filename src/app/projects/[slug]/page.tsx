"use server";
import type { Metadata } from "next";
import { projects } from "@/constants";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type Props = {
  params: Promise<{ slug: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found",
      description: `No details found for project ${slug}`,
      robots: { index: false, follow: false },
    };
  }
  const projectUrl = `/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.description + " " + project.overview,
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.description + " " + project.overview,
      url: projectUrl,
      images: [
        {
          url: project.image,
          alt: `${project.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description + " " + project.overview,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32">
        <h1 className="font-headline-md text-headline-md text-text-primary mb-4">
          Project Not Found
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          No details found for project {slug}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          size="icon"
          nativeButton={false}
          render={
            <Link href="/">
              <ArrowLeftIcon className="h-4 w-4" />
              <span className="sr-only">Back to projects</span>
            </Link>
          }
        />

        <h1 className="font-headline-md text-headline-md text-text-primary">
          {project.title}
        </h1>
      </div>
      <div className="mb-6">
        <Image
          src={project.image}
          alt={`image: ${project.title}`}
          width={1200}
          height={675}
          className="w-full h-auto"
        />
      </div>
      <div className="mb-6">
        <h1 className="text-2xl">Overview</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {project.overview}
        </p>
      </div>
      <div className="mb-6">
        <h1 className="text-2xl">What I built</h1>
        <div className="flex flex-col gap-2">
          {project.contributions.map(({ title, description }, index) => (
            <h1 key={index} className="font-medium text-body-md text-gray-300">
              {title}:{" "}
              <span className="font-body-md text-on-surface-variant">
                {description}
              </span>
            </h1>
          ))}
        </div>
      </div>
      {project.challenges && (
        <div className="mb-6">
          <h1 className="text-2xl">Challenges</h1>
          <div className="flex flex-col gap-2">
            {project.challenges.map(({ title, description }, index) => (
              <h1
                key={index}
                className="font-medium text-body-md text-gray-300"
              >
                {title}:{" "}
                <span className="font-body-md text-on-surface-variant">
                  {description}
                </span>
              </h1>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <h1 className="text-2xl">Outcome: {project.outcome.title}</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {project.outcome.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, i) => (
          <span
            key={i}
            className="bg-surface-container-low text-on-surface-variant font-body-sm px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
