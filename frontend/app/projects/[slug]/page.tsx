import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectDetails } from "@/lib/projectDetails";
import { projectImage } from "@/lib/projectImage";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export type Project = {
  id: number;
  title: string;
  slug: string;
  description: string;
  image_url: string | null;
  github: string | null;
  demo: string | null;
  technologies: string[];
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const response = await fetch(
  `${process.env.INTERNAL_API_URL}/api/projects/${slug}`,
  {
    cache: "no-store",
  }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch project");
  }

  const project: Project = await response.json();

  
  if (!project) {
    notFound();
  }

  const details = getProjectDetails(project.slug);

  return (
  <main className="min-h-screen px-6 py-20 md:px-8 md:py-24">
    <div className="max-w-6xl mx-auto">

      {/* Back button */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
      >
        ← Back to projects
      </Link>

      {/* Project header */}
      <div className="mt-12 max-w-4xl">
        <p className="text-sm text-gray-500 mb-4">
          Project
        </p>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          {project.title}
        </h1>

        <p className="text-gray-400 text-lg md:text-xl leading-8 max-w-3xl">
          {project.description}
        </p>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mt-8">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="
              border border-white/10
              bg-white/[0.03]
              rounded-full
              px-4 py-2
              text-sm text-gray-300
            "
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Project image */}
      <div
        className="
          group
          mt-12
          overflow-hidden
          rounded-2xl
          border border-white/10
          bg-white/[0.02]
        "
      >
        <div className="aspect-[2/1]">
          {project.image_url ? (
            <img
              src={projectImage(project.image_url)}
              alt={`${project.title} project preview`}
              className="
                w-full
                h-full
                object-cover
                object-left-top
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-gray-600 text-sm">
                Project Preview
              </span>
            </div>
          )}
        </div>
      </div>
      

      {/* Project information */}
      <div className="grid md:grid-cols-[1fr_auto] gap-10 mt-12">

        {/* Description */}
        <div>
          <p className="text-sm text-gray-500 mb-3">
            About this project
          </p>

          <h2 className="text-2xl font-semibold mb-4">
            Overview
          </h2>

          <div className="space-y-4 text-gray-400 leading-8 max-w-3xl">
            {(details?.overview ?? [project.description]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {details && (
            <>
              <h2 className="text-2xl font-semibold mt-12 mb-4">
                Main features
              </h2>

              <ul className="list-disc pl-5 space-y-2 text-gray-400 leading-7 marker:text-blue-500 max-w-3xl">
                {details.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <h2 className="text-2xl font-semibold mt-12 mb-6">
                How it works
              </h2>

              <div className="space-y-6 max-w-3xl">
                {details.highlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="border-l border-blue-500/50 pl-6"
                  >
                    <h3 className="font-semibold mb-1">
                      {highlight.title}
                    </h3>

                    <p className="text-gray-400 leading-7">
                      {highlight.text}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Links */}
        <div className="flex md:flex-col gap-3 md:min-w-40">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                border border-white/10
                rounded-md
                px-5 py-3
                text-sm
                text-center
                hover:bg-white/10
                transition
              "
            >
              View on GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-blue-600
                text-white
                rounded-md
                px-5 py-3
                text-sm
                font-medium
                text-center
                hover:bg-blue-500
                transition
              "
            >
              Live Demo
            </a>
          )}
        </div>

      </div>

      {/* Screenshots */}
      {details && details.gallery.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">
            Screenshots
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {details.gallery.map((image) => (
              <a
                key={image.src}
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-white/10 hover:border-blue-500/50 transition"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full aspect-[2/1] object-cover object-left-top"
                />
              </a>
            ))}
          </div>
        </section>
      )}

    </div>
  </main>
);
}