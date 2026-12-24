
import emailjs from "@emailjs/browser";
import { useState } from "react";
import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  contactEmail,
  contactPhone,
  githubProfileUrl,
  linkedinProfileUrl,
} from "../common/siteContact";

const profiles = [
  { name: "GitHub", href: githubProfileUrl, Icon: Github },
  { name: "LinkedIn", href: linkedinProfileUrl, Icon: Linkedin },
].filter(({ href }) => href);

const fieldClass =
  "w-full rounded-xl border border-cyan-100/25 bg-slate-950/30 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:bg-slate-950/45 focus:ring-2 focus:ring-cyan-300/15";

// Smooth mouse-responsive glass tilt
function useGlassTilt() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
  });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return {
    rotateX,
    rotateY,
    handleMouseMove,
    handleMouseLeave,
  };
}

// Animated light inside glass cards
function AuroraLights() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
      <motion.div
        className="absolute -left-1/3 -top-1/3 h-72 w-72 rounded-full bg-cyan-400/15 blur-[85px]"
        animate={{
          x: [0, 100, 35, 0],
          y: [0, 45, 100, 0],
          scale: [1, 1.25, 0.9, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-1/3 -right-1/3 h-80 w-80 rounded-full bg-purple-500/15 blur-[90px]"
        animate={{
          x: [0, -90, -30, 0],
          y: [0, -65, -110, 0],
          scale: [1, 0.85, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "linear-gradient(120deg, transparent 20%, rgba(103,232,249,0.07) 42%, rgba(167,139,250,0.08) 55%, transparent 75%)",
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Traveling light streak */}
      <motion.div
        className="absolute -left-1/2 top-0 h-full w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-cyan-200/[0.08] to-transparent"
        animate={{
          x: ["-20%", "450%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "easeInOut",
        }}
      />

      {/* Subtle glass border */}
      <div className="absolute inset-0 rounded-[inherit] border border-cyan-200/15" />
    </div>
  );
}

const fieldVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  const asideTilt = useGlassTilt();
  const formTilt = useGlassTilt();

  // Send contact form message through EmailJS
  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setIsSending(true);
    setStatus(null);

    const values = Object.fromEntries(
      new FormData(form).entries()
    );

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          subject: values.subject,
          message: values.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      form.reset();

      setStatus({
        type: "success",
        message: "Your message was sent successfully!",
      });
    } catch (error) {
      console.error("EmailJS delivery failed:", error);

      setStatus({
        type: "error",
        message: "Your message was not sent. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-24 overflow-hidden px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Background atmosphere */}
      <motion.div
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]"
        animate={{
          x: [0, 45, 0],
          y: [0, 35, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="pointer-events-none absolute -right-20 bottom-8 h-80 w-80 rounded-full bg-purple-500/10 blur-[130px]"
        animate={{
          x: [0, -45, 0],
          y: [0, -35, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading: Aurora Light Reveal */}
        <motion.header
          className="mx-auto mb-12 max-w-3xl text-center"
          initial={{
            opacity: 0,
            filter: "blur(12px)",
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-cyan-300">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Let&apos;s{" "}
            <span className="relative inline-block overflow-hidden text-cyan-200">
              Work Together

              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
                animate={{
                  x: ["0%", "500%"],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 4,
                  ease: "easeInOut",
                }}
              />
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300/80 sm:text-base">
            Have a project in mind or looking for a developer? Send a message
            and I&apos;ll be happy to discuss how we can work together.
          </p>
        </motion.header>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Details: Aurora Glass Card */}
          <motion.aside
            className="holographic-card group relative isolate overflow-hidden p-6 sm:p-8 lg:p-10"
            style={{
              rotateX: asideTilt.rotateX,
              rotateY: asideTilt.rotateY,
              transformPerspective: 1100,
            }}
            onMouseMove={asideTilt.handleMouseMove}
            onMouseLeave={asideTilt.handleMouseLeave}
            initial={{
              opacity: 0,
              y: 35,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <AuroraLights />

            <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.07),transparent_40%,transparent_70%,rgba(103,232,249,0.06))]" />

            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white">
                Contact details
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300/80">
                Use the contact options below to reach out.
              </p>

              <div className="mt-8 space-y-5 text-sm text-slate-200/85">
                {contactEmail && (
                  <a
                    className="flex items-center gap-3 transition-colors hover:text-cyan-200"
                    href={`mailto:${contactEmail}`}
                  >
                    <Mail size={18} className="shrink-0 text-cyan-300" />
                    {contactEmail}
                  </a>
                )}

                {contactPhone && (
                  <a
                    className="flex items-center gap-3 transition-colors hover:text-cyan-200"
                    href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`}
                  >
                    <Phone size={18} className="shrink-0 text-cyan-300" />
                    {contactPhone}
                  </a>
                )}

                <p className="flex items-center gap-3">
                  <MapPin size={18} className="shrink-0 text-cyan-300" />
                 Bahawalpur, Pakistan
                </p>
              </div>

              <div className="mt-8 border-t border-cyan-100/15 pt-6">
                <h4 className="text-sm font-semibold text-cyan-100">
                  Professional profiles
                </h4>

                {profiles.length > 0 ? (
                  <motion.div
                    className="mt-4 flex flex-wrap gap-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          staggerChildren: 0.15,
                        },
                      },
                    }}
                  >
                    {profiles.map(({ name, href, Icon }) => (
                      <motion.a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${name} profile in a new tab`}
                        variants={fieldVariants}
                        whileHover={{
                          y: -4,
                          scale: 1.03,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/25 bg-cyan-300/[0.06] px-4 py-3 text-sm text-cyan-100/90 transition duration-200 hover:border-cyan-200/60 hover:bg-cyan-300/15 hover:shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                      >
                        <Icon size={18} aria-hidden="true" />
                        {name}
                        <ExternalLink size={14} aria-hidden="true" />
                      </motion.a>
                    ))}
                  </motion.div>
                ) : (
                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    GitHub and LinkedIn links are unavailable because their
                    profile URLs are not configured in this project.
                  </p>
                )}
              </div>
            </div>
          </motion.aside>

          {/* Contact Form: Aurora Glass + Moving Border */}
          <motion.form
            className="holographic-card contact-form group relative isolate overflow-hidden p-6 sm:p-8 lg:p-10"
            onSubmit={handleSubmit}
            style={{
              rotateX: formTilt.rotateX,
              rotateY: formTilt.rotateY,
              transformPerspective: 1100,
            }}
            onMouseMove={formTilt.handleMouseMove}
            onMouseLeave={formTilt.handleMouseLeave}
            initial={{
              opacity: 0,
              y: 35,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <AuroraLights />

            {/* Traveling border light */}
            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_14px_rgba(103,232,249,0.8)]"
              animate={{
                x: ["-100%", "400%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "linear",
              }}
            />

            <div className="relative z-10">
              <motion.div
                className="grid gap-5 sm:grid-cols-2"
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.12,
                      delayChildren: 0.25,
                    },
                  },
                }}
              >
                <motion.label
                  variants={fieldVariants}
                  className="grid gap-2 text-sm font-medium text-slate-200"
                >
                  Full Name

                  <input
                    className={fieldClass}
                    name="name"
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    required
                    placeholder="Your name"
                  />
                </motion.label>

                <motion.label
                  variants={fieldVariants}
                  className="grid gap-2 text-sm font-medium text-slate-200"
                >
                  Email Address

                  <input
                    className={fieldClass}
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    placeholder="you@example.com"
                  />
                </motion.label>
              </motion.div>

              <motion.label
                className="mt-5 grid gap-2 text-sm font-medium text-slate-200"
                variants={fieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  delay: 0.15,
                }}
              >
                Subject

                <input
                  className={fieldClass}
                  name="subject"
                  type="text"
                  minLength={3}
                  maxLength={120}
                  required
                  placeholder="What would you like to discuss?"
                />
              </motion.label>

              <motion.label
                className="mt-5 grid gap-2 text-sm font-medium text-slate-200"
                variants={fieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  delay: 0.25,
                }}
              >
                Message

                <textarea
                  className={`${fieldClass} min-h-36 resize-y`}
                  name="message"
                  minLength={10}
                  maxLength={4000}
                  required
                  placeholder="Tell me a little about your project..."
                />
              </motion.label>

              <motion.div
                className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                }}
              >
                <motion.button
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-cyan-200/40 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.12)] transition duration-200 hover:-translate-y-0.5 hover:border-cyan-100/75 hover:bg-cyan-300/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 disabled:cursor-wait disabled:opacity-60"
                  type="submit"
                  disabled={isSending}
                  whileHover={{
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                >
                  <Send size={16} aria-hidden="true" />
                  {isSending ? "Sending..." : "Send Message"}
                </motion.button>
              </motion.div>

              {status && (
                <p
                  className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-100"
                      : status.type === "info"
                        ? "border-cyan-200/30 bg-cyan-300/10 text-cyan-100"
                        : "border-amber-300/30 bg-amber-300/10 text-amber-100"
                  }`}
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {status.message}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
