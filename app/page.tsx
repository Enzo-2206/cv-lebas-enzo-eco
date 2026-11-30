const basePath =
  process.env.NODE_ENV === "production" ? "/cv-lebas-enzo-eco" : "";

export default function Home() {
  return (
    <main className="mx-auto my-6 max-w-4xl overflow-hidden rounded-lg border border-black bg-white shadow-sm sm:my-10">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* COLONNE GAUCHE */}
        <aside className="bg-[#8c6d5c] p-6 text-white sm:p-8">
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
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider text-white"
            >
              Compétences
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-white sm:text-sm">
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>JavaScript</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Tailwind CSS</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>TypeScript</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>MySQL</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>React</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>PostgreSQL</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Angular</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Prisma</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Node.js</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Java/JavaFx</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>PHP</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Python/Flask</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Laravel</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Bash</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>HTML/CSS</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>GDScript</span>
              </li>
            </ul>
          </section>

          <section aria-labelledby="tools-title" className="mt-6">
            <h2
              id="tools-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider text-white"
            >
              Outils et environnements
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-white sm:text-sm">
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>VS Code</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Looping</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Eclipse</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Godot</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>JetBrains</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Blender</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Git</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Docker</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Kanban</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>•</span>
                <span>Nginx / Apache</span>
              </li>
            </ul>
          </section>

          <section aria-labelledby="qualities-title" className="mt-6">
            <h2
              id="qualities-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider text-white"
            >
              Qualités
            </h2>
            <p className="mt-3 text-sm text-white">
              Patient - Organisé - Rigoureux - Collaboratif
            </p>
          </section>

          <section aria-labelledby="lang-title" className="mt-6">
            <h2
              id="lang-title"
              className="border-b border-black pb-1.5 text-center text-sm font-bold uppercase tracking-wider text-white"
            >
              Langues
            </h2>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-black pb-4 text-sm text-white">
              <span>Français</span>
              <span>Anglais</span>
              <span>Espagnol</span>
            </div>
          </section>

          <section aria-labelledby="contact-title" className="mt-4">
            <h2 id="contact-title" className="sr-only">
              Coordonnées
            </h2>
            <ul className="space-y-1.5 text-sm text-white">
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
          </section>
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

          <div className="p-6 sm:p-8">
            <section aria-labelledby="exp-title">
              <h2
                id="exp-title"
                className="border-b border-[#d8c3b5] pb-1 text-base font-bold uppercase tracking-wider text-[#6d5345]"
              >
                Expériences professionnelles
              </h2>

              <div className="mt-4 space-y-4">
                <article>
                  <h3 className="font-bold text-stone-900">
                    Stage : Refonte d'une plateforme hôtelière internationale (Bedvoy) :{" "}
                    <a
                      href="https://www.bedvoy.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-900 underline hover:text-[#6d5345]"
                    >
                      https://www.bedvoy.com/
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-stone-700">
                    React, Node.js, JavaScript, Tailwind CSS, Git, Kanban, Méthode agile, Prisma, Travail en équipe, Relationnel avec un client, Autonomie
                  </p>
                </article>

                <article>
                  <h3 className="font-bold text-stone-900">
                    Conception d'un modèle « mini-Transformer » (IA) causal de A à Z
                  </h3>
                  <p className="mt-1 text-sm text-stone-700">
                    Python, PyTorch - Attention multi-têtes (MultiHeadSelfAttention), masques causaux, encodage positionnel sinusoïdal, entraînement et validation
                  </p>
                </article>

                <article>
                  <h3 className="font-bold text-stone-900">Code Game Jam</h3>
                  <p className="mt-1 text-sm text-stone-700">
                    Godot, GDScript, Git, Pixel Art
                  </p>
                </article>

                <article>
                  <h3 className="font-bold text-stone-900">
                    Développement d'un site événementiel en équipe
                  </h3>
                  <p className="mt-1 text-sm text-stone-700">
                    PHP, Laravel, HTML, CSS
                  </p>
                </article>

                <article>
                  <h3 className="font-bold text-stone-900">
                    Conception d'un synthétiseur musical
                  </h3>
                  <p className="mt-1 text-sm text-stone-700">
                    Java, Git, Visual Studio Code
                  </p>
                </article>
              </div>
            </section>

            <section aria-labelledby="edu-title" className="mt-7">
              <h2
                id="edu-title"
                className="border-b border-[#d8c3b5] pb-1 text-base font-bold uppercase tracking-wider text-[#6d5345]"
              >
                Formations
              </h2>

              <div className="mt-3 space-y-3 text-sm">
                <div>
                  <h3 className="font-bold text-stone-900">
                    Bachelor Universitaire de Technologie Informatique
                  </h3>
                  <p className="text-stone-700">2024-En cours (Troisième année)</p>
                  <p className="text-stone-600">Lens, Université d'Artois</p>
                </div>
                <div>
                  <h3 className="font-bold text-stone-900">Baccalauréat Général</h3>
                  <p className="text-stone-700">
                    Mathématiques, Numérique et Sciences informatiques
                  </p>
                  <p className="text-stone-600">2024, Lycée Blaise Pascal Longuenesse</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="hobbies-title" className="mt-7">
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