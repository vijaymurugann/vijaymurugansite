import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResizableLayout } from "@/components/resizable-layout";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA, PROJECT_SECTIONS } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "react-markdown";

export const metadata: Metadata = {
  title: `${DATA.name} - Portfolio (v1)`,
  description: DATA.description,
};

const BLUR_FADE_DELAY = 0.07;

export default function V1Page() {
  return (
    <ResizableLayout
      sidebar={
        <>
          <div className="w-full flex justify-end">
            <div
              className="inline-flex items-center border border-border rounded-full p-0.5 bg-background text-xs"
              role="navigation"
              aria-label="Portfolio version switch"
            >
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-foreground text-background cursor-default">
                v1
              </span>
              <Link
                href="/"
                className="px-2.5 py-0.5 rounded-full text-xs font-medium opacity-60 hover:opacity-100 transition-opacity"
              >
                v2
              </Link>
            </div>
          </div>

          <section id="hero">
            <div className="mx-auto w-full max-w-2xl space-y-8">
              <div className="gap-2 flex justify-between">
                <div className="flex-col flex flex-1 space-y-1.5 items-center">
                  <div className="flex flex-row gap-4 sm:gap-6 items-center mb-4 justify-between w-full">
                    <BlurFadeText
                      delay={BLUR_FADE_DELAY}
                      className="text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl"
                      yOffset={8}
                      text={`M ${DATA.name.split(" ")[0]}`}
                    />
                    <BlurFade delay={BLUR_FADE_DELAY}>
                      <Avatar className="size-16 border shrink-0">
                        <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                        <AvatarFallback>{DATA.initials}</AvatarFallback>
                      </Avatar>
                    </BlurFade>
                  </div>

                  <BlurFadeText
                    className="max-w-[600px] md:text-lg w-full"
                    delay={BLUR_FADE_DELAY}
                    text={DATA.description}
                  />
                </div>
              </div>
            </div>
          </section>
          <section id="about">
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <h2 className="text-xl font-bold">About</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="mt-4 max-w-full flex flex-wrap items-start gap-1 font-sans text-[12px] text-muted-foreground">
                {DATA.summary.split(" ").map((word, i) => (
                  <BlurFade key={i} delay={BLUR_FADE_DELAY * 6 + i * 0.01}>
                    {word}
                  </BlurFade>
                ))}
              </div>
            </BlurFade>
          </section>
          <section id="skills">
            <div className="flex min-h-0 flex-col gap-y-3">
              <BlurFade delay={BLUR_FADE_DELAY * 9}>
                <h2 className="text-xl font-bold">Skills</h2>
              </BlurFade>
              <div className="flex flex-wrap gap-1">
                {DATA.skills.map((skill, id) => (
                  <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                    <Badge key={skill}>{skill}</Badge>
                  </BlurFade>
                ))}
              </div>
            </div>
          </section>
          <section id="education">
            <div className="flex min-h-0 flex-col gap-y-3">
              <BlurFade delay={BLUR_FADE_DELAY * 7}>
                <h2 className="text-xl font-bold">Education</h2>
              </BlurFade>
              {DATA.education.map((education, id) => (
                <BlurFade
                  key={education.school}
                  delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
                  <ResumeCard
                    key={education.school}
                    href={education.href}
                    logoUrl={education.logoUrl}
                    altText={education.school}
                    title={education.school}
                    subtitle={education.degree}
                    period={`${education.start} - ${education.end}`}
                  />
                </BlurFade>
              ))}
            </div>
          </section>
          <section id="certificates">
            <div className="flex min-h-0 flex-col gap-y-3">
              <BlurFade delay={BLUR_FADE_DELAY * 11}>
                <h2 className="text-xl font-bold">Certificates</h2>
              </BlurFade>
              {DATA.certificates.map((cert, id) => (
                <BlurFade
                  key={cert.name}
                  delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
                  <ResumeCard
                    href={cert.href}
                    logoUrl={cert.image}
                    altText={cert.issuer}
                    title={cert.name}
                    subtitle={cert.issuer}
                    period={cert.received}
                  />
                </BlurFade>
              ))}
            </div>
          </section>
          <section id="work">
            <div className="flex min-h-0 flex-col gap-y-3">
              <BlurFade delay={BLUR_FADE_DELAY * 5}>
                <h2 className="text-xl font-bold">Work Experience</h2>
              </BlurFade>
              {DATA.work.map((work, id) => (
                <BlurFade
                  key={work.company}
                  delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
                  <ResumeCard
                    key={work.company}
                    logoUrl={work.logoUrl}
                    altText={work.company}
                    title={work.company}
                    subtitle={work.title}
                    href={work.href}
                    badges={work.badges}
                    period={`${work.start} - ${work.end ?? "Present"}`}
                    description={work.description}
                  />
                </BlurFade>
              ))}
            </div>
          </section>
        </>
      }
    >
      <section id="projects">
        <div className="space-y-12 w-full">
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2 text-left">
                <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
                  Latest Works...
                </h2>
                <p className="text-muted-foreground md:text-md/relaxed lg:text-md/relaxed xl:text-md/relaxed">
                  I&apos;ve worked on a variety of projects, from simple
                  websites to complex web applications. Here are a few of my
                  favorites.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="max-w-4xl mx-auto space-y-12">
            {PROJECT_SECTIONS.map(({ category, title }, sectionIdx) => {
              const inCategory = DATA.projects.filter(
                (p) => p.category === category
              );
              if (inCategory.length === 0) return null;
              return (
                <div key={category}>
                  <BlurFade delay={BLUR_FADE_DELAY * 3}>
                    <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl mb-6">
                      {title}
                    </h2>
                  </BlurFade>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mx-auto">
                    {inCategory.map((project, id) => (
                      <BlurFade
                        key={project.title}
                        delay={
                          BLUR_FADE_DELAY * 4 +
                          sectionIdx * 0.15 +
                          id * 0.05
                        }>
                        <ProjectCard
                          href={project.href}
                          title={project.title}
                          description={project.description}
                          dates={project.dates}
                          tags={project.technologies}
                          image={project.image}
                          video={project.video}
                          links={project.links}
                        />
                      </BlurFade>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
        </div>
      </section>
    </ResizableLayout>
  );
}
