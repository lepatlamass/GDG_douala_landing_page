import { Network, GraduationCap, Rocket } from "lucide-react";

export default function About() {
  return (
    <section className="px-8 md:px-16 lg:px-24 xl:px-40 py-24 bg-background-custom" id="about">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-7xl mx-auto items-center">
        <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-center">
          <span className="font-label text-xs tracking-[0.4em] text-primary font-bold uppercase mb-4 neon-glow-pink">OUR MISSION</span>
          <h2 className="font-headline text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tighter">
            Empowering Douala's <br/>
            <span className="text-secondary neon-glow-cyan">Digital Frontier</span>
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
            Google Developer Groups (GDG) are community groups for college and university students interested in Google developer technologies. GDG Douala serves as a technical hub where local engineers, designers, and students converge to master the tools shaping the future. By providing access to expert workshops, networking, and technical resources, we bridge the gap between local talent and global innovation.
          </p>
        </div>
        <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-4">
          <div className="glass-card neon-border-pink p-6 flex items-center gap-6">
             <Network className="w-10 h-10 text-primary shrink-0" />
             <div className="flex flex-col">
                <h3 className="font-headline text-3xl font-extrabold text-on-surface leading-none mb-1">5,000+</h3>
                <p className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">DEVELOPERS CONNECTED</p>
             </div>
          </div>
          <div className="glass-card neon-border-pink p-6 flex items-center gap-6">
             <GraduationCap className="w-10 h-10 text-secondary shrink-0" />
             <div className="flex flex-col">
                <h3 className="font-headline text-3xl font-extrabold text-on-surface leading-none mb-1">150+</h3>
                <p className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">TECHNICAL WORKSHOPS</p>
             </div>
          </div>
          <div className="glass-card neon-border-pink p-6 flex items-center gap-6">
             <Rocket className="w-10 h-10 text-tertiary shrink-0" />
             <div className="flex flex-col">
                <h3 className="font-headline text-3xl font-extrabold text-on-surface leading-none mb-1">10+</h3>
                <p className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">PRODUCT LAUNCHES</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
