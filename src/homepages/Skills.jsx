import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import "./Skills.css";

const skills = [
  { name: "HTML", logo: "/images/html5.svg" },
  { name: "CSS", logo: "/images/css3.svg" },
  { name: "JavaScript", logo: "/images/javascript.webp", splitLogo: true },
  { name: "React.js", logo: "/images/react2.webp", splitLogo: true },
  { name: "MongoDB", logo: "/images/mongo.webp", splitLogo: true },
  { name: "API Integration", logo: "/images/api-integration.svg" },
  { name: "Node.js", logo: "/images/node2.webp", splitLogo: true },
  { name: "Express.js", logo: "/images/express.webp", splitLogo: true },
  { name: "Tailwind CSS", logo: "/images/tailwind.svg" },
  { name: "Python", logo: "/images/python.svg" },
];

const bounceAnimations = new WeakMap();
const bounceDuration = 1040;
const bounceKeyframes = [
  {
    transform: "translate3d(0, 0, 0) scale(1, 1)",
    offset: 0,
    easing: "cubic-bezier(0.2, 0.8, 0.4, 1)",
  },
  {
    transform: "translate3d(0, -132px, 0) scale(0.95, 1.08)",
    offset: 0.22,
    easing: "cubic-bezier(0.35, 0, 0.8, 1)",
  },
  {
    transform: "translate3d(0, 0, 0) scale(1.13, 0.84)",
    offset: 0.48,
    easing: "cubic-bezier(0.2, 0.8, 0.4, 1)",
  },
  {
    transform: "translate3d(0, -76px, 0) scale(0.97, 1.04)",
    offset: 0.67,
    easing: "cubic-bezier(0.35, 0, 0.8, 1)",
  },
  {
    transform: "translate3d(0, 0, 0) scale(1.08, 0.9)",
    offset: 0.86,
    easing: "cubic-bezier(0.2, 0.8, 0.4, 1)",
  },
  { transform: "translate3d(0, 0, 0) scale(1, 1)", offset: 1 },
];

let bounceAudioContext = null;
let bounceAudioGain = null;

function getBounceAudioContext() {
  const AudioContextConstructor =
    window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;

  if (!bounceAudioContext) {
    bounceAudioContext = new AudioContextConstructor();
    bounceAudioGain = bounceAudioContext.createGain();
    bounceAudioGain.gain.value = 0.9;
    bounceAudioGain.connect(bounceAudioContext.destination);
  }

  return bounceAudioContext;
}

function scheduleBounceTone(context, startTime, frequency, volume) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  oscillator.frequency.exponentialRampToValueAtTime(
    frequency * 0.48,
    startTime + 0.16,
  );
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.19);
  oscillator.connect(gain);
  gain.connect(bounceAudioGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + 0.2);
}

async function playBounceSounds(onAudioError) {
  let context;

  try {
    context = getBounceAudioContext();
  } catch (error) {
    console.error("Could not create bounce sound audio.", error);
    onAudioError("Audio could not be enabled in this browser.");
    return;
  }

  if (!context || context.state === "closed") {
    onAudioError("Web Audio is not supported in this browser.");
    return;
  }

  try {
    if (context.state !== "running") await context.resume();
    if (context.state !== "running") {
      throw new Error("The audio context did not enter the running state.");
    }

    const firstImpact = context.currentTime + (bounceDuration * 0.48) / 1000;
    const secondImpact = context.currentTime + (bounceDuration * 0.86) / 1000;
    scheduleBounceTone(context, firstImpact, 440, 0.16);
    scheduleBounceTone(context, secondImpact, 360, 0.12);
  } catch (error) {
    console.error("Could not play bounce sound audio.", error);
    onAudioError("Audio could not be played. Try hovering a ball again.");
  }
}

function bounceSkillSphere(event, soundEnabled, onAudioError) {
  const sphere = event.currentTarget;
  bounceAnimations.get(sphere)?.cancel();
  const animation = sphere.animate(bounceKeyframes, {
    duration: bounceDuration,
    easing: "linear",
    fill: "none",
  });
  bounceAnimations.set(sphere, animation);
  animation.onfinish = () => {
    if (bounceAnimations.get(sphere) === animation) {
      bounceAnimations.delete(sphere);
    }
  };
  if (soundEnabled) playBounceSounds(onAudioError);
}

