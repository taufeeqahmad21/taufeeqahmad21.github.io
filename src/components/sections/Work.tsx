import { additionalProjects, mtrPlayCatalogue, ownProjects, workProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { sections } from "@/data/site";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectInDevelopment } from "@/components/projects/ProjectInDevelopment";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { Play } from "lucide-react";

const showcased = [...workProjects, ...ownProjects];

/** A small labelled divider between the two groups of work. */
function GroupLabel({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <Reveal className="flex flex-col gap-2 border-t border-line pt-8 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 id={id} className="text-heading font-medium text-fg">
        {title}
      </h3>
      <p className="max-w-md text-sm leading-relaxed text-fg-subtle">{note}</p>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-page">
        <SectionHeading id="work-title" copy={sections.work} split />

        <div className="mt-14 flex flex-col gap-8 md:mt-20 lg:gap-10">
          <GroupLabel
            id="work-shipped"
            title="Shipped at My Taxi Ride"
            note="Production apps I build and maintain as Senior Android Developer, live on Google Play."
          />
          {workProjects.map((project) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              index={showcased.indexOf(project)}
              total={showcased.length}
            />
          ))}
          <Reveal className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-lg text-sm leading-relaxed text-fg-muted">
              The same booking app also ships under other taxi brands, next to MTR&apos;s logistics and dispatch apps.
            </p>
            <ButtonLink
              href={mtrPlayCatalogue}
              variant="secondary"
              size="sm"
              icon={<Play className="size-4 fill-current" aria-hidden="true" />}
              trailingIcon={<ButtonArrow direction="up-right" />}
            >
              All MTR apps on Google Play
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-8 md:mt-24 lg:gap-10">
          <GroupLabel
            id="work-own"
            title="My own products"
            note="Products I design, build and release end to end, outside my day job."
          />
          {ownProjects.map((project) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              index={showcased.indexOf(project)}
              total={showcased.length}
            />
          ))}
          {additionalProjects.map((project) => (
            <ProjectInDevelopment key={project.slug} project={project} />
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-relaxed text-fg-muted">
            Company and client code stays private. My public work is on GitHub.
          </p>
          <ButtonLink
            href={profile.socials.github.href}
            variant="secondary"
            size="sm"
            icon={<GitHubIcon className="size-4" />}
            trailingIcon={<ButtonArrow direction="up-right" />}
            pendingLabel="GitHub profile link coming soon"
          >
            Browse GitHub
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
