
import { ExternalLink, Link2Off, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import "./Projects.css";

import image from "../assets/Al hafiz.png";
import codesthinker from "../assets/code.png";
import akoya from "../assets/akoya.png";
import aklipse from "../assets/aklipse.png";
import lostfound from "../assets/lost&found.png";
import airport from "../assets/Airport.png";
import global from "../assets/global.png";

const projects = [
  {
    title: "Custom Ice Cream E-Commerce Website",
    description:
      "A customized ice cream online shopping platform where customers can explore flavors, customize their ice cream orders and purchase products online.",
    deploymentUrl: "https://website-for-ice-cream-dlir.vercel.app/",
    screenshot: "/images/projects/ice-cream.jpg",
  },
  {
    title: "Velora Modern Outerwear",
    description:
      "A fashion e-commerce storefront for modern outerwear, with a product-focused shopping experience.",
    deploymentUrl: "https://velora-modern-outerwear-bolv.vercel.app/",
    screenshot: "/images/projects/velora-outerwear.jpg",
  },
  {
    title: "Online Quran Teaching Website",
    description:
      "An online Quran teaching platform designed to make Quran learning accessible through a user-friendly website.",
    deploymentUrl:
      "https://intern-project-git-main-engineer1090.vercel.app/",
    screenshot: image,
    accessRestricted: true,
  },
  {
    title: "Educational Website",
    description:
      "An educational platform designed to provide an organized and user-friendly learning experience.",
    deploymentUrl:
      "https://codes-thinker1089-git-main-engineer1090.vercel.app/",
    screenshot: codesthinker,
    accessRestricted: true,
  },
  {
    title: "Akoya Cleaning & Laundry Service Website",
    description:
      "A professional cleaning and laundry service website where customers can explore services, learn about the business and request cleaning or washing services.",
    deploymentUrl: "https://akoya-deluxe-cleaning.vercel.app/",
    screenshot: akoya,
  },
  {
    title: "Eclipse Magazine Website",
    description:
      "A digital magazine featuring fashion stories, editorial content and a visual browsing experience.",
    deploymentUrl: "https://eclipse-magazine.vercel.app/",
    screenshot: aklipse,
  },
  {
    title: "GlobalCoinX",
    description:
      "A modern, responsive cryptocurrency platform with a user-friendly interface and a dedicated Admin Dashboard for efficient platform management and monitoring.",
    deploymentUrl: "https://global-coin-x-j1he.vercel.app/",
    screenshot: global,
    screenshotUnavailableReason: "Project preview image not added yet.",
  },
  {
    title: "Apple Store",
    description:
      "An Apple product storefront featuring MacBooks, iPhones, accessories and a shopping cart.",
    deploymentUrl: "https://apple-store-ochre-five.vercel.app/",
    screenshot: "/images/projects/apple-store.jpg",
  },
  {
    title: "Smart Find and Lost Network",
    description:
      "An AI-powered Lost and Found Recovery Network that helps users report, search and recover lost items through a smart and user-friendly platform.",
    deploymentUrl: "https://muqadas.sadiqtech.dev/",
    screenshot: lostfound,
    screenshotUnavailableReason: "Project preview image not added yet.",
  },
  {
    title: "Smart Airport Management System",
    description:
      "A modern airport management system designed to streamline airport operations, manage flight information, provide booking assistance, baggage information and airport guidance through an interactive and user-friendly platform.",
    deploymentUrl: null,
    screenshot: airport,
    screenshotUnavailableReason: "Project preview image not added yet.",
  },
];

function ProjectPreview({ project }) {
  if (project.screenshot) {
    return (
      <img
        className="project-preview-image"
        src={project.screenshot}
        alt={`${project.title} project screenshot`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className="project-preview project-preview--missing" role="note">
      <LockKeyhole size={24} aria-hidden="true" />
      <span>
        {project.screenshotUnavailableReason || "Actual screenshot unavailable"}
      </span>
    </div>
  );
}

// Animation according to card position
function getCardAnimation(index) {
  // First row: 3D flip from left to right
  if (index < 3) {
    return {
      initial: {
        opacity: 0,
        x: -60,
        rotateY: -85,
        transformPerspective: 1000,
        transformOrigin: "left center",
        scale: 0.9,
      },
      whileInView: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
      },
    };
  }

  // Remaining rows: direction according to column position
  const column = index % 3;

  if (column === 0) {
    return {
      initial: {
        opacity: 0,
        x: -100,
        rotateY: -12,
        scale: 0.94,
      },
      whileInView: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
      },
    };
  }

  if (column === 2) {
    return {
      initial: {
        opacity: 0,
        x: 100,
        rotateY: 12,
        scale: 0.94,
      },
      whileInView: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
      },
    };
  }

  return {
    initial: {
      opacity: 0,
      y: 100,
      rotateX: -12,
      scale: 0.94,
    },
    whileInView: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
    },
  };
}

function ProjectCard({ project, index, prefersReducedMotion }) {
  const animation = getCardAnimation(index);

  const revealProps = prefersReducedMotion
    ? {}
    : {
        ...animation,
        viewport: {
          once: true,
          amount: 0.16,
        },
        transition: {
          duration: 0.8,
          delay: (index % 3) * 0.12,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  const contents = (
    <>
      <ProjectPreview project={project} />

      <div className="project-card-content">
        <div className="project-card-meta">
          <span>PROJECT {String(index + 1).padStart(2, "0")}</span>

          {project.accessRestricted ? (
            <span className="project-status">Access restricted</span>
          ) : project.deploymentUrl ? (
            <span className="project-status project-status--available">
              Live
            </span>
          ) : (
            <span className="project-status">
              <Link2Off size={13} aria-hidden="true" />
              URL needed
            </span>
          )}
        </div>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {project.technologies?.length > 0 && (
          <ul
            className="project-tags"
            aria-label={`${project.title} project technologies`}
          >
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}

        <span className="project-card-action">
          {project.deploymentUrl ? (
            <>
              {project.accessRestricted
                ? "Live Demo (sign-in required)"
                : "Live Demo"}
              <ExternalLink size={16} aria-hidden="true" />
            </>
          ) : (
            <>
              Deployment URL required
              <Link2Off size={15} aria-hidden="true" />
            </>
          )}
        </span>
      </div>
    </>
  );

  if (project.deploymentUrl) {
    return (
      <motion.a
        {...revealProps}
        className="project-card holographic-card"
        href={project.deploymentUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} in a new tab`}
      >
        {contents}
      </motion.a>
    );
  }

  return (
    <motion.article
      {...revealProps}
      className="project-card holographic-card"
    >
      {contents}
    </motion.article>
  );
}

export default function Projects() {
  const prefersReducedMotion = false;

  const headingRevealProps = prefersReducedMotion
    ? {}
    : {
        initial: {
          opacity: 0,
          y: 35,
          scale: 0.96,
        },
        whileInView: {
          opacity: 1,
          y: 0,
          scale: 1,
        },
        viewport: {
          once: true,
          amount: 0.3,
        },
        transition: {
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-content">
        <motion.header
          {...headingRevealProps}
          className="projects-heading"
        >
          <p>SELECTED WORK</p>

          <h2>
            Projects <span>& Ideas</span>
          </h2>

          <p className="projects-description">
            A selection of products and experiences across commerce, learning
            and business tools.
          </p>
        </motion.header>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
