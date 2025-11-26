// src/components/pages/HomePage.jsx
function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-20">
      {/* HERO */}
      <section className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Juan Felipe Canizales Bermúdez
        </h1>
        <h2 className="text-sm md:text-base text-zinc-400">
          Full-Stack Developer · Prompt Engineer · Conversational AI Designer
        </h2>
        <p className="text-sm md:text-base text-zinc-200 max-w-xl">
          Desarrollo aplicaciones web y diseño experiencias conversacionales con IA.
          Combino código, narrativa y análisis para crear interacción inteligente
          y coherente.
        </p>
        <a
          href="/projects"
          className="inline-block text-sm mt-2 px-4 py-2 rounded-full border border-zinc-600 hover:border-zinc-200"
        >
          Ver proyectos
        </a>
      </section>

      {/* ABOUT */}
      <section className="space-y-3">
        <h3 className="text-xl font-semibold">Sobre mí</h3>
        <p className="text-sm text-zinc-200">
          Desarrollador Full-Stack y Prompt Engineer en formación, centrado en
          crear experiencias digitales útiles, claras y bien pensadas.
        </p>
        <p className="text-sm text-zinc-200">
          Por circunstancias de la vida tuve que pausar mis estudios, pero he
          vuelto con una idea muy simple: dedicarme de verdad a lo que me gusta,
          programar y trabajar con IA aplicada.
        </p>
        <p className="text-sm text-zinc-200">
          He trabajado con HTML5, CSS3, SASS, JavaScript, React y Node.js, y en
          paralelo he desarrollado sistemas de interacción con modelos de
          lenguaje: protocolos como <strong>Kernel Rojo</strong>, mundos
          narrativos como <strong>Ciudad Purgatorio</strong> y marcos de
          personalidad como <strong>Daemon</strong>.
        </p>
      </section>
    </div>
  );
}

export default HomePage;
