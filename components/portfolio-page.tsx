import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  certification,
  contact,
  experiences,
  interests,
  projects,
  skillGroups,
  technicalFocus,
} from "@/lib/portfolio-data";
import { ContactForm } from "@/components/contact-form";
import { HeroIllustration } from "@/components/hero-illustration";
import { SectionEffects } from "@/components/section-effects";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Friday Fred Igoche",
  jobTitle: "AI Engineer | Software Developer | Problem Solver",
  email: "igochefred@gmail.com",
  sameAs: [contact.github, contact.linkedin],
};

export function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <SectionEffects />

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="hero-identity">
              <Image
                className="hero-portrait"
                src="/friday-fred-igoche.jpg"
                alt="Portrait of Friday Fred Igoche"
                width={400}
                height={400}
                priority
              />
              <p className="eyebrow">
                <span aria-hidden="true" />
                Friday Fred Igoche
              </p>
            </div>
            <h1>
              AI Engineer Passionate About Building Software That Solves{" "}
              <strong>Real-World Problems.</strong>
            </h1>
            <p className="tagline">
              I build software solutions, explore artificial intelligence, and
              develop applications that transform ideas into practical
              technology.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a className="button button-secondary" href="#contact">
                Contact Me
              </a>
              <a
                className="button button-download"
                href="/friday-fred-igoche-cv.txt"
                download
              >
                <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
          <HeroIllustration />
        </section>

        <section className="about section" id="about">
          <SectionHeading label="About me">
            A curious mind focused on <strong>useful technology.</strong>
          </SectionHeading>

          <div className="about-grid">
            <p className="lead">
              My journey into technology is driven by curiosity—and the belief
              that well-made software can make a real difference.
            </p>
            <div className="about-copy">
              <p>
                I’m drawn to artificial intelligence because it opens up new
                ways to build helpful, intelligent applications. I enjoy
                understanding the problem behind an idea and turning it into a
                practical solution.
              </p>
              <p>
                My professional experience includes audio annotation,
                transcription, and linguistic evaluation. This work calls for
                close attention to language, context, and detail—perspectives I
                value when creating technology for real people.
              </p>
              <p>
                Whether I’m developing backend systems, exploring AI and
                automation, or learning a new technology, I care about clear
                thinking, clean and maintainable code, and steady improvement.
              </p>
            </div>
          </div>

          <div className="about-interests">
            <h3>What keeps me curious</h3>
            <div className="interest-grid">
              {interests.map((interest, index) => (
                <article className="interest-item" key={interest}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{interest}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <SectionHeading label="Technical skills">
            Tools and topics that shape <strong>my work.</strong>
          </SectionHeading>

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-heading">
                    <span className="skill-icon" aria-hidden="true">
                      <Icon className="h-[21px] w-[21px]" strokeWidth={1.6} />
                    </span>
                    <span className="skill-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{group.title}</h3>
                  <ul className="skill-tags">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="experience section" id="experience">
          <SectionHeading label="Professional experience">
            A foundation in <strong>search and language quality.</strong>
          </SectionHeading>
          <p className="experience-intro">
            My professional experience in evaluation and annotation
            complements my focus on software engineering, backend development,
            and AI-powered applications.
          </p>

          <div className="experience-timeline">
            {experiences.map((experience) => (
              <article className="experience-entry" key={experience.company}>
                <span className="timeline-marker" aria-hidden="true" />
                <div className="experience-card">
                  <div className="experience-heading">
                    <div>
                      <p className="experience-company">
                        {experience.company}
                      </p>
                      <h3>{experience.role}</h3>
                    </div>
                    {"start" in experience && experience.start ? (
                      <span className="experience-period">
                        <time dateTime={experience.start.dateTime}>
                          {experience.start.label}
                        </time>{" "}
                        –{" "}
                        <time dateTime={experience.end.dateTime}>
                          {experience.end.label}
                        </time>
                      </span>
                    ) : (
                      <time
                        dateTime={experience.dateTime}
                        className="experience-period"
                      >
                        {experience.period}
                      </time>
                    )}
                  </div>
                  <ul>
                    {experience.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <SectionHeading label="Featured projects">
            Selected projects built around <strong>real problems.</strong>
          </SectionHeading>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-card-content">
                  <div className="project-card-topline">
                    <span
                      className={`project-status ${project.statusClass}`}
                    >
                      {project.status}
                    </span>
                    <span className="project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <h4>Technologies</h4>
                  <ul className="project-tags" aria-label="Technologies used">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <h4>{project.featuresHeading}</h4>
                  <ul className="project-feature-list">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    {project.repository ? (
                      <a
                        className="project-repo-link"
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View GitHub repository
                        <ArrowUpRight
                          className="ml-1 inline-block h-4 w-4"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="project-link-unavailable">
                        Repository link coming soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="certifications section" id="certifications">
          <SectionHeading label="Education & certifications">
            Learning for thoughtful <strong>engineering.</strong>
          </SectionHeading>
          <p className="education-intro">
            I continue to build my technical foundation through certification,
            focused training, and independent learning.
          </p>

          <div className="education-grid">
            <article className="credential-card">
              <div className="credential-icon" aria-hidden="true">
                <Award className="h-[25px] w-[25px]" strokeWidth={1.5} />
              </div>
              <div className="credential-content">
                <div className="credential-meta">
                  <span>Certification</span>
                  <time dateTime={certification.dateTime}>
                    {certification.date}
                  </time>
                </div>
                <h3>{certification.name}</h3>
                <dl className="credential-details">
                  <div>
                    <dt>Institution</dt>
                    <dd>{certification.institution}</dd>
                  </div>
                  <div>
                    <dt>Credential ID</dt>
                    <dd>{certification.credentialId}</dd>
                  </div>
                </dl>
                <a
                  className="credential-file-note"
                  href={certification.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate on Google Drive
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="learning-card">
              <div className="learning-heading">
                <p className="eyebrow">
                  <span aria-hidden="true" />
                  Current focus
                </p>
                <h3>Technical development</h3>
                <p>
                  Developing practical skills in programming, backend systems,
                  and artificial intelligence.
                </p>
              </div>
              <ul className="learning-list">
                {technicalFocus.map((item, index) => (
                  <li key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{item}</strong>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card">
            <div className="contact-layout">
              <div className="contact-copy">
                <p className="eyebrow">
                  <span aria-hidden="true" />
                  Contact
                </p>
                <h2>
                  {contact.closing.lead}{" "}
                  <strong>{contact.closing.emphasis}</strong>
                </h2>
                <p className="contact-message">
                  I welcome professional conversations and collaboration
                  around software development, backend systems, and AI-powered
                  solutions.
                </p>

                <div
                  className="contact-links"
                  aria-label="Professional contact links"
                >
                  <a
                    className="contact-link contact-email"
                    href={`mailto:${contact.email}`}
                  >
                    <span className="contact-link-label">Email</span>
                    <strong>{contact.email}</strong>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    className="contact-profile-link"
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    className="contact-profile-link"
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <span className="brand-mark">FI</span>
          <span className="brand-name">Friday Fred Igoche</span>
        </a>
        <p>AI Engineer · Software Developer · Problem Solver</p>
        <a className="footer-email" href={`mailto:${contact.email}`}>
          <Mail className="mr-2 inline-block h-4 w-4" aria-hidden="true" />
          {contact.email}
        </a>
      </footer>
    </>
  );
}
