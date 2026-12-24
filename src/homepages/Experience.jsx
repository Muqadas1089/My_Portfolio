
import { BriefcaseBusiness, GraduationCap, Monitor } from "lucide-react";
import { motion } from "framer-motion";

const experience = [
  {
    icon: GraduationCap,
    title: "Software Engineering",
    role: "Final-Year Student",
    organization: "The Islamia University of Bahawalpur",
    accent: "cyan",
  },
  {
    icon: BriefcaseBusiness,
    title: "Full Stack Developer",
    role: "Code's Thinker",
    organization: "3+ Years",
    description:
      "Developing and maintaining modern web applications, building responsive frontend interfaces, implementing backend functionality, integrating APIs and working with databases.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "API Integration",
    ],
    accent: "purple",
  },
];

export default function Experience() {
  // Reduced Motion is temporarily disabled for animation testing.
  const prefersReducedMotion = false;

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden px-6 py-24 scroll-mt-20 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.header
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 18, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-sm font-semibold tracking-[5px] text-cyan-300">
            MY JOURNEY
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Experience <span className="text-cyan-200">& Education</span>
          </h2>
        </motion.header>

        {/* Experience Cards */}
        <div className="relative grid gap-5 md:grid-cols-2">
          {experience.map(({ icon: Icon, ...item }, index) => (
            <motion.article
              key={item.title}
              className="holographic-card p-6 sm:p-8"
              initial={{
                opacity: 0,
                x: index === 0 ? -80 : 80,
                scale: 0.98,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.11),transparent_38%,transparent_72%,rgba(103,232,249,0.08))]" />

              <div className="relative z-10 flex items-start gap-5">
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border ${
                    item.accent === "cyan"
                      ? "border-cyan-200/40 bg-cyan-300/10 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.2)]"
                      : "border-purple-200/40 bg-purple-300/10 text-purple-100 shadow-[0_0_18px_rgba(192,132,252,0.2)]"
                  }`}
                >
                  <Icon size={23} aria-hidden="true" />
                </span>

                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-cyan-100/70">
                    {item.accent === "cyan" ? "EDUCATION" : "DEVELOPMENT"}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-medium text-slate-100">
                    {item.role}
                  </p>

                  <p className="mt-1 text-sm text-cyan-100/80">
                    {item.organization}
                  </p>

                  {item.description && (
                    <>
                      <p className="mt-4 text-sm leading-6 text-slate-300/85">
                        {item.description}
                      </p>

                      <ul
                        className="mt-4 flex flex-wrap gap-2"
                        aria-label="Relevant technologies"
                      >
                        {item.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-full border border-cyan-100/20 bg-cyan-300/[0.06] px-3 py-1 text-xs text-cyan-100/85"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Message */}
        <motion.div
          className="holographic-card mt-6 flex items-center justify-center gap-3 px-5 py-4 text-center text-sm text-slate-200/85"
          initial={{ opacity: 0, y: 16, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Monitor
            size={18}
            className="shrink-0 text-cyan-200"
            aria-hidden="true"
          />

          Building modern web applications and digital solutions.
        </motion.div>
      </div>
    </section>
  );
}
