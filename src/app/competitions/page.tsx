import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CompetitionsPage() {
  return (
    <>
      <Navbar />
      <main className="grow px-margin-mobile pb-24 pt-32 md:px-margin-desktop">
        <section
          aria-labelledby="competitions-heading"
          className="mx-auto max-w-container-max"
        >
          <h1
            className="mb-6 font-headline-lg text-headline-lg text-text-primary"
            id="competitions-heading"
          >
            Competitions
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Competition entries will be listed here.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
