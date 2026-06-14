import { Users, Terminal } from "lucide-react";

export default function Sponsor() {
  return (
    <section className="px-8 md:px-16 lg:px-24 xl:px-40 py-24 bg-surface-container-lowest" id="sponsorship">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
        <div className="md:col-span-8 glass-card neon-border-pink p-12 flex flex-col justify-center">
          <h2 className="font-headline text-5xl font-extrabold mb-6">SPONSOR <br/><span className="text-tertiary neon-glow-yellow">DEVFEST 2026</span></h2>
          <p className="text-on-surface-variant text-lg max-w-xl mb-8 leading-relaxed">
            Position your brand at the center of Central Africa's most influential developer ecosystem. Support innovation, talent, and the future of tech in Cameroon.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary text-on-primary font-headline font-bold py-4 px-8 tracking-tight hover:scale-105 transition-transform cursor-pointer">DOWNLOAD BROCHURE</button>
            <a href="mailto:gdgdouala@gmail.com" className="border border-secondary text-secondary font-headline font-bold py-4 px-8 tracking-tight hover:bg-secondary/10 transition-colors cursor-pointer inline-block text-center">GET IN TOUCH</a>
          </div>
        </div>
        <div className="md:col-span-4 grid grid-rows-2 gap-6">
          <div className="glass-card neon-border-pink p-8 flex flex-col items-center justify-center text-center">
            <Users className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-headline text-3xl font-bold">2,500+</h3>
            <p className="font-label text-xs text-on-surface-variant tracking-widest">ATTENDEES</p>
          </div>
          <div className="glass-card neon-border-pink p-8 flex flex-col items-center justify-center text-center">
            <Terminal className="w-12 h-12 text-secondary mb-4" />
            <h3 className="font-headline text-3xl font-bold">50+</h3>
            <p className="font-label text-xs text-on-surface-variant tracking-widest">SESSIONS</p>
          </div>
        </div>
      </div>
    </section>
  );
}
