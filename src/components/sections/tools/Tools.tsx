import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import AreaConverter from "./AreaConverter";
import CostEstimator from "./CostEstimator";

/** "Area Converter" section — two everyday dealer tools side by side. */
export default function Tools() {
  return (
    <section id="tools" className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Buyer Tools"
          title="Convert Marla to Kanal. Know your closing cost."
          accent={["closing", "cost."]}
          description="The two calculations every buyer and dealer does daily — instant, accurate and free."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <AreaConverter />
          </Reveal>
          <Reveal delay={0.12} className="h-full">
            <CostEstimator />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
