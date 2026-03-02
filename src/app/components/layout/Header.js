'use client';

export default function Header() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          &lt;<span className="text-purple-400">Moje Portfolio</span> /&gt;
        </div>
        <ul className="hidden md:flex gap-8">
          <li>
            <button 
              onClick={() => scrollToSection('hero')}
              className="hover:text-purple-400 transition-colors"
            >
              Home
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('projects')}
              className="hover:text-purple-400 transition-colors"
            >
              Projekty
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('skills')}
              className="hover:text-purple-400 transition-colors"
            >
              Umiejętności
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hover:text-purple-400 transition-colors"
            >
              Kontakt
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
