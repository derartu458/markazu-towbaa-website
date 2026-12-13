
import Link from "next/link";

const programs = [
  {
    title: "Hifzii Qur'aanaa",
    description:
      "Sagantaa Qur'aana Qulqulluu sirnaan hifzachuu fi irra-deebiin murteessuu.",
  },
  {
    title: "Qira'aatul Ashr",
    description:
      "Barnoota Qira'aatota Kurnan fi bu'uuraalee isaanii.",
  },
  {
    title: "Tajwiida",
    description:
      "Qur'aana Qulqulluu seera Tajwiidaatiin sirnaan dubbisuu.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-[#d4af37]/30">
        <nav className="container-width flex min-h-20 items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold gold-text">
            AT-Tawbaa
          </Link>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="#about">Waa'ee Keenya</Link>
            <Link href="#programs">Barnoota</Link>
            <Link href="#contact">Nu Qunnamaa</Link>
          </div>
        </nav>
      </header>

      <section className="container-width section-padding text-center">
        <p className="mb-5 text-sm tracking-[0.25em] gold-text">
          CHIRO CITY · OROMIA · ETHIOPIA
        </p>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          At-Tawbaa Wirtuu Hifzii fi Barnoota
          <span className="block gold-text">
            Qur'aanaa Magaalaa Ciroo
          </span>
        </h1>

        <p
          className="mx-auto mt-7 max-w-2xl text-lg leading-8"
          style={{ color: "var(--muted)" }}
        >
          Wirtuu Qur'aana Qulqulluu hifzachuu,
          Qira'aatota Kurnan barachuu fi beekumsa
          Qur'aanaa babal'isuu.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="#programs"
            className="rounded-lg gold-gradient px-7 py-3 font-bold text-black"
          >
            Barnoota Keenya
          </Link>

          <Link
            href="#about"
            className="rounded-lg border border-[#d4af37] px-7 py-3 gold-text"
          >
            Waa'ee Keenya
          </Link>
        </div>
      </section>

      <section
        id="about"
        className="section-padding border-y border-white/10 bg-[#111111]"
      >
        <div className="container-width text-center">
          <p className="mb-3 gold-text">WAA'EE KEENYA</p>
          <h2 className="text-3xl font-bold">
            Baga Gara At-Tawbaa Dhufte
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-[#b8b2a8]">
            At-Tawbaa Wirtuu Hifzii fi Barnoota
            Qur'aanaa Magaalaa Ciroo keessatti
            barnoota Qur'aanaa fi Qira'aatota Kurnan
            barsiisuuf kan hundeeffame dha.
            Wirtuun keenya barattootaaf barnoota
            fi bakka jireenyaa (boarding) ni kenna.
          </p>
        </div>
      </section>

      <section id="programs" className="container-width section-padding">
        <div className="mb-10 text-center">
          <p className="gold-text">BARNOOTA KEENYA</p>
          <h2 className="mt-3 text-3xl font-bold">
            Sagantaalee Barnootaa
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.title}
              className="rounded-2xl border border-[#d4af37]/30 bg-[#151515] p-7"
            >
              <h3 className="mb-4 text-xl font-bold gold-text">
                {program.title}
              </h3>
              <p className="leading-7 text-[#b8b2a8]">
                {program.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-[#111111] section-padding">
        <div className="container-width text-center">
          <p className="gold-text">NU QUNNAMAA</p>
          <h2 className="mt-3 text-3xl font-bold">
            Chiro, East Oromia, Ethiopia
          </h2>
          <p className="mt-5 text-[#b8b2a8]">
            Odeeffannoo dabalataaf nu qunnamaa.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#d4af37]/30 py-7 text-center text-sm text-[#a9a39a]">
        © {new Date().getFullYear()} At-Tawbaa Center.
        All rights reserved.
      </footer>
    </main>
  );
}
