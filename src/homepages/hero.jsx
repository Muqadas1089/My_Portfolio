
import React, { useLayoutEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import character from "../assets/new.png";

gsap.registerPlugin(ScrollTrigger);

const HologramShine = () => (
  <div className="hero-card-shine pointer-events-none absolute -inset-y-10 left-0 z-[5] w-12 rotate-[20deg] bg-gradient-to-r from-transparent via-white/50 to-transparent blur-[3px]" />
);

const Hero = () => {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const sceneRef = useRef(null);
  const isHeroInView = useInView(sectionRef, { margin: "100px 0px" });
  const prefersReducedMotion = useReducedMotion();
  const animateAmbientMotion = isHeroInView && !prefersReducedMotion;

  const hologramCard =
    "absolute z-20 overflow-hidden rounded-xl border border-cyan-100/40 bg-[linear-gradient(135deg,rgba(130,220,255,0.16),rgba(10,30,48,0.32)_45%,rgba(100,190,220,0.10))] p-4 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),inset_0_-1px_1px_rgba(103,232,249,0.2),0_0_18px_rgba(103,232,249,0.16),0_12px_35px_rgba(0,0,0,0.25)] before:pointer-events-none before:absolute before:inset-0 before:rounded-xl before:bg-[linear-gradient(120deg,rgba(255,255,255,0.16),transparent_35%,transparent_70%,rgba(103,232,249,0.1))] before:content-['']";

  const labelStyle =
    "relative z-10 text-xs tracking-wide text-cyan-100/80";

  const headingBase = "relative z-10 mt-2 font-bold";

  const descriptionStyle =
    "relative z-10 mt-1 text-xs text-cyan-50/80";

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        {
          y: 45,
          rotateY: 5,
        },
        {
          y: -20,
          rotateY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        sceneRef.current,
        {
          y: 70,
          rotateX: 8,
          rotateY: -10,
          scale: 0.94,
        },
        {
          y: -30,
          rotateX: -3,
          rotateY: 5,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">

        {/* LEFT CONTENT */}

        <div
          ref={leftRef}
          className="relative z-20 text-center lg:text-left"
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: 10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 backdrop-blur-xl">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              <span className="text-xs tracking-[3px] text-cyan-200">
                CREATIVE DEVELOPER
              </span>
            </div>

            <p className="text-base tracking-[5px] text-slate-300">
              HELLO, I'M
            </p>

            <h1 className="mt-4 text-5xl font-black leading-tight text-white sm:text-6xl xl:text-7xl">
              Muqadas
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Umar.
              </span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold text-cyan-200 sm:text-2xl">
              Full Stack Developer
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-slate-300 sm:text-base lg:mx-0">
              I transform creative ideas into immersive digital
              experiences. Building modern, interactive and
              innovative web applications with passion.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-5 lg:justify-start">
              <a
                href="#projects"
                className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 font-bold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.25)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
              >
                Explore My Work ↗
              </a>

              <a
                href="#contact"
                className="rounded-xl border border-cyan-300/40 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-cyan-400/10"
              >
                Let's Connect
              </a>
            </div>

            <div className="mt-10 flex justify-center gap-8 lg:justify-start">
              <div>
                <h3 className="text-2xl font-bold text-cyan-300">3+</h3>
                <p className="mt-1 text-xs text-slate-300">
                  Years Experience
                </p>
              </div>

              <div className="h-12 w-px bg-white/20" />

              <div>
                <h3 className="text-2xl font-bold text-cyan-300">10+</h3>
                <p className="mt-1 text-xs text-slate-300">Projects</p>
              </div>

              <div className="h-12 w-px bg-white/20" />

              <div>
                <h3 className="text-2xl font-bold text-cyan-300">100%</h3>
                <p className="mt-1 text-xs text-slate-300">Dedication</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT 3D ENVIRONMENT */}

        <div
          ref={sceneRef}
          className="relative mx-auto flex h-[620px] w-full max-w-[650px] items-center justify-center"
          style={{
            perspective: "1200px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Background Glow */}

          <motion.div
            animate={
              animateAmbientMotion
                ? { scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }
                : { scale: 1, opacity: 0.4 }
            }
            transition={
              animateAmbientMotion
                ? { duration: 5, repeat: Infinity }
                : { duration: 0 }
            }
            className="absolute h-[380px] w-[380px] rounded-full bg-cyan-500/20 blur-[110px]"
          />

          {/* Character Image */}

          <motion.img
            initial={{ opacity: 0, scale: 0.75, y: 40 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: animateAmbientMotion ? [0, -10, 0] : 0,
            }}
            transition={{
              opacity: { duration: 1.2 },
              scale: {
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
              },
              y: {
                duration: 5,
                repeat: animateAmbientMotion ? Infinity : 0,
                ease: "easeInOut",
              },
            }}
            src={character}
            alt="Muqadas 3D Developer Character"
            className="relative z-10 h-[480px] w-auto max-w-full object-contain drop-shadow-[0_15px_35px_rgba(34,211,238,0.3)]"
            style={{
              transformStyle: "preserve-3d",
            }}
          />

          {/* SaaS Development Card */}

          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: -35 }}
            animate={{
              opacity: 1,
              x: 0,
              rotateY: -12,
              y: 0,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 0.6 },
              x: {
                duration: 1.4,
                delay: 0.6,
                ease: [0.22, 1, 0.36, 1],
              },
              rotateY: { duration: 1.4, delay: 0.6 },
            }}
            className={hologramCard + " right-0 top-16"}
          >
            <HologramShine />
            <p className={labelStyle}>WHAT I BUILD</p>
            <h3 className={`${headingBase} text-cyan-200 [text-shadow:0_0_6px_rgba(34,211,238,0.9),0_0_16px_rgba(34,211,238,0.7),0_0_28px_rgba(34,211,238,0.45)]`}>
              SaaS Development
            </h3>
            <p className={descriptionStyle}>Scalable Web Applications</p>
          </motion.div>

          {/* Business Growth Card */}

          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: 35 }}
            animate={{
              opacity: 1,
              x: 0,
              rotateY: 12,
              y: 0,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 0.9 },
              x: {
                duration: 1.4,
                delay: 0.9,
                ease: [0.22, 1, 0.36, 1],
              },
              rotateY: { duration: 1.4, delay: 0.9 },
            }}
            className={hologramCard + " bottom-28 left-0"}
          >
            <HologramShine />
            <p className={labelStyle}>MY APPROACH</p>
            <h3 className={`${headingBase} text-blue-200 [text-shadow:0_0_6px_rgba(96,165,250,0.9),0_0_16px_rgba(59,130,246,0.8),0_0_28px_rgba(59,130,246,0.5)]`}>
              Business Growth
            </h3>
            <p className={descriptionStyle}>Digital Solutions That Scale</p>
          </motion.div>

          {/* Web Development Card */}

          <motion.div
            initial={{ opacity: 0, y: 50, rotateY: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              rotateY: 12,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 1 },
              rotateY: { duration: 1.4, delay: 1 },
            }}
            className={hologramCard + " left-4 top-0"}
          >
            <HologramShine />
            <p className={labelStyle}>DIGITAL SOLUTIONS</p>
            <h3 className={`${headingBase} text-purple-200 [text-shadow:0_0_6px_rgba(216,180,254,0.9),0_0_16px_rgba(168,85,247,0.8),0_0_28px_rgba(168,85,247,0.5)]`}>
              Web Development
            </h3>
            <p className={descriptionStyle}>Modern & Responsive</p>
          </motion.div>

          {/* UI/UX Design Card */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 1.2 },
              x: {
                duration: 1.4,
                delay: 1.2,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            className={hologramCard + " right-2 bottom-4"}
          >
            <HologramShine />
            <p className={labelStyle}>DESIGN EXPERIENCE</p>
            <h3 className={`${headingBase} text-pink-200 [text-shadow:0_0_6px_rgba(249,168,212,0.9),0_0_16px_rgba(236,72,153,0.8),0_0_28px_rgba(236,72,153,0.5)]`}>
              UI / UX Design
            </h3>
            <p className={descriptionStyle}>Beautiful Interfaces</p>
          </motion.div>

          {/* Backend Development Card */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 1.4 },
              x: {
                duration: 1.4,
                delay: 1.4,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            className={hologramCard + " left-0 top-48"}
          >
            <HologramShine />
            <p className={labelStyle}>POWERED BY</p>
            <h3 className={`${headingBase} text-emerald-200 [text-shadow:0_0_6px_rgba(110,231,183,0.9),0_0_16px_rgba(16,185,129,0.8),0_0_28px_rgba(16,185,129,0.5)]`}>
              Backend Systems
            </h3>
            <p className={descriptionStyle}>APIs & Databases</p>
          </motion.div>

          {/* E-Commerce Card */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 1.6 },
              x: {
                duration: 1.4,
                delay: 1.6,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            className={hologramCard + " right-0 top-64"}
          >
            <HologramShine />
            <p className={labelStyle}>ONLINE BUSINESS</p>
            <h3 className={`${headingBase} text-amber-200 [text-shadow:0_0_6px_rgba(253,230,138,0.9),0_0_16px_rgba(245,158,11,0.8),0_0_28px_rgba(245,158,11,0.5)]`}>
              E-Commerce
            </h3>
            <p className={descriptionStyle}>Smart Shopping Solutions</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
