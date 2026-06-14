export default function Hero() {
  return (
    <section className="relative h-[870px] w-full overflow-hidden flex items-center px-8 md:px-16 lg:px-24 xl:px-40" id="home">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover opacity-40 grayscale" 
          src="/hero-img.jpg" 
          alt="Devfest Douala Conference Crowd" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-custom via-transparent to-background-custom/50"></div>
      </div>
      <div className="relative z-10 max-w-5xl">
        <p className="font-label text-secondary tracking-[0.4em] mb-4 text-sm neon-glow-cyan uppercase">Connect • Learn • Grow</p>
        <h1 className="font-headline text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter mb-6">
          Building the <span className="text-primary neon-glow-pink">Digital future</span><br/>
          of Cameroon from Douala
        </h1>
        <p className="text-on-surface-variant text-lg md:text-xl max-w-3xl mb-10 leading-relaxed">
          Google Developer Group Douala is a structural hub for engineers, architects, designers and technical visionaries building the next generation of Cameroon technology.
        </p>
        <div className="flex flex-wrap gap-6 items-stretch">
          <a href="https://gdg.community.dev/gdg-douala/" target="_blank" rel="noopener noreferrer" className="bg-primary text-on-primary font-headline font-bold px-10 tracking-tight hover:scale-105 transition-transform cursor-pointer uppercase flex items-center justify-center">
            Explore Events
          </a>
          <div className="neon-border-pink glass-card p-6 flex flex-col gap-1">
            <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">Next Major Event</span>
            <span className="font-headline text-2xl font-bold">NOVEMBER 2026</span>
          </div>
          <div className="neon-border-pink glass-card p-6 flex flex-col gap-1">
            <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">Location</span>
            <span className="font-headline text-2xl font-bold">DOUALA, CMR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
