function ServiceCard({ service, cardRef }) {
  return (
    <article ref={cardRef} className="kv-service-card">
      {service.iconSvg}
      <h4 className="kv-card-title">
        {service.titleLine1}
        <br />
        {service.titleLine2}
      </h4>
      <p className="kv-card-body">{service.description}</p>
    </article>
  );
}

export default ServiceCard;
