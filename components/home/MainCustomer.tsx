import type { IconName } from "@/components/data/site";
import { site } from "@/components/data/site";
import { Icon } from "@/components/shared/icons";
import Image from "next/image";

const mainCustomers: { title: string; icon: IconName; description: string; img: string }[] = [
  {
    title: "Dialysis Centers",
    icon: "dialysis",
    description: "Dependable recurring rides that help patients stay on schedule for essential treatments.",
    img : "/main-customer/1.webp"
  },
  {
    title: "Chemo Centers",
    icon: "stethoscope",
    description: "Comfortable, coordinated transportation for cancer care and infusion appointments.",
    img: "/main-customer/2.webp"
  },
  {
    title: "Nursing Homes",
    icon: "hospital",
    description: "Reliable rides for residents traveling to appointments, hospital visits, and planned outings.",
    img: "/main-customer/3.webp"
  },
  {
    title: "Adult Day Cares",
    icon: "daycare",
    description: "Consistent transportation that supports daily attendance and easier facility coordination.",
    img: "/main-customer/4.webp"
  },
  {
    title: "Children's Day Cares",
    icon: "heart",
    description: "Thoughtful, reliable transportation for children attending day care and care programs.",
    img: "/main-customer/5.webp"
  },
];

export default function MainCustomer() {
  return (
    <section className="main-customers" id="facilities" aria-labelledby="main-customers-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="eyebrow">Transportation for Healthcare Facilities</div>
          <h2 id="main-customers-title">
             our main <span className="gold">customers</span>
          </h2>
          <p>
            We work with facilities to coordinate comfortable, reliable transportation for the people in their care.
          </p>
          <div className="divider" />
        </div>
        <div className="main-customer-grid">
          {mainCustomers.map((customer) => (
            <article className="main-customer-card reveal" key={customer.title}>
              <div className="main-customer-image">
                <Image
                  src={customer.img}
                  alt={`${customer.title} transportation`}
                  fill
                  sizes="(max-width: 560px) calc(100vw - 48px), (max-width: 960px) calc(50vw - 34px), 340px"
                />
              </div>
              <div className="main-customer-content">
                <div className="main-customer-icon" aria-hidden="true">
                  <Icon name={customer.icon} />
                </div>
                <h3>{customer.title}</h3>
                <p>{customer.description}</p>
              </div>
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
