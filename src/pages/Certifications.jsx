
const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    status: "Certified",
    description:
      "Foundational certification demonstrating knowledge of AWS Cloud concepts, services, security, and core architecture principles.",
    image: "/images/aws-certified-cloud-practitioner.png",
    imageAlt: "AWS Certified Cloud Practitioner badge",
    imageType: "badge",
    link: "https://www.credly.com/badges/cf341337-630e-4fa7-9672-6d23e0dcf530/public_url",
    linkLabel: "View Digital Badge",
  },
  {
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google · Coursera",
    status: "Certificate Earned",
    description:
      "Professional certificate in cybersecurity covering foundational cybersecurity knowledge and practical skills.",
    image: "/images/google.jpg",
    imageAlt: "Google logo",
    imageType: "wordmark",
    link: "https://coursera.org/share/ca69e8893085e33eb8b3812362b75cf8",
    linkLabel: "Verify Certificate",
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    status: "Completed",
    description:
      "Comprehensive full-stack web development bootcamp covering frontend and backend development.",
    details: "62 Hours",
    image: "/images/udemy.jpg",
    imageAlt: "Udemy logo",
    imageType: "wordmark",
    link: "https://www.udemy.com/certificate/UC-1bc51709-a831-41b4-9708-b6d64d3cba23/",
    linkLabel: "Verify Certificate",
  },
];

function Certifications() {
  return (
    <section className="certifications-page">

      <header className="certifications-header">
        <p className="eyebrow">LEARNING & DEVELOPMENT</p>

        <h1>Certifications &amp; Achievements</h1>

        <p className="certifications-intro">
          Credentials earned through continuous learning
          and professional development.
        </p>
      </header>

      <div className="certifications-grid">
        {certifications.map((certification) => (
          <article
            className="certification-card certification-card-featured"
            key={certification.name}
          >
            <div className="certification-badge-wrap">
              <img
                className={`certification-logo certification-logo--${certification.imageType}`}
                src={certification.image}
                alt={certification.imageAlt}
                loading="lazy"
              />
            </div>

            <div className="certification-details">

              <p className="certification-issuer">
                {certification.issuer}
              </p>

              <h2>{certification.name}</h2>

              <span className="certification-status">
                {certification.status}
              </span>

              <p className="certification-description">
                {certification.description}
              </p>

              {certification.details && (
                <p className="certification-extra">
                  {certification.details}
                </p>
              )}

              <a
                className="certification-link"
                href={certification.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {certification.linkLabel}
                <span aria-hidden="true">↗</span>
              </a>

            </div>
          </article>
        ))}
      </div>

      <p className="certifications-note">
        Currently preparing for the AWS Certified Developer
        – Associate certification.
      </p>

    </section>
  );
}

export default Certifications;
