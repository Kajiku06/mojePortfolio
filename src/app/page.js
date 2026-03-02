'use client';

import Card from "./components/ui/Card";
import MotionFadeIn from "./components/animations/MotionFadeIn";
import projects from "@/data/projects.json";
import skills from "@/data/skills.json";
import timeline from "@/data/timeline.json";

export default function Home() {
  return (
    <main className="bg-black text-white">
      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center"
      >
        <MotionFadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Cześć, jestem<br />
              <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                Kazimierz Kiper
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Specjalista ds. Rozwoju Aplikacji Webowych i Mobilnych z pasją do tworzenia innowacyjnych rozwiązań cyfrowych]
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              [OPISZ KRÓTKO CO ROBISZ, JAKIE SĄ TWOJE GŁÓWNE ZAINTERESOWANIA I CELE]
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-3 bg-purple-500 hover:bg-purple-600 rounded-lg font-semibold transition-colors"
              >
                Zobacz Projekty
              </button>
              <button
                onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-3 border border-purple-400 text-purple-400 hover:bg-purple-400/10 rounded-lg font-semibold transition-colors"
              >
                Kontakt
              </button>
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-white/5">
        <MotionFadeIn>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">O Mnie</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Jestem programistą webowym z pasją do tworzenia nowoczesnych i funkcjonalnych aplikacji internetowych. Mam doświadczenie w projektowaniu i implementacji rozwiązań technologicznych, które spełniają potrzeby klientów i zapewniają doskonałe doświadczenie użytkownika.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Zajmuję się zarówno frontendem, jak i backendem, co pozwala mi tworzyć kompleksowe aplikacje webowe. Moja praca obejmuje projektowanie interfejsów użytkownika, implementację logiki biznesowej oraz integrację z bazami danych i zewnętrznymi API. Obejmuje również optymalizację wydajności, bezpieczeństwo i skalowalność aplikacji.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Chcę osiągnąć sukces w branży technologicznej, rozwijając innowacyjne rozwiązania i współpracując z inspirującymi ludźmi. Moim celem jest ciągłe doskonalenie swoich umiejętności i tworzenie wartościowych produktów, które mają pozytywny wpływ na użytkowników.
                </p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <h3 className="text-purple-400 font-semibold mb-2">Specjalizacja</h3>
                  <p className="text-gray-300">Web Development</p>
                </div>
                <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                  <h3 className="text-cyan-400 font-semibold mb-2">Doświadczenie</h3>
                  <p className="text-gray-300">3+ lata doświadczenia w tworzeniu aplikacji webowych</p>
                </div>
                <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <h3 className="text-purple-400 font-semibold mb-2">Lokalizacja</h3>
                  <p className="text-gray-300">Warszawa, Gdańsk, Lublin, Polska</p>
                </div>
              </div>
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Interests Section */}
      <section id="interests" className="py-12 px-6">
        <MotionFadeIn>
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Zainteresowania</h2>
            <p className="text-gray-400 mb-6">Muzyka, siłownia, mechanika, nowe technologie</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="p-4 bg-purple-500/6 rounded-lg flex flex-col items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-2v13" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span className="font-medium text-gray-200">Muzyka</span>
              </div>
              <div className="p-4 bg-purple-500/6 rounded-lg flex flex-col items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h12M6 6h12M6 18h12" />
                </svg>
                <span className="font-medium text-gray-200">Siłownia</span>
              </div>
              <div className="p-4 bg-purple-500/6 rounded-lg flex flex-col items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.4 15a7 7 0 10-14.8 0A7 7 0 0012 22a7 7 0 007.4-7z" />
                </svg>
                <span className="font-medium text-gray-200">Mechanika</span>
              </div>
              <div className="p-4 bg-purple-500/6 rounded-lg flex flex-col items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-medium text-gray-200">Nowe technologie</span>
              </div>
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <MotionFadeIn>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Projekty</h2>
            <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
              Sprawdź kilka moich najlepszych prac:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <MotionFadeIn key={project.id} delay={project.id * 100}>
                  <Card
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    link={project.link}
                  />
                </MotionFadeIn>
              ))}
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-white/5">
        <MotionFadeIn>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Umiejętności</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {skills.map((skillGroup, index) => (
                <MotionFadeIn key={index} delay={index * 100}>
                  <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold mb-4 text-purple-400">{skillGroup.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-sm bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30 hover:border-purple-400 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </MotionFadeIn>
              ))}
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6">
        <MotionFadeIn>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Doświadczenie</h2>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <MotionFadeIn key={index} delay={index * 100}>
                  <div className="flex gap-6 pb-8 border-b border-white/10 last:border-b-0">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-purple-400 rounded-full"></div>
                      <div className="w-0.5 h-16 bg-gradient-to-b from-purple-400 to-transparent"></div>
                    </div>
                    <div>
                      <p className="text-purple-400 font-semibold">{item.year}</p>
                      <h3 className="text-xl font-bold mt-1">{item.title}</h3>
                      <p className="text-gray-400 mt-2">{item.description}</p>
                    </div>
                  </div>
                </MotionFadeIn>
              ))}
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white/5">
        <MotionFadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
            <p className="text-lg text-gray-300 mb-12">
              Jestem zawsze otwarty na nowe możliwości i współpracę. Skontaktuj się ze mną!
            </p>
            <div className="flex gap-6 justify-center flex-wrap">
              <a
                href="mailto:kiperkazik@gmail.com"
                className="px-8 py-3 bg-purple-500 hover:bg-purple-600 rounded-lg font-semibold transition-colors"
              >
                📧 Email
              </a>
              <a
                href="https://github.com/kiperkazik"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-purple-400 text-purple-400 hover:bg-purple-400/10 rounded-lg font-semibold transition-colors"
              >
                🐙 GitHub
              </a>
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10 text-center text-gray-500">
        <p>© 2026 Kazimierz Kiper.   Wszystkie prawa zastrzeżone.</p>
      </footer>
    </main>
  );
}
