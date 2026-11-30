import type { IconName } from "@/components/data/site";
import { site } from "@/components/data/site";
import { Icon } from "@/components/shared/icons";

const mainCustomers: { title: string; icon: IconName; description: string }[] = [
  {
    title: "Dialysis Centers",
    icon: "dialysis",
    description: "Dependable recurring rides that help patients stay on schedule for essential treatments.",
  },
  {
    title: "Chemo Centers",
    icon: "stethoscope",
    description: "Comfortable, coordinated transportation for cancer care and infusion appointments.",
  },
  {
    title: "Nursing Homes",
    icon: "hospital",
    description: "Reliable rides for residents traveling to appointments, hospital visits, and planned outings.",
  },
  {
    title: "Adult Day Cares",
    icon: "daycare",
    description: "Consistent transportation that supports daily attendance and easier facility coordination.",
  },
  {
    title: "Children's Day Cares",
    icon: "heart",
    description: "Thoughtful, reliable transportation for children attending day care and care programs.",
  },
];

export default function MainCustomer() {
  return (
    <section className="main-customers" id="facilities" aria-labelledby="main-customers-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="eyebrow">Transportation for Healthcare Facilities</div>
          <h2 id="main-customers-title">
            A dependable partner for <span className="gold">care providers</span>
          </h2>
          <p>
            We work with facilities to coordinate comfortable, reliable transportation for the people in their care.
          </p>
          <div className="divider" />
        </div>
        <div className="main-customer-grid">
          {mainCustomers.map((customer, index) => (
            <article className="main-customer-card reveal" key={customer.title}>
              <div className="main-customer-card-top">
                <div className="main-customer-icon" aria-hidden="true">
                  <Icon name={customer.icon} />
                </div>
                <span className="main-customer-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{customer.title}</h3>
              <p>{customer.description}</p>
            </article>
          ))}
        </div>
        <div className="main-customer-cta reveal">
          <p>Looking for a dependable transportation partner for your facility?</p>
          <a className="btn btn-gold" href={site.phoneHref}>Call our team</a>
        </div>
      </div>
    </section>
  );
}
