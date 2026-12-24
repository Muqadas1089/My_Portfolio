
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Lightbulb,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const About = () => {
  const prefersReducedMotion = false;

  // Different directions for different cards
  const revealProps = (
    direction = "bottom",
    delay = 0,
    amount = 0.18
  ) => {
    if (prefersReducedMotion) return {};

    const directions = {
      left: { x: -90, y: 0, rotateY: -12 },
      right: { x: 90, y: 0, rotateY: 12 },
      top: { x: 0, y: -70, rotateX: 10 },
      bottom: { x: 0, y: 70, rotateX: -10 },
    };

    return {
      initial: {
        opacity: 0,
        ...directions[direction],
        scale: 0.94,
      },
      whileInView: {
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
      },
      viewport: {
        once: true,
        amount,
      },
      transition: {
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    };
  };

  const technologies = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Next.js",
  ];

  const highlights = [
    {
      icon: Code2,
      title: "Frontend Development",
      description:
        "Creating modern, responsive and interactive user interfaces.",
      color: "text-cyan-200",
      glow: "rgba(34,211,238,0.35)",
    },
    {
      icon: Database,
      title: "Backend Development",
      description:
        "Building APIs, database systems and scalable applications.",
      color: "text-purple-200",
      glow: "rgba(192,132,252,0.35)",
    },
    {
      icon: Lightbulb,
      title: "Creative Solutions",
      description:
        "Turning ideas into practical and user-friendly digital products.",
      color: "text-amber-200",
      glow: "rgba(251,191,36,0.35)",
    },
  ];

  const glassCard = "holographic-card";

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute left-0 top-32 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          {...revealProps("top", 0, 0.3)}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[5px] text-cyan-300">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Me.
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Main About Card - From Left */}
          <motion.div
            {...revealProps("left", 0.05, 0.15)}
            className={`${glassCard} p-7 sm:p-10`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(103,232,249,0.12),transparent_45%)]" />

            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 backdrop-blur-xl">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,1)]" />

                <span className="text-sm font-semibold tracking-widest text-cyan-200">
                  WHO I AM
                </span>
              </div>

              <h3 className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
                Passionate About
                <span className="block text-cyan-200 [text-shadow:0_0_15px_rgba(34,211,238,0.45)]">
                  Building Digital Experiences
                </span>
              </h3>

              <p className="mt-6 text-base font-medium leading-8 text-slate-200/85">
                I'm Muqadas Umar, a final-year Software Engineering student
                and Full Stack Developer passionate about technology,
                creativity and problem-solving.
              </p>

              <p className="mt-4 text-base font-medium leading-8 text-slate-200/85">
                I enjoy transforming ideas into modern web applications.
                My focus is on creating clean interfaces, responsive
                experiences and functional backend systems. I'm always
                exploring new technologies and improving my development skills.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-200/20 bg-cyan-300/[0.07] px-3 py-2 text-sm font-medium text-cyan-100/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-300/15 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-9 inline-flex items-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/10 px-6 py-3 text-sm font-semibold text-cyan-100 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-cyan-300/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]"
              >
                Let's Work Together
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right Side Cards */}
          <div className="relative space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  number: "3+",
                  label: "Years Experience",
                  color: "text-cyan-200",
                },
                {
                  number: "20+",
                  label: "Projects",
                  color: "text-purple-200",
                },
                {
                  number: "100%",
                  label: "Dedication",
                  color: "text-amber-200",
                },
              ].map((stat, index) => (
                <motion.div
                  {...revealProps("top", index * 0.12, 0.15)}
                  key={stat.label}
                  className={`${glassCard} p-5 text-center`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-cyan-300/[0.04]" />

                  <div className="relative z-10">
                    <h3 className={`text-3xl font-black ${stat.color}`}>
                      {stat.number}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-slate-100">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Learning Card - From Right */}
            <motion.div
              {...revealProps("right", 0.15, 0.15)}
              className={`${glassCard} flex items-center gap-4 p-5`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(110,231,183,0.07),transparent_55%)]" />

              <div className="relative z-10 flex w-full items-center gap-4">
                <div className="rounded-xl border border-emerald-300/40 bg-emerald-300/15 p-3 text-emerald-100 shadow-[0_0_18px_rgba(110,231,183,0.16)]">
                  <Rocket size={23} />
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    Always Learning & Growing
                  </h4>

                  <p className="mt-1 text-sm font-medium text-slate-100">
                    Exploring new ideas and building better solutions.
                  </p>
                </div>

                <span className="ml-auto h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)]" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            const directions = ["left", "bottom", "right"];

            return (
              <motion.div
                {...revealProps(directions[index], index * 0.12, 0.12)}
                key={item.title}
                className={`${glassCard} group p-6`}
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 blur-[55px]"
                  style={{ backgroundColor: item.glow }}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-cyan-300/[0.05]" />

                <div className="relative z-10">
                  <div
                    className={`mb-5 inline-flex rounded-xl border border-white/10 bg-white/[0.05] p-3 ${item.color}`}
                    style={{
                      boxShadow: `0 0 25px ${item.glow}`,
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-base font-medium leading-7 text-slate-100">
                    {item.description}
                  </p>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-300/40 via-purple-300/20 to-transparent" />

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[3px] text-cyan-200/80">
                      WHAT I DO
                    </span>

                    <ArrowUpRight
                      size={17}
                      className={`${item.color} transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
