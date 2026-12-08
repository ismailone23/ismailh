"use server";
import type { Metadata } from "next";
import { projects } from "@/constants";
import Image from "next/image";
import Navbar from "@/components/Navbar";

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
  // projects without an interface to show still get a card in social previews
  const previewImage = project.image ?? "/og-image.png";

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
          url: previewImage,
          alt: `${project.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description + " " + project.overview,
      images: [previewImage],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32">
          <h1 className="font-headline-md text-headline-md text-text-primary mb-4">
            Project Not Found
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            No details found for project {slug}
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32">
        <div className="flow-root">
          {project.image && (
            <div className="mb-6 min-w-0 xl:float-left xl:mr-8 xl:w-[48%]">
              <Image
                src={project.image}
                alt={`image: ${project.title}`}
                width={1200}
                height={675}
                sizes="(min-width: 1280px) 50vw, 100vw"
                loading="eager"
                className="h-auto w-full"
              />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="mb-6 font-headline-md text-headline-md text-text-primary">
              {project.title}
            </h1>
            <div className="mb-6">
              <h1 className="mb-2 text-2xl">Overview</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {project.overview}
              </p>
            </div>
            <div className="mb-6">
              <h1 className="mb-2 text-2xl">What I built</h1>
              <div className="space-y-2">
                {project.contributions.map(({ title, description }, index) => (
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
            {project.challenges && (
              <div className="mb-6">
                <h2 className="mb-2 text-2xl">Problems and solutions</h2>
                <div className="mt-4 space-y-6">
                  {project.challenges.map(
                    ({ title, description, solution }, index) => (
                      <section key={index} className="space-y-2">
                        <h3 className="font-medium text-body-md text-gray-300">
                          {title}
                        </h3>
                        <p className="font-body-md text-on-surface-variant">
                          <span className="font-medium text-text-primary">
                            Problem:{" "}
                          </span>
                          {description}
                        </p>
                        <p className="font-body-md text-on-surface-variant">
                          <span className="font-medium text-text-primary">
                            Solution:{" "}
                          </span>
                          {solution}
                        </p>
                      </section>
                    ),
                  )}
                </div>
              </div>
            )}

            {project.outcome && (
              <div className="mb-6">
                <h1 className="mb-2 text-2xl">Outcome: {project.outcome.title}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {project.outcome.description}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="bg-surface-container-low text-on-surface-variant font-body-md text-sm px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
