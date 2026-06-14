import { useState, useEffect } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = ["home", "about", "sponsorship", "membership", "socials", "gallery"];
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const getLinkClass = (section: string) => {
    const baseClass = "font-body uppercase tracking-widest text-[12px] font-bold transition-colors";
    const activeClass = "text-secondary border-b-2 border-secondary pb-1";
    const inactiveClass = "text-white hover:text-secondary";
    return `${baseClass} ${activeSection === section ? activeClass : inactiveClass}`;
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 lg:px-24 xl:px-40 h-20 bg-black/70 backdrop-blur-[12px] border-b border-white shadow-none">
      <div>
        <a href="#home">
          <img src="/logo.png" alt="GDG Douala Logo" className="h-[108px] w-auto object-contain" />
        </a>
      </div>
      <nav className="hidden md:flex items-center space-x-8">
        <a className={getLinkClass('home')} href="#home">HOME</a>
        <a className={getLinkClass('about')} href="#about">ABOUT</a>
        <a className={getLinkClass('sponsorship')} href="#sponsorship">SPONSORSHIP</a>
        <a className={getLinkClass('membership')} href="#membership">MEMBERSHIP</a>
        <a className={getLinkClass('socials')} href="#socials">SOCIALS</a>
        <a className={getLinkClass('gallery')} href="#gallery">GALLERY</a>
      </nav>
      <div className="flex items-center gap-4">
        <a href="#sponsorship" className="font-label text-[10px] uppercase border border-primary px-4 py-2 text-primary hover:bg-primary/10 transition-all cursor-pointer inline-block text-center flex items-center justify-center">Sponsor DevFest</a>
        <a href="https://gdg.community.dev/gdg-douala/" target="_blank" rel="noopener noreferrer" className="font-label text-[10px] uppercase bg-primary px-4 py-2 text-on-primary font-bold transition-all hover:scale-105 cursor-pointer flex items-center justify-center">Join GDG Douala</a>
      </div>
    </header>
  );
}
