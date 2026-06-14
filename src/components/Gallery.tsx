export default function Gallery() {
  return (
    <section className="px-8 md:px-16 lg:px-24 xl:px-40 py-24" id="gallery">
      <h2 className="font-headline text-5xl lg:text-6xl font-extrabold italic mb-12 uppercase tracking-tighter">
        <span>ARCHIVE // </span>
        <span className="text-primary neon-glow-pink">EVENT LOG</span>
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Col - DevFest 2025 */}
        <div className="w-full lg:w-1/2 h-[500px] lg:h-[800px]">
          <a href="https://photos.app.goo.gl/ffXgoZpjxG7yRWbQA" target="_blank" rel="noopener noreferrer" className="relative group block w-full h-full overflow-hidden neon-border-pink">
            <img 
              className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" 
              src="/2025.jpg" 
              alt="DevFest 2025" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-custom via-background-custom/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 flex flex-col justify-end w-full">
              <span className="font-label text-xs font-bold text-secondary tracking-widest uppercase mb-2">ALBUM_04 // LATEST</span>
              <h3 className="font-headline text-6xl md:text-8xl font-extrabold text-white neon-glow-cyan leading-none mb-4 tracking-tighter">
                DEVFEST<br/>2025
              </h3>
              <p className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">THE NEXT EVOLUTION OF TECH IN CAMEROON</p>
            </div>
          </a>
        </div>
        
        {/* Right Col */}
        <div className="w-full lg:w-1/2 h-[800px] flex flex-col gap-6">
          {/* Top Right - DevFest 2024 */}
          <a href="https://photos.app.goo.gl/Zfrt69B35WWMjMBY9" target="_blank" rel="noopener noreferrer" className="relative group block w-full flex-1 overflow-hidden neon-border-pink">
            <img 
              className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" 
              src="/2024.jpg" 
              alt="DevFest 2024" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-custom via-background-custom/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 flex flex-col justify-end w-full">
              <span className="font-label text-xs font-bold text-secondary tracking-widest uppercase mb-2">ALBUM_03</span>
              <h3 className="font-headline text-5xl md:text-7xl font-extrabold text-white neon-glow-cyan leading-none mb-4 tracking-tighter">
                DEVFEST 2024
              </h3>
              <p className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">PEAK INNOVATION IN THE HEART OF DOUALA</p>
            </div>
          </a>
          
          {/* Bottom Right Split */}
          <div className="flex w-full flex-1 gap-6">
            {/* Bottom Right Left - DevFest 2023 */}
            <a href="https://photos.app.goo.gl/gfu895bS4YuddhVc7" target="_blank" rel="noopener noreferrer" className="relative group block w-full flex-1 overflow-hidden neon-border-pink">
              <img 
                className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" 
                src="/2023.jpg" 
                alt="DevFest 2023" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-custom via-background-custom/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 flex flex-col justify-end w-full">
                <span className="font-label text-[10px] font-bold text-secondary tracking-widest uppercase mb-1">ALBUM_02</span>
                <h3 className="font-headline text-3xl md:text-4xl font-extrabold text-white neon-glow-cyan leading-none tracking-tighter">
                  DEVFEST<br/>2023
                </h3>
              </div>
            </a>
            
            {/* Bottom Right Right - DevFest 2022 */}
            <a href="https://photos.app.goo.gl/9LE2qSpjSLNig8gT7" target="_blank" rel="noopener noreferrer" className="relative group block w-full flex-1 overflow-hidden neon-border-pink">
              <img 
                className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" 
                src="/2022.jpg" 
                alt="DevFest 2022" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-custom via-background-custom/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 flex flex-col justify-end w-full">
                <span className="font-label text-[10px] font-bold text-secondary tracking-widest uppercase mb-1">ALBUM_01</span>
                <h3 className="font-headline text-3xl md:text-4xl font-extrabold text-white neon-glow-cyan leading-none tracking-tighter">
                  DEVFEST<br/>2022
                </h3>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