function createSkillLogo(image, splitLogo, name) {
  const logo = document.createElement("canvas");
  logo.width = 128;
  logo.height = 128;
  const logoContext = logo.getContext("2d");

  if (!logoContext) {
    throw new Error("Could not create a canvas context for a skill logo.");
  }

  if (!splitLogo) {
    logoContext.drawImage(image, 0, 0, logo.width, logo.height);
    return logo.toDataURL("image/png");
  }

  const sourceWidth = Math.floor(image.naturalWidth / 2);
  const source = document.createElement("canvas");
  source.width = 128;
  source.height = Math.max(
    1,
    Math.round((image.naturalHeight * source.width) / sourceWidth),
  );
  const sourceContext = source.getContext("2d", { willReadFrequently: true });

  if (!sourceContext) {
    throw new Error("Could not create a canvas context for a skill logo.");
  }

  sourceContext.drawImage(
    image,
    0,
    0,
    sourceWidth,
    image.naturalHeight,
    0,
    0,
    source.width,
    source.height,
  );

  const pixels = sourceContext.getImageData(0, 0, source.width, source.height);
  let left = source.width;
  let top = source.height;
  let right = 0;
  let bottom = 0;
  let markLeft = source.width;
  let markTop = source.height;
  let markRight = 0;
  let markBottom = 0;

  for (let index = 0; index < pixels.data.length; index += 4) {
    const red = pixels.data[index];
    const green = pixels.data[index + 1];
    const blue = pixels.data[index + 2];
    const minChannel = Math.min(red, green, blue);
    const maxChannel = Math.max(red, green, blue);

    if (minChannel > 220 && maxChannel - minChannel < 18) {
      pixels.data[index + 3] = Math.round(
        pixels.data[index + 3] * Math.max(0, (244 - minChannel) / 24),
      );
    }

    if (pixels.data[index + 3] > 16) {
      const pixel = index / 4;
      const x = pixel % source.width;
      const y = Math.floor(pixel / source.width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);

      if (green > red * 1.15 && green > blue * 1.1 && green > 80) {
        markLeft = Math.min(markLeft, x);
        markRight = Math.max(markRight, x);
        markTop = Math.min(markTop, y);
        markBottom = Math.max(markBottom, y);
      }
    }
  }

  if (name === "MongoDB" && markRight >= markLeft && markBottom >= markTop) {
    left = markLeft;
    right = markRight;
    top = markTop;
    bottom = markBottom;
  }

  if (right < left || bottom < top) {
    throw new Error("The skill logo image contains no visible pixels.");
  }

  sourceContext.putImageData(pixels, 0, 0);
  const width = right - left + 1;
  const height = bottom - top + 1;
  const scale = Math.min(108 / width, 108 / height);
  logoContext.drawImage(
    source,
    left,
    top,
    width,
    height,
    (logo.width - width * scale) / 2,
    (logo.height - height * scale) / 2,
    width * scale,
    height * scale,
  );

  return logo.toDataURL("image/png");
}

function loadSkillLogo(skill) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      try {
        resolve([
          skill.name,
          createSkillLogo(image, skill.splitLogo, skill.name),
        ]);
      } catch (error) {
        console.error(`Failed to prepare the ${skill.name} logo.`, error);
        resolve([skill.name, null]);
      }
    };
    image.onerror = (error) => {
      console.error(`Failed to load the ${skill.name} logo.`, error);
      resolve([skill.name, null]);
    };
    image.src = skill.logo;
  });
}

export default function Skills() {
  const [logos, setLogos] = useState({});
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundStatus, setSoundStatus] = useState(
    "Bounce sound is on. Hover a skill ball to hear it.",
  );
  const prefersReducedMotion = useReducedMotion();
  const revealProps = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18, scale: 0.98 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        };

  async function toggleBounceSound() {
    if (soundEnabled) {
      if (bounceAudioContext?.state === "running" && bounceAudioGain) {
        bounceAudioGain.gain.setTargetAtTime(
          0,
          bounceAudioContext.currentTime,
          0.015,
        );
      }
      setSoundEnabled(false);
      setSoundStatus("Bounce sound is muted.");
      return;
    }

    let context;
    try {
      context = getBounceAudioContext();
    } catch (error) {
      console.error("Could not create bounce sound audio.", error);
      setSoundStatus("Audio could not be enabled in this browser.");
      return;
    }

    if (!context) {
      setSoundStatus("Web Audio is not supported in this browser.");
      return;
    }

    try {
      await context.resume();
      if (context.state !== "running" || !bounceAudioGain) {
        throw new Error("The audio context did not enter the running state.");
      }
      bounceAudioGain.gain.setTargetAtTime(0.9, context.currentTime, 0.015);
      setSoundEnabled(true);
      setSoundStatus("Bounce sound is on. Hover a skill ball to hear it.");
    } catch (error) {
      console.error("Could not enable bounce sound audio.", error);
      setSoundStatus("Audio could not be enabled. Please try again.");
    }
  }

  useEffect(() => {
    let cancelled = false;
    Promise.all(skills.map(loadSkillLogo)).then((entries) => {
      if (!cancelled) setLogos(Object.fromEntries(entries));
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-content">
        <motion.div className="skills-heading" {...revealProps(0)}>
          <p className="skills-eyebrow">TOOLS OF THE TRADE</p>
          <h2>
            My <span>Techstack</span>
          </h2>
          <p className="skills-description">
            Technologies I use to shape thoughtful, interactive digital
            experiences.
          </p>
          <div className="skills-audio-control">
            <button
              type="button"
              className="skills-sound-toggle"
              aria-pressed={soundEnabled}
              onClick={toggleBounceSound}
            >
              {soundEnabled ? (
                <Volume2 size={16} aria-hidden="true" />
              ) : (
                <VolumeX size={16} aria-hidden="true" />
              )}
              {soundEnabled ? "Mute bounce sound" : "Enable bounce sound"}
            </button>
            <p className="skills-audio-status" aria-live="polite">
              {soundStatus}
            </p>
          </div>
        </motion.div>

        <ul
          className="skills-grid"
          aria-label="Technology skills"
        >
          {skills.map(({ name }, index) => (
            <motion.li
              className="skill-item"
              key={name}
              {...revealProps(Math.min(index * 0.05, 0.25))}
            >
              <span
                className="skill-sphere"
                role="img"
                aria-label={name}
                onPointerEnter={(event) =>
                  bounceSkillSphere(event, soundEnabled, setSoundStatus)
                }
              >
                {logos[name] && <img src={logos[name]} alt="" draggable="false" />}
              </span>
              <span className="skill-name">{name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
