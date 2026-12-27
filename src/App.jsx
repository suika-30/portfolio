import { useState } from "react";
import heroImage from "./assets/hero_img.JPG";

const projects = [
  {
    number: "01",
    category: "Brand strategy · Digital experience",
    title: "Mellow Rituals",
    description:
      "A softer approach to daily wellbeing, from an identity system to a considered shopping experience.",
    color: "linen",
  },
  {
    number: "02",
    category: "Product design · Mobile",
    title: "Dolphin Notes",
    description:
      "A calm, collaborative workspace that helps small teams turn passing thoughts into purposeful action.",
    color: "dolphin",
  },
  {
    number: "03",
    category: "Art direction · E-commerce",
    title: "Amethyst Editions",
    description:
      "A tactile editorial storefront for independent objects, makers, and stories worth collecting.",
    color: "amethyst",
  },
];

function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {diagonal ? (
        <path d="M5 19 19 5M9 5h10v10" />
      ) : (
        <path d="M4 12h16M14 6l6 6-6 6" />
      )}
    </svg>
  );
}

function ProjectArt({ color }) {
  if (color === "linen") {
    return (
      <div className="art art-linen">
        <div className="linen-orbit" />
        <div className="linen-card">
          <span>MELLOW</span>
          <div className="linen-bloom">
            <i />
            <i />
            <i />
          </div>
          <small>rituals for every day</small>
        </div>
      </div>
    );
  }

  if (color === "dolphin") {
    return (
      <div className="art art-dolphin">
        <div className="dolphin-window">
          <div className="dolphin-sidebar">
            <b>D.</b>
            <i />
            <i />
            <i />
          </div>
          <div className="dolphin-content">
            <div className="dolphin-heading" />
            <div className="dolphin-grid">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="art art-amethyst">
      <div className="edition-card edition-back">02</div>
      <div className="edition-card edition-front">
        <span>
          THE AMETHYST
          <br />
          EDITIONS
        </span>
        <div className="edition-vase">
          <i />
        </div>
        <small>Objects & stories · 2026</small>
      </div>
    </div>
  );
}

function SocialIcon({ type }) {
  if (type === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
      >
        <path d="M5.3 3.5A2.3 2.3 0 1 1 5.3 8a2.3 2.3 0 0 1 0-4.5ZM3.4 9.7h3.8V21H3.4V9.7Zm6.1 0h3.7v1.6h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6V21h-3.8v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21H9.5V9.7Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function SocialLink({ href, label, type }) {
  return (
    <a
      href={href}
      target={type === "email" ? undefined : "_blank"}
      rel={type === "email" ? undefined : "noopener noreferrer"}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#655A7C]/25 text-[#655A7C] transition duration-300 hover:-translate-y-1 hover:border-[#655A7C] hover:bg-[#655A7C] hover:text-[#FDF1E2]"
    >
      <SocialIcon type={type} />
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#FDF1E2] text-[#655A7C]">
      <header className="fixed inset-x-0 top-0 z-50 px-5 pt-5 md:px-8 md:pt-7">
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between rounded-full border border-white/40 bg-[#FDF1E2]/85 px-5 py-3 shadow-[0_8px_30px_rgba(101,90,124,.08)] backdrop-blur-md md:px-7">
          <a
            href="#top"
            className="flex h-9 w-9 items-center justify-center"
            aria-label="Home"
          >
            <img
              src="/logo.png"
              alt="Fatimih Maddela logo"
              className="h-9 w-9 object-contain"
            />
          </a>

          <button
            type="button"
            className="group flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#655A7C]/25">
              <span className="flex h-3 w-3 flex-col justify-center gap-1">
                <i
                  className={`block h-px w-full bg-current transition ${
                    menuOpen ? "translate-y-[2.5px] rotate-45" : ""
                  }`}
                />
                <i
                  className={`block h-px w-full bg-current transition ${
                    menuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-8 text-[12px] uppercase tracking-[0.16em] md:flex">
            <a className="nav-link" href="#work">
              Work
            </a>
            <a className="nav-link" href="#about">
              About
            </a>
            <a className="nav-link" href="mailto:fpma30@gmail.com">
              Contact Me
            </a>
          </div>
        </nav>

        {menuOpen && (
          <div className="mt-2 rounded-[24px] bg-[#655A7C] px-7 py-8 text-[#FDF1E2] md:hidden">
            <div className="flex flex-col text-[38px] font-medium">
              <a onClick={closeMenu} href="#work">
                Work
              </a>
              <a onClick={closeMenu} href="#about">
                About
              </a>
              <a onClick={closeMenu} href="mailto:hello@alexmorgan.design">
                Say hello
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative flex min-h-[720px] items-end px-5 pb-12 pt-32 md:min-h-[780px] md:px-10 md:pb-16 lg:min-h-[820px]">
          <div className="mx-auto w-full max-w-[1500px]">
            <div className="grid items-end gap-10 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_350px]">
              <div>
                <p className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
                  <span className="h-px w-10 bg-[#655A7C]/50" /> Independent
                  designer
                </p>
                <h1 className="font-display text-[clamp(52px,8vw,110px)] leading-[0.9] tracking-[-0.055em] text-[#655A7C]">
                  <span className="block">Hello, I'm</span>
                  <span className="block text-[#AB92BF]">Fatimih Maddela.</span>
                </h1>
              </div>

              <div className="pb-2 md:pb-4 lg:pb-6">
                <figure className="mb-6 overflow-hidden rounded-t-[140px] border border-[#655A7C]/10 bg-[#655A7C] shadow-[0_18px_50px_rgba(101,90,124,.12)]">
                  <img
                    src={heroImage}
                    alt="Fatimih Maddela"
                    className="h-[340px] w-full object-cover object-[50%_32%] md:h-[390px] lg:h-[430px]"
                  />
                </figure>
                <p className="mb-4 text-[11px] uppercase tracking-[0.22em]">
                  Let’s connect
                </p>
                <div className="flex items-center gap-3">
                  <SocialLink
                    href="https://www.linkedin.com/in/fatimih-maddela-54a2113a7/"
                    label="LinkedIn"
                    type="linkedin"
                  />
                  <SocialLink
                    href="mailto:fpmaddela30@gmail.com"
                    label="Email"
                    type="email"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="bg-[#655A7C] px-5 py-20 text-[#FDF1E2] md:px-10 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-12 flex items-end justify-between border-b border-[#FDF1E2]/25 pb-5 md:mb-16">
              <h2 className="font-display text-5xl leading-none md:text-[68px]">
                Selected work
              </h2>
            </div>

            <div className="space-y-7 md:space-y-10">
              {projects.map((project) => (
                <article key={project.title} className="project-card group">
                  <div className="project-copy">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.18em]">
                        {project.category}
                      </span>
                      <span className="font-display text-xl text-[#AB92BF]">
                        {project.number}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-[clamp(44px,6vw,82px)] leading-[0.92] tracking-[-0.035em]">
                        {project.title}
                      </h3>
                      <p className="mt-5 max-w-[480px] text-[15px] leading-[1.55] text-[#FDF1E2]/75 md:text-[17px]">
                        {project.description}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="flex w-fit items-center gap-3 text-[11px] uppercase tracking-[0.18em]"
                    >
                      View case study
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FDF1E2]/30 transition-transform duration-300 group-hover:rotate-45">
                        <Arrow />
                      </span>
                    </a>
                  </div>
                  <ProjectArt color={project.color} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="bg-[#AB92BF] px-5 py-20 text-[#655A7C] md:px-10 md:py-28"
        >
          <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-[1fr_1.25fr] md:items-end">
            <div>
              <p className="mb-5 text-[11px] uppercase tracking-[0.22em]">
                A little about me
              </p>
              <h2 className="font-display text-[clamp(64px,8vw,118px)] leading-[0.82] tracking-[-0.05em]">
                Curious by nature, considered by design.
              </h2>
            </div>
            <div className="md:pb-2 lg:pl-20">
              <p className="max-w-[600px] text-[19px] leading-[1.55] md:text-[24px]">
                I'm a UI/UX Designer and Information Technology graduate
                interested in creating thoughtful, user-centered digital
                experiences. With hands-on experience in UI design, frontend
                development, and AI-powered products, I enjoy exploring the
                space where design and technology meet.
              </p>
            </div>
          </div>
        </section>

        <footer
          id="contact"
          className="bg-[#FDF1E2] px-5 pb-8 pt-20 md:px-10 md:pt-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <p className="mb-5 text-[11px] uppercase tracking-[0.22em]">
              Have a project in mind?
            </p>
            <a
              href="mailto:fpmaddela30@gmail.com"
              className="group flex items-end justify-between border-b border-[#655A7C]/30 pb-5"
            >
              <span className="font-display text-[clamp(48px,9vw,130px)] leading-none tracking-[-0.055em]">
                Let’s talk.
              </span>
            </a>

            <div className="grid gap-8 py-8 text-[12px] md:grid-cols-3">
              <p>© 2026 Fatimih Maddela</p>
              <div className="flex gap-6 md:justify-center">
                <a
                  className="nav-link"
                  target="_blank"
                  href="https://www.linkedin.com/in/fatimih-maddela-54a2113a7/"
                >
                  LinkedIn
                </a>
                <a className="nav-link" href="mailto:fpmaddela30@gmail.com">
                  Email
                </a>
              </div>
              <a className="nav-link md:text-right" href="#top">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
