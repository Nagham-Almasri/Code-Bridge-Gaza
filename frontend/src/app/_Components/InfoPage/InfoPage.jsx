import HomeNavbar from "../Navbar/HomeNavbar";
import Footer from "../Footer/Footer";

// Layout of the plain text pages: support, privacy policy and terms.
export default function InfoPage({ title, intro, sections }) {
  return (
    <>
      <HomeNavbar />

      <main className="flex-1 bg-[#F8FAFD] px-6 py-16">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">
            {title}
          </h1>

          <p className="mt-4 leading-7 text-slate-600">{intro}</p>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-bold text-slate-900">
                  {section.title}
                </h2>

                <p className="mt-2 leading-7 text-slate-600">
                  {section.text}
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
