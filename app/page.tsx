const basePath =
  process.env.NODE_ENV === "production" ? "/cv-lebas-enzo-eco" : "";

export default function Home() {
  return (
    <main className="mx-auto my-6 max-w-4xl overflow-hidden rounded-lg border border-black bg-white sm:my-10">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* COLONNE GAUCHE */}
        <aside className="bg-[#8c6d5c] p-6 text-white sm:p-8">
          <img
            src="./photo.webp"
            alt="Enzo Lebas"
            width={144}
            height={144}
            className="mx-auto mb-6 h-36 w-36 rounded-full border-4 border-white object-cover object-top"
          />

          <section aria-labelledby="skills-title">
            <h2
              id="skills-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider"
            >
              Compétences
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 list-disc pl-4 text-xs sm:text-sm">
              <li>JavaScript</li>
              <li>Tailwind CSS</li>
              <li>TypeScript</li>
              <li>MySQL</li>
              <li>React</li>
              <li>PostgreSQL</li>
              <li>Angular</li>
              <li>Prisma</li>
              <li>Node.js</li>
              <li>Java/JavaFx</li>
              <li>PHP</li>
              <li>Python/Flask</li>
              <li>Laravel</li>
              <li>Bash</li>
              <li>HTML/CSS</li>
              <li>GDScript</li>
            </ul>
          </section>

          <section aria-labelledby="tools-title" className="mt-6">
            <h2
              id="tools-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider"
            >
              Outils et environnements
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 list-disc pl-4 text-xs sm:text-sm">
              <li>VS Code</li>
              <li>Looping</li>
              <li>Eclipse</li>
              <li>Godot</li>
              <li>JetBrains</li>
              <li>Blender</li>
              <li>Git</li>
              <li>Docker</li>
              <li>Kanban</li>
              <li>Nginx / Apache</li>
            </ul>
          </section>

          <section aria-labelledby="qualities-title" className="mt-6">
            <h2
              id="qualities-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider"
            >
              Qualités
            </h2>
            <p className="mt-3 text-sm">
              Patient - Organisé - Rigoureux - Collaboratif
            </p>
          </section>

          <section aria-labelledby="lang-title" className="mt-6">
            <h2
              id="lang-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider"
            >
              Langues
            </h2>
            <p className="mt-3 flex justify-between border-b border-black pb-4 text-sm">
              <span>Français</span>
              <span>Anglais</span>
              <span>Espagnol</span>
            </p>
          </section>

          <ul className="mt-4 space-y-1.5 text-sm" aria-label="Coordonnées">
            <li>
              <a href="tel:+33668897653" className="hover:underline">
                06 68 89 76 53
              </a>
            </li>
            <li>
              <a href="mailto:enzo220662@gmail.com" className="hover:underline">
                enzo220662@gmail.com
              </a>
            </li>
            <li>Saint-Omer, Lens</li>
            <li>Permis</li>
          </ul>
        </aside>

        {/* COLONNE DROITE */}
        <div className="bg-white md:col-span-2">
          <header className="bg-[#fdf2ea] px-6 py-6 sm:px-8 sm:py-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#6d5345] sm:text-4xl">
              LEBAS ENZO, 20 ANS
            </h1>
            <p className="mt-1 text-xl font-extrabold uppercase tracking-wide text-[#6d5345]">
              Développeur Informatique
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6d5345] sm:text-sm">
              Recherche de stage à partir du 15 mars 2027
            </p>
          </header>

          <div className="space-y-6 p-6 sm:p-8">
            <section aria-labelledby="exp-title">
              <h2
                id="exp-title"
                className="border-b border-[#d8c3b5] pb-1 text-base font-bold uppercase tracking-wider text-[#6d5345]"
              >
                Expériences professionnelles
              </h2>

              <article className="mt-4">
                <h3 className="font-bold text-stone-900">
                  Stage : Refonte d'une plateforme hôtelière internationale (Bedvoy) :{" "}
                  <a
                    href="https://www.bedvoy.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#6d5345]"
                  >
                    https://www.bedvoy.com/
                  </a>
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  React, Node.js, JavaScript, Tailwind CSS, Git, Kanban, Méthode agile, Prisma, Travail en équipe, Relationnel avec un client, Autonomie
                </p>
              </article>

              <article className="mt-4">
                <h3 className="font-bold text-stone-900">
                  Conception d'un modèle « mini-Transformer » (IA) causal de A à Z
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  Python, PyTorch - Attention multi-têtes (MultiHeadSelfAttention), masques causaux, encodage positionnel sinusoïdal, entraînement et validation
                </p>
              </article>

              <article className="mt-4">
                <h3 className="font-bold text-stone-900">Code Game Jam</h3>
                <p className="mt-1 text-sm text-stone-700">
                  Godot, GDScript, Git, Pixel Art
                </p>
              </article>

              <article className="mt-4">
                <h3 className="font-bold text-stone-900">
                  Développement d'un site événementiel en équipe
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  PHP, Laravel, HTML, CSS
                </p>
              </article>

              <article className="mt-4">
                <h3 className="font-bold text-stone-900">
                  Conception d'un synthétiseur musical
                </h3>
                <p className="mt-1 text-sm text-stone-700">
                  Java, Git, Visual Studio Code
                </p>
              </article>
            </section>

            <section aria-labelledby="edu-title">
              <h2
                id="edu-title"
                className="border-b border-[#d8c3b5] pb-1 text-base font-bold uppercase tracking-wider text-[#6d5345]"
              >
                Formations
              </h2>

              <h3 className="mt-3 text-sm font-bold text-stone-900">
                Bachelor Universitaire de Technologie Informatique
              </h3>
              <p className="text-sm text-stone-700">2024-En cours (Troisième année)</p>
              <p className="text-sm text-stone-600">Lens, Université d'Artois</p>

              <h3 className="mt-3 text-sm font-bold text-stone-900">Baccalauréat Général</h3>
              <p className="text-sm text-stone-700">
                Mathématiques, Numérique et Sciences informatiques
              </p>
              <p className="text-sm text-stone-600">2024, Lycée Blaise Pascal Longuenesse</p>
            </section>

            <section aria-labelledby="hobbies-title">
              <h2
                id="hobbies-title"
                className="border-b border-[#d8c3b5] pb-1 text-base font-bold uppercase tracking-wider text-[#6d5345]"
              >
                Loisirs
              </h2>
              <p className="mt-2 text-sm text-stone-700">
                Jeux vidéos - Football pratiqué en club
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}