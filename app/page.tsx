const basePath =
  process.env.NODE_ENV === "production" ? "/cv-lebas-enzo-eco" : "";

export default function Home() {
  return (
    <main className="mx-auto my-6 max-w-4xl overflow-hidden rounded-lg border border-[#ebd7c8] bg-white shadow-sm sm:my-10">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* COLONNE GAUCHE */}
        <aside className="bg-[#fdf2ea] p-6 text-stone-800 sm:p-8">
          <img
            src="./photo.webp"
            alt="Enzo Lebas"
            width={144}
            height={144}
            className="mx-auto mb-6 h-36 w-36 rounded-full border-4 border-white object-cover object-top shadow-sm"
          />

          <section aria-labelledby="skills-title">
            <h2
              id="skills-title"
              className="border-b border-[#e5cbb8] pb-1 text-sm font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Compétences
            </h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>JavaScript / TypeScript</li>
              <li>React / Next.js / Angular</li>
              <li>Node.js</li>
              <li>PHP / Laravel</li>
              <li>HTML / CSS / Tailwind CSS</li>
              <li>MySQL / PostgreSQL / Prisma</li>
              <li>Java / JavaFX</li>
              <li>Python / Flask / PyTorch</li>
              <li>Bash / GDScript</li>
            </ul>
          </section>

          <section aria-labelledby="tools-title" className="mt-6">
            <h2
              id="tools-title"
              className="border-b border-[#e5cbb8] pb-1 text-sm font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Outils et environnements
            </h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>VS Code / Eclipse / JetBrains</li>
              <li>Git / Kanban</li>
              <li>Looping / Godot / Blender</li>
              <li>Docker / Nginx / Apache</li>
            </ul>
          </section>

          <section aria-labelledby="qualities-title" className="mt-6">
            <h2
              id="qualities-title"
              className="border-b border-[#e5cbb8] pb-1 text-sm font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Qualités
            </h2>
            <p className="mt-2 text-sm">
              Patient - Organisé - Rigoureux - Collaboratif
            </p>
          </section>

          <section aria-labelledby="lang-title" className="mt-6">
            <h2
              id="lang-title"
              className="border-b border-[#e5cbb8] pb-1 text-sm font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Langues
            </h2>
            <p className="mt-2 text-sm">Français Anglais Espagnol</p>
          </section>

          <section aria-labelledby="contact-title" className="mt-6">
            <h2 id="contact-title" className="sr-only">
              Coordonnées
            </h2>
            <ul className="space-y-1 text-sm text-stone-700">
              <li>
                <a href="tel:+33668897653" className="underline hover:text-[#6d2e28]">
                  06 68 89 76 53
                </a>
              </li>
              <li>
                <a href="mailto:enzo220662@gmail.com" className="underline hover:text-[#6d2e28]">
                  enzo220662@gmail.com
                </a>
              </li>
              <li>Saint-Omer, Lens</li>
              <li>Permis</li>
            </ul>
          </section>
        </aside>

        {/* COLONNE DROITE */}
        <div className="p-6 sm:p-8 md:col-span-2">
          <header className="border-b-2 border-[#6d2e28] pb-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#6d2e28]">
              LEBAS ENZO, 20 ANS
            </h1>
            <p className="mt-1 text-lg font-bold uppercase text-[#9c4a3e]">
              Développeur Informatique
            </p>
            <p className="mt-2 inline-block rounded bg-[#fdf2ea] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#6d2e28]">
              Recherche de stage à partir du 15 mars 2027
            </p>
          </header>

          <section aria-labelledby="exp-title" className="mt-6">
            <h2
              id="exp-title"
              className="text-base font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Expériences professionnelles
            </h2>

            <div className="mt-4 space-y-4">
              <article>
                <h3 className="font-bold text-[#9c4a3e]">
                  Stage : Refonte d'une plateforme hôtelière internationale (Bedvoy) :{' '}
                  <a
                    href="https://www.bedvoy.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#6d2e28]"
                  >
                    https://www.bedvoy.com/
                  </a>
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  React, Node.js, JavaScript, Tailwind CSS, Git, Kanban, Méthode agile, Prisma, Travail en équipe, Relationnel avec un client, Autonomie
                </p>
              </article>

              <article>
                <h3 className="font-bold text-[#9c4a3e]">
                  Conception d'un modèle « mini-Transformer » (IA) causal de A à Z
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  Python, PyTorch - Attention multi-têtes (MultiHeadSelfAttention), masques causaux, encodage positionnel sinusoïdal, entraînement et validation
                </p>
              </article>

              <article>
                <h3 className="font-bold text-[#9c4a3e]">Code Game Jam</h3>
                <p className="mt-1 text-sm text-stone-700">
                  Godot, GDScript, Git, Pixel Art
                </p>
              </article>

              <article>
                <h3 className="font-bold text-[#9c4a3e]">
                  Développement d'un site événementiel en équipe
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  PHP, Laravel, HTML, CSS
                </p>
              </article>

              <article>
                <h3 className="font-bold text-[#9c4a3e]">
                  Conception d'un synthétiseur musical
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  Java, Git, Visual Studio Code
                </p>
              </article>
            </div>
          </section>

          <section aria-labelledby="edu-title" className="mt-6 border-t border-[#ebd7c8] pt-5">
            <h2
              id="edu-title"
              className="text-base font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Formations
            </h2>

            <div className="mt-3 space-y-3 text-sm">
              <div>
                <h3 className="font-bold text-[#9c4a3e]">
                  Bachelor Universitaire de Technologie Informatique
                </h3>
                <p className="text-stone-700">2024-En cours (Troisième année)</p>
                <p className="text-stone-600">Lens, Université d'Artois</p>
              </div>
              <div>
                <h3 className="font-bold text-[#9c4a3e]">Baccalauréat Général</h3>
                <p className="text-stone-700">
                  Mathématiques, Numérique et Sciences informatiques
                </p>
                <p className="text-stone-600">2024, Lycée Blaise Pascal Longuenesse</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="hobbies-title" className="mt-6 border-t border-[#ebd7c8] pt-5">
            <h2
              id="hobbies-title"
              className="text-base font-bold uppercase tracking-wider text-[#6d2e28]"
            >
              Loisirs
            </h2>
            <p className="mt-2 text-sm text-stone-700">
              Jeux vidéos - Football pratiqué en club
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}