import { GithubProjectCard } from "@/components/GithubProjectCard";
import { ScrollingTicker } from "@/components/ScrollingTicker";

export function Projects() {
  const exampleProjects = [
    {
      name: "JT_siteV3",
      description: "My personal portfolio website built with React, Vite, Tailwind CSS, and shadcn/ui. Features a modern dark/light mode toggle and responsive design.",
      url: "https://github.com/Drabblesaur/JT_siteV3",
      language: "TypeScript",
      stars: 3,
      forks: 1,
    },
    {
      name: "Awesome-Project",
      description: "An awesome open source project that does amazing things. This description is long enough to demonstrate the line clamp feature in the card component.",
      url: "https://github.com/example/awesome",
      language: "Python",
      stars: 128,
      forks: 42,
    },
  ];

  return (
    <main className="w-full min-h-screen pt-40 bg-[#E5E5E5] dark:bg-neutral-800">
      <div className="w-full mb-12">
        <ScrollingTicker 
          backgroundColor="bg-[#5cb85c]" 
          itemClassName="text-white font-bold text-6xl md:text-8xl tracking-tighter uppercase font-cinzel"
          speed={10}
          gap="gap-0"
          items={["PROJECTS"]}
        />
      </div>

      <div className="max-w-5xl mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exampleProjects.map((project, index) => (
            <GithubProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </main>
  );
}
