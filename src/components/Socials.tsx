import { Share2, Youtube, Linkedin } from "lucide-react";

export default function Socials() {
  return (
    <section className="px-8 md:px-16 lg:px-24 xl:px-40 py-24 border-t border-outline-variant" id="socials">
      <h2 className="font-headline text-4xl font-extrabold mb-12 text-center">STAY <span className="text-secondary neon-glow-cyan">SYNCED</span></h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        <a className="glass-card neon-border-pink h-40 flex flex-col items-center justify-center gap-2 group transition-all" href="https://twitter.com/gdgdouala" target="_blank" rel="noopener noreferrer">
          <Share2 className="w-10 h-10 text-primary transition-transform group-hover:scale-125" />
          <span className="font-label text-[10px] tracking-widest text-on-surface">X / TWITTER</span>
          <span className="font-label text-xs font-bold text-primary">@gdgdouala</span>
        </a>
        <a className="glass-card neon-border-pink h-40 flex flex-col items-center justify-center gap-2 group transition-all" href="https://youtube.com/@gdgdouala" target="_blank" rel="noopener noreferrer">
          <Youtube className="w-10 h-10 text-secondary transition-transform group-hover:scale-125" />
          <span className="font-label text-[10px] tracking-widest text-on-surface">YOUTUBE</span>
          <span className="font-label text-xs font-bold text-secondary">@gdgdouala</span>
        </a>
        <a className="glass-card neon-border-pink h-40 flex flex-col items-center justify-center gap-2 group transition-all" href="https://tiktok.com/@gdg.douala" target="_blank" rel="noopener noreferrer">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-tertiary transition-transform group-hover:scale-125">
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
          </svg>
          <span className="font-label text-[10px] tracking-widest text-on-surface">TIKTOK</span>
          <span className="font-label text-xs font-bold text-tertiary">@gdg.douala</span>
        </a>
        <a className="glass-card neon-border-pink h-40 flex flex-col items-center justify-center gap-2 group transition-all" href="https://www.linkedin.com/company/gdg-douala/?viewAsMember=true" target="_blank" rel="noopener noreferrer">
          <Linkedin className="w-10 h-10 text-on-surface transition-transform group-hover:scale-125" />
          <span className="font-label text-[10px] tracking-widest text-on-surface">LINKEDIN</span>
          <span className="font-label text-xs font-bold text-on-surface">@gdgdouala</span>
        </a>
      </div>
    </section>
  );
}
