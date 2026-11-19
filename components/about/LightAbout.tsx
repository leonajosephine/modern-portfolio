import { Plus } from "lucide-react";
import type { CSSProperties } from "react";
import styles from "./LightAbout.module.css";

const focusItems = [
  {
    paper: "#ebd9b4",
    title: "Web Development",
    text: "From polished interfaces to complete responsive web experiences.",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "APIs",
      "Sitecore",
      "Wix",
    ],
  },
  {
    paper: "#e9c9cd",
    title: "UI / UX & Product",
    text: "Turning ideas into intuitive products, systems and interactions.",
    tools: [
      "Figma",
      "UI / UX",
      "Prototyping",
      "Design Systems",
      "Accessibility",
    ],
  },
  {
    paper: "#dbe2cb",
    title: "Brand & Creative",
    text: "Building visual worlds that give digital products personality.",
    tools: [
      "Branding",
      "Art Direction",
      "Editorial Design",
      "AI Imagery",
      "Motion",
    ],
  },
  {
    paper: "var(--front-paper)",
    title: "Apps & Emerging Tech",
    text: "Exploring mobile, spatial interfaces and new ways to interact.",
    tools: [
      "React Native",
      "Expo",
      "Swift",
      "SwiftUI",
      "visionOS",
      "Supabase",
    ],
  },
];

export default function LightAbout() {
  return (
    <section
      id="about"
      aria-labelledby="light-about-title"
      className="px-5 py-20 sm:px-6 sm:py-28 lg:py-36"
    >
      <div className="container">
        <div className="mx-auto grid max-w-[1240px] items-start gap-12 border-t border-foreground pt-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div className="lg:pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em]">
              About
            </p>
            <h2
              id="light-about-title"
              className="mt-6 font-display text-[clamp(2.6rem,6.5vw,6rem)] font-medium uppercase leading-[0.88] tracking-[-0.075em]"
            >
              Developer &amp;
              <br />
              Designer.
            </h2>
            <p className="mt-6 max-w-[36ch] leading-relaxed text-muted-foreground sm:text-lg">
              I work across web, mobile, product design and visual direction, taking
              ideas from early concepts to thoughtful, polished digital experiences.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Hamburg · Germany
            </p>
          </div>

          <div className={styles.stack} role="group" aria-label="Areas of work">
            {focusItems.map((item) => (
              <details
                key={item.title}
                name="light-about-disciplines"
                className={styles.folder}
                style={{
                  "--folder-paper": item.paper,
                } as CSSProperties}
              >
                <summary className={styles.summary}>
                  <span className={styles.tab}>
                    {item.title}
                    <Plus size={16} aria-hidden="true" className={styles.icon} />
                  </span>
                </summary>
                <div className={styles.sheet}>
                  <p className="font-accent text-[clamp(1.45rem,3.2vw,2.4rem)] leading-tight">
                    {item.text}
                  </p>
                  <ul aria-label="Tools and skills" className={styles.tools}>
                    {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              </details>
            ))}
            <div className={styles.frontCard} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
