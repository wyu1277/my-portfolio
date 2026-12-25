import HomeHero from "@/components/home/HomeHero";
import Reel from "@/components/home/Reel";
import { getFeatured } from "@/lib/content";
import { getCreativeItems } from "@/lib/creative";
import { getHome } from "@/lib/home";

/** Home: the introduction, five projects, and a row of emails and ads. */
export default async function Home() {
  const [projects, hero, creative] = await Promise.all([getFeatured(), getHome(), getCreativeItems()]);
  const reel = creative.filter((i) => i.onHome);

  return (
    <>
      <HomeHero hero={hero} projects={projects} />
      {reel.length > 0 && <Reel heading={hero.creativeHeading} items={reel} />}
    </>
  );
}
