import { CheckCircle } from "lucide-react";

export default function Join() {
  return (
    <section className="px-8 md:px-16 lg:px-24 xl:px-40 py-32 relative" id="membership">
      <div className="absolute right-0 top-0 w-1/3 h-full overflow-hidden opacity-20 pointer-events-none">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa06aAgNQGDWaWwKxelQVsyAaYx29qWupylm7UvpTlYnOwVPnBoIbl9kLKLtxYIovDkQqDWhzEXXzbz6c7ZfiRWaH7H69aeced9HoQpH3EuF4NneVnqf4ZJEU6dTTMAHS26jl5cuCoD_YSrl9dThEYlBqAORHvT0qVR8geKtU0WG03YE7zE_l9uh1COYdcieTYwis9-MmnxjfFiICGzNINgBA5J5luEIOePyJp0J75F_MUbKLs0PXIpT029EL8CrLAtJNcLriMqCgC" 
          alt="Tech community meetup" 
        />
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <h2 className="font-headline text-6xl font-extrabold mb-8 leading-tight italic">JOIN THE <span className="text-primary neon-glow-pink">COLLECTIVE.</span></h2>
          <ul className="space-y-6 mb-10">
            <li className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-secondary shrink-0 mt-1" />
              <div>
                <h4 className="font-headline font-bold text-xl">Monthly Workshops</h4>
                <p className="text-on-surface-variant">Hands-on sessions with Cloud, AI, and Mobile experts.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-secondary shrink-0 mt-1" />
              <div>
                <h4 className="font-headline font-bold text-xl">Global Networking</h4>
                <p className="text-on-surface-variant">Connect with GDGs from all around the world.</p>
              </div>
            </li>
          </ul>
          <a href="https://gdg.community.dev/gdg-douala/" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto border border-primary text-primary hover:bg-primary/10 py-5 px-12 font-headline font-bold text-xl transition-all cursor-pointer inline-block text-center mt-4">BECOME A MEMBER</a>
        </div>
        <div className="w-full md:w-1/2">
          <div className="relative p-1 bg-gradient-to-br from-primary via-secondary to-tertiary rounded-xl">
            <div className="bg-background-custom rounded-lg p-10">
              <h3 className="font-label text-sm uppercase tracking-[0.3em] text-on-surface-variant mb-6">Upcoming Community Meetup</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-outline-variant pb-4">
                  <span className="font-headline font-bold text-lg">WTM IWD Celebration</span>
                  <span className="text-secondary font-mono">MAR 14</span>
                </div>
                <div className="flex justify-between items-center border-b border-outline-variant pb-4">
                  <span className="font-headline font-bold text-lg">Google Cloud Roadshow</span>
                  <span className="text-secondary font-mono">APR 22</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-headline font-bold text-lg">Firebase Hackathon</span>
                  <span className="text-secondary font-mono">MAY 05</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
