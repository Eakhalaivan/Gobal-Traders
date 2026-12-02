import ServiceCard from "./ServiceCard";

const KV_SERVICES_LIST = [
  {
    id: "air-freight",
    titleLine1: "Air",
    titleLine2: "freight",
    description:
      "Express, priority and deferred options across global lanes, booked and tracked end to end.",
    iconSvg: (
      <svg className="kv-card-icon" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M27.5 10.5 18 14.5 9.5 8.5 7 11l6.8 6.8-4.5 2-4-2-2.2 2.2 4.8 4.2 4.2 4.8 2.2-2.2-2-4 2-4.5 6.8 6.8 2.5-2.5-6-8.5 4-9.5a2.2 2.2 0 0 0-3.1-3.1Z" />
      </svg>
    ),
  },
  {
    id: "ocean-freight",
    titleLine1: "Ocean",
    titleLine2: "freight",
    description:
      "FCL and LCL sailings on every major trade lane, with carrier choice based on cost and transit time.",
    iconSvg: (
      <svg className="kv-card-icon" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 24l14-6 14 6-3 7H8l-3-7Z" />
        <path d="M10 18v-6h18v6" />
        <path d="M15 12V7h8v5" />
        <path d="M4 33c3 1.5 6 1.5 9 0s6-1.5 9 0 6 1.5 9 0" />
      </svg>
    ),
  },
  {
    id: "customs-brokerage",
    titleLine1: "Customs",
    titleLine2: "brokerage",
    description:
      "Licensed in-house brokers for classification, duties and inspections, so goods clear first time.",
    iconSvg: (
      <svg className="kv-card-icon" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 5h14l7 7v21H9V5Z" />
        <path d="M23 5v7h7" />
        <path d="m14 22 3.5 3.5L25 18" />
      </svg>
    ),
  },
  {
    id: "warehousing-3pl",
    titleLine1: "Warehousing",
    titleLine2: "and 3PL",
    description:
      "Bonded and general storage, pick and pack, and distribution that plugs straight into transport.",
    iconSvg: (
      <svg className="kv-card-icon" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 15 19 6l15 9v17H4V15Z" />
        <path d="M11 32V20h16v12" />
        <path d="M15 26h8" />
      </svg>
    ),
  },
  {
    id: "project-cargo",
    titleLine1: "Project",
    titleLine2: "cargo",
    description:
      "Oversized and heavy-lift moves, engineered, permitted and escorted from factory to foundation.",
    iconSvg: (
      <svg className="kv-card-icon" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 4v7" />
        <path d="M19 11a3 3 0 1 1-3 3" />
        <path d="M11 19h16l2 13H9l2-13Z" />
        <path d="M19 17v2" />
      </svg>
    ),
  },
];

function ServiceStrip({ stripRef, cardRefs }) {
  return (
    <div ref={stripRef} className="kv-strip">
      <div className="kv-lead-block">
        <h3 className="kv-lead-headline">
          <span>EVERYTHING YOUR</span>
          <br />
          <span>FREIGHT NEEDS.</span>
          <span className="cobalt">UNDER ONE GROUP.</span>
        </h3>
        <div className="kv-lead-paragraphs">
          <p>
            From air to sea, from customs clearance to the last mile, we bring
            decades of practice to every freight discipline.
          </p>
          <p>
            One integrated network means one partner, one point of contact and
            full visibility from origin to destination.
          </p>
        </div>
      </div>

      <div className="kv-cards-row">
        {KV_SERVICES_LIST.map((service, idx) => (
          <ServiceCard
            key={service.id}
            service={service}
            cardRef={(el) => {
              if (cardRefs?.current) cardRefs.current[idx] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default ServiceStrip;
