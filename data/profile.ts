export const profile = {
  name: "Carl Von Alexi B. Miralpis",
  firstName: "Carl",
  role: "AI Engineer & Full-Stack Developer",
  heroLines: ["AI Engineer", "Full-Stack Developer"],
  intro: "Hi, I’m Carl. I develop production-ready web applications that make AI accessible, delivering highly functional and scalable products.",
  statement: "I build web apps where AI does the heavy lifting and the interface stays simple.",
  availability: "Open to AI Engineer and Full-Stack Developer roles",
  summary:
    "Computer Science graduate (Bicol University Polangui, 2026) specializing in full-stack web development and AI-integrated systems. I build responsive, offline-capable Progressive Web Apps with React, Node.js and Firebase, paired with client-side computer vision (OpenCV.js) and RAG workflows.",
  about: [
    "I'm a Bachelor of Science in Computer Science graduate with a strong background in software engineering, web and application development, data structures and algorithms.",
    "I'm most interested in web and mobile applications, artificial intelligence and machine learning. My experience comes from academic projects and hands-on development, where I've sharpened my technical, analytical and problem-solving skills.",
  ],
  email: "miralpiscarlvonalexi@gmail.com",
  phone: "+63 947 302 0382",
  github: "https://github.com/Carl-Miralpis",
  linkedin: "https://www.linkedin.com/in/carl-von-alexi-miralpis-135169353/",
  resumeFile: "Carl-Miralpis-Resume.pdf", // the PDF inside /public/resume/
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://your-project.vercel.app",
};
export const resumeHref = `/resume/${profile.resumeFile}`;
export const navLinks = [
  { id: "about", label: "About" }, { id: "projects", label: "Projects" },
  { id: "stack", label: "Tech stack" }, { id: "skills", label: "Skills" }, { id: "certifications", label: "Certifications" }, { id: "contact", label: "Contact" },
];
// Shown in the Dev tools dock. Add a line and it appears automatically.
export const builtWith = [
  { skill: "Next.js App Router", how: "Static pages, a page per project, SEO metadata, generated Open Graph image." },
  { skill: "Data-driven content", how: "Projects, skills, tech stack, certificates all render from /data files." },
  { skill: "Framer Motion", how: "Scroll-linked text, parallax, spring animations, an animated certificate viewer." },
  { skill: "Tailwind CSS", how: "Design tokens as CSS variables, so theme and accent change live." },
  { skill: "Accessibility", how: "Skip link, keyboard-operable carousel, tabs and dialogs, reduced-motion support." },
];

