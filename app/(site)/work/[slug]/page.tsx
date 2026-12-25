import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/work/CaseStudy";
import CampaignStudy from "@/components/work/CampaignStudy";
import Story from "@/components/story/Story";
import { getProjects, getStory, getStudy } from "@/lib/content";

type Params = Promise<{ slug: string }>;

// Only published projects with a written brief get a page. Everything else is a 404.
async function available() {
  // "Next project" follows the order on the Home page, then everything else.
  const order = (p: { homeOrder?: number }) => p.homeOrder ?? 99;
  return (await getProjects()).filter((p) => p.published && p.hasStudy).sort((a, b) => order(a) - order(b));
}

export async function generateStaticParams() {
  return (await available()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = (await available()).find((p) => p.slug === slug);
  if (!project) return { title: "Case study" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      type: "article",
      siteName: "WHYDesigns",
      title: project.title,
      description: project.summary,
      ...(project.thumbnail
        ? {
            images: [
              {
                url: project.thumbnail.src,
                width: project.thumbnail.width,
                height: project.thumbnail.height,
                alt: project.thumbnailAlt || project.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const list = await available();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = list[index];
  const next = list.length > 1 ? list[(index + 1) % list.length] : undefined;

  const story = await getStory(slug);
  if (story) return <Story project={project} story={story} next={next} />;

  const result = await getStudy(slug);
  if (!result) notFound();

  return result.kind === "campaign" ? (
    <CampaignStudy project={project} study={result.study} next={next} />
  ) : (
    <CaseStudy project={project} study={result.study} next={next} />
  );
}