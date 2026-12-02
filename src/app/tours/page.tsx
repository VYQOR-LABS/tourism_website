import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/footer";
import TourCard from "@/components/tours/tour-card";
import { tours } from "@/data/tours";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata({
  title: "Kenya Safari Packages & East Africa Tour Itineraries",
  description: "Explore customized Kenya safari packages and East Africa tours for wildlife, beach, culture and adventure travel.",
  path: "/tours",
});

export default function ToursPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#102521] text-white sm:min-h-[500px]">
          <div className="absolute inset-0">
            <Image src={tours[0].image} alt={tours[0].imageAlt} fill className="object-cover opacity-70" priority />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d1b]/90 via-[#0b1d1b]/65 to-[#0b1d1b]/35" />
          </div>
          <Container className="relative w-full py-24 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#e2efe8]">Curated journeys</p>
            <h1 className="mx-auto mt-6 max-w-3xl font-serif text-5xl leading-none sm:text-6xl">Kenya Safari Packages &amp; East Africa Tours</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/75">Explore customized Kenya safari itineraries and carefully planned journeys across East Africa, with private and small-group options shaped around your dates, interests and travel pace.</p>
          </Container>
        </section>

        <section className="py-20">
          <Container>
            <SectionHeading title="Browse tours across four countries" description="Choose a sample safari, beach, culture or adventure itinerary in Kenya, Tanzania, Rwanda or Uganda." />
            <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-[#4f5d59]">
              From Maasai Mara and Amboseli safaris to coast escapes and Rwanda or Uganda gorilla experiences, compare the sample journeys below. Each package is a starting point for a personalized quotation rather than a fixed booking promise.
            </p>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/destinations" className="inline-flex rounded-full bg-[#173c36] px-6 py-3 text-sm font-semibold text-white">
                Explore destinations before choosing a tour
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
