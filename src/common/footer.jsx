
import React from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";
import {
  contactEmail,
  contactPhone,
  githubProfileUrl,
  linkedinProfileUrl,
} from "./siteContact";

const Footer = () => {
  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  const socials = [
    { icon: Github, link: githubProfileUrl, label: "GitHub" },
    { icon: Linkedin, link: linkedinProfileUrl, label: "LinkedIn" },
  ].filter(({ link }) => link);

  return (
    <footer id="footer" className="relative overflow-hidden border-t border-cyan-300/25 bg-[linear-gradient(135deg,rgba(100,210,255,0.08),rgba(5,20,40,0.18)_50%,rgba(80,150,200,0.06))] px-6 pt-16 pb-8 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-xl">

      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04),transparent_35%,transparent_75%,rgba(34,211,238,0.05))]" />

      <div className="relative mx-auto max-w-7xl">

        <div className="grid grid-cols-1 gap-12 border-b border-cyan-100/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-3xl font-bold text-white [text-shadow:0_0_15px_rgba(34,211,238,0.35)]">
              MU<span className="text-cyan-300">.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300/75">
              I'm a Full Stack Developer passionate about creating
              modern, interactive and user-friendly digital experiences.
            </p>

            {socials.length > 0 && (
              <div className="mt-6 flex gap-3">
                {socials.map(({ icon: Icon, link, label }) => (
                  <a
                    key={label}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${label} profile in a new tab`}
                    className="rounded-xl border border-cyan-200/25 bg-cyan-300/[0.06] p-3 text-cyan-100/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-cyan-300/15 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                  >
                    <Icon size={19} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-cyan-100 [text-shadow:0_0_12px_rgba(34,211,238,0.3)]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {links.map(([name, href]) => (
                <li key={name}>
                  <a
                    href={href}
                    className="text-sm text-slate-300/70 transition hover:pl-2 hover:text-cyan-300"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-cyan-100 [text-shadow:0_0_12px_rgba(34,211,238,0.3)]">
              Contact Info
            </h3>

            <div className="space-y-5 text-sm text-slate-300/75">

              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 transition hover:text-cyan-300"
                >
                  <Mail size={19} className="text-cyan-300" />
                  {contactEmail}
                </a>
              )}

              {contactPhone && (
                <a
                  href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-3 transition hover:text-cyan-300"
                >
                  <Phone size={19} className="text-cyan-300" />
                  {contactPhone}
                </a>
              )}

              <div className="flex items-center gap-3">
                <MapPin size={19} className="text-cyan-300" />
                Bahawalpur, Pakistan
              </div>

            </div>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-cyan-100 [text-shadow:0_0_12px_rgba(34,211,238,0.3)]">
              Let's Connect
            </h3>

            <p className="text-sm leading-7 text-slate-300/75">
              Have a project in mind or want to collaborate?
              Feel free to reach out!
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-300/40 bg-cyan-300/10 px-5 py-3 text-sm font-medium text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.1)] backdrop-blur-xl transition hover:border-cyan-300 hover:bg-cyan-300/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center md:flex-row">

          <p className="text-sm text-slate-300/50">
            © {new Date().getFullYear()} Muqadas. All Rights Reserved.
          </p>

          <p className="text-sm text-slate-300/50">
            Designed & Developed with
            <span className="mx-1 text-cyan-300">♥</span>
            by Muqadas
          </p>

          <a
            href="#home"
            className="rounded-full border border-cyan-300/30 bg-cyan-300/[0.06] p-3 text-cyan-200 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-300/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
          >
            <ArrowUp size={19} />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
