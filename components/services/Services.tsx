import { SectionHeading } from "../ui/SectionHeading";
import { ServiceItem } from "./ServiceItem";
import { SERVICES } from "@/data/services";
import { Reveal } from "../ui/Reveal";

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-background">
      <div className="container-editorial">
        <SectionHeading
          tag="Our services · 01–05"
          title="Five disciplines,"
          highlight="one collective."
          description="No bloated agency handoffs. Senior engineers and product designers taking you from architecture to production."
        />

        <div className="border-t border-cream/12">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} direction="up" delay={0.04 * idx}>
              <ServiceItem service={service} defaultOpen={idx === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
