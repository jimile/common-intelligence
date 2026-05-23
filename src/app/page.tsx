import Nav from "@/components/nav";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        <section
          id="hero"
          aria-label="Hero"
          className="mx-auto max-w-6xl px-6 lg:px-8 pt-20 pb-32 lg:pt-28 lg:pb-40"
        >
          <p className="text-mid text-[13px] uppercase tracking-[0.18em] mb-6">
            Scaffold
          </p>
          <h1 className="max-w-3xl text-4xl md:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.05] text-fg">
            Shell up. Hero, services, work, process, about and contact land
            in the next rounds.
          </h1>
        </section>

        <section
          id="services"
          aria-label="What we build"
          className="border-t border-line min-h-[40vh]"
        />
        <section
          id="work"
          aria-label="Recent work"
          className="border-t border-line min-h-[40vh]"
        />
        <section
          id="process"
          aria-label="How we work"
          className="border-t border-line min-h-[40vh]"
        />
        <section
          id="about"
          aria-label="Who we are"
          className="border-t border-line min-h-[40vh]"
        />
        <section
          id="contact"
          aria-label="Contact"
          className="border-t border-line min-h-[40vh]"
        />
      </main>
      <Footer />
    </>
  );
}
