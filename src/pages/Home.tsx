import { Logo } from "@/components/Logo";
import { GridSpinner } from "@/components/GridSpinner";
import Spline from '@splinetool/react-spline';
import { GithubProjectCard } from "@/components/GithubProjectCard";
import { ScrollingTicker } from "@/components/ScrollingTicker";

export function Home() {
  return (
    <main className="w-full flex flex-col min-h-screen font-mono">
      {/* Top Section */}
      <section className="w-full bg-[#E5E5E5] dark:bg-neutral-800 flex flex-col relative min-h-svh justify-end overflow-hidden">
        {/* Spline 3D Scene Background */}
        <div className="absolute inset-0 z-0 h-full w-full">
          <Spline
            scene="https://prod.spline.design/zzP3slV4VptghZdc/scene.splinecode"
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        <div className="max-w-5xl ml-10 mb-10 w-full flex flex-col relative z-10 pointer-events-none">
          <h1
            className="text-6xl md:text-9xl font-cinzel text-white bg-[#ACE1AF] px-6 py-2 tracking-tighter mb-8 pointer-events-auto drop-shadow-sm inline-block"
            style={{ fontWeight: 475 }}
          >
            JOHNNY TO
          </h1>

          <div className="flex flex-col sm:flex-row items-start gap-4 pointer-events-auto">
            <div className="shrink-0 mt-2">
              <GridSpinner size={48} />
            </div>

            <p className="text-sm leading-relaxed font-mono font-medium text-black">
              Hi there!<br />
              I'm a Software Engineer currently doing my masters @ SJSU.<br />
              Nice to meet u!
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="w-full bg-white dark:bg-neutral-950 py-24 flex-grow px-8 md:px-16">
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 font-heading text-white">
            Current Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GithubProjectCard
              name="JT_siteV3"
              description="My personal portfolio website built with React, Vite, Tailwind CSS, and shadcn/ui. Features a modern dark/light mode toggle and responsive design."
              url="https://github.com/Drabblesaur/JT_siteV3"
              language="TypeScript"
              stars={3}
              forks={1}
            />
            <GithubProjectCard
              name="LessGo"
              description="A carpooling application architecture consisting of microservices designed to make shared commuting safer and more efficient."
              url="https://github.com/Drabblesaur/LessGo"
              language="Python"
              stars={12}
              forks={4}
            />
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="w-full bg-[#ACE1AF] py-16 md:py-24 px-8 md:px-16">
        <div className="max-w-5xl mx-auto w-full flex justify-start">
          <Logo />
        </div>
      </section>
    </main>
  );
}
