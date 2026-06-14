export default function Footer() {
  return (
    <footer className="w-full py-8 px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col md:flex-row justify-between items-center gap-4 bg-black border-t border-outline-variant">
      <div className="font-label text-[10px] tracking-tight text-on-surface-variant">
        © 2025 GDG DOUALA. ARCHITECTURAL INTEGRITY SECURED.
      </div>
      <div className="flex gap-8 flex-wrap justify-center">
        <a className="font-label text-[10px] tracking-tight text-on-surface-variant hover:text-secondary hover:underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">PRIVACY POLICY</a>
        <a className="font-label text-[10px] tracking-tight text-on-surface-variant hover:text-secondary hover:underline" href="https://gdg.community.dev/user-document-page/" target="_blank" rel="noopener noreferrer">CODE OF CONDUCT</a>
        <a className="font-label text-[10px] tracking-tight text-on-surface-variant hover:text-secondary hover:underline" href="mailto:gdgdouala@gmail.com">CONTACT</a>
        <a className="font-label text-[10px] tracking-tight text-on-surface-variant hover:text-secondary hover:underline" href="#gallery">ARCHIVE</a>
      </div>
      <div className="text-secondary font-label text-[10px] tracking-tight">
        // STATUS: OPERATIONAL
      </div>
    </footer>
  );
}
