export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur-md border-b border-zinc-800 z-50">
      <nav className="max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">
        <span className="text-zinc-200 font-semibold tracking-wide">Neo</span>
        
        <div className="flex gap-6 text-sm">
          <a href="/" className="text-zinc-400 hover:text-white transition">Inicio</a>
          <a href="/projects" className="text-zinc-400 hover:text-white transition">Proyectos</a>
        </div>
      </nav>
    </header>
  );
}