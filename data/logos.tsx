import type { IconType } from "react-icons";
import { FaCode, FaCss3Alt, FaHtml5, FaJava } from "react-icons/fa";
import { SiAnthropic, SiCplusplus, SiFirebase, SiFramer, SiGit, SiGithub, SiJavascript, SiMongodb, SiMui, SiMysql, SiNextdotjs, SiNodedotjs, SiOpencv, SiPhp, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";

const Gemini: IconType = ({ size = 24, className, style }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} fill="currentColor" aria-hidden="true"><path d="M12 0C12 6.6 6.6 12 0 12c6.6 0 12 5.4 12 12 0-6.6 5.4-12 12-12-6.6 0-12-5.4-12-12z" /></svg>
);

// To add a logo: import it above and add one line here (icon + brand color). "currentColor" follows light/dark mode.
type Logo = { Icon: IconType; color: string };
const logos: Record<string, Logo> = {
  html5: { Icon: FaHtml5, color: "#E34F26" }, css3: { Icon: FaCss3Alt, color: "#1572B6" }, javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" }, react: { Icon: SiReact, color: "#61DAFB" }, nextjs: { Icon: SiNextdotjs, color: "currentColor" },
  tailwind: { Icon: SiTailwindcss, color: "#06B6D4" }, mui: { Icon: SiMui, color: "#007FFF" }, framer: { Icon: SiFramer, color: "currentColor" },
  node: { Icon: SiNodedotjs, color: "#5FA04E" }, python: { Icon: SiPython, color: "#3776AB" }, java: { Icon: FaJava, color: "#ED8B00" },
  cpp: { Icon: SiCplusplus, color: "#00599C" }, php: { Icon: SiPhp, color: "#777BB4" }, firebase: { Icon: SiFirebase, color: "#FFCA28" },
  mysql: { Icon: SiMysql, color: "#4479A1" }, postgresql: { Icon: SiPostgresql, color: "#4169E1" }, mongodb: { Icon: SiMongodb, color: "#47A248" },
  opencv: { Icon: SiOpencv, color: "#5C3EE8" }, claude: { Icon: SiAnthropic, color: "#D97757" }, gemini: { Icon: Gemini, color: "#8E75B2" },
  git: { Icon: SiGit, color: "#F05032" }, github: { Icon: SiGithub, color: "currentColor" },
};
export const logoFor = (key: string): Logo => logos[key] ?? { Icon: FaCode, color: "currentColor" };
