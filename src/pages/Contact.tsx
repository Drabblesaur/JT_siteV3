import { ScrollingTicker } from "@/components/ScrollingTicker";

export function Contact() {
  return (
    <main className="w-full min-h-screen pt-40 bg-[#E5E5E5] dark:bg-neutral-800">
      <div className="w-full mb-12">
        <ScrollingTicker 
          backgroundColor="bg-[#5cb85c]" 
          itemClassName="text-white font-bold text-6xl md:text-8xl tracking-tighter uppercase font-cinzel"
          speed={10}
          gap="gap-0"
          items={["CONTACT"]}
        />
      </div>

      <div className="max-w-5xl mx-auto px-8 md:px-16">
        <p className="font-mono">Content coming soon...</p>
      </div>
    </main>
  );
}
