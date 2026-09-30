export type Tech = { name: string; icon: string }; // icon = key in data/logos.tsx
export type TechGroup = { category: string; items: Tech[] };
export const techStack: TechGroup[] = [
  { category: "Frontend", items: [
    { name: "HTML5", icon: "html5" }, { name: "CSS3", icon: "css3" }, { name: "JavaScript", icon: "javascript" }, { name: "TypeScript", icon: "typescript" },
    { name: "React", icon: "react" }, { name: "Next.js", icon: "nextjs" }, { name: "Tailwind CSS", icon: "tailwind" }, { name: "Material-UI", icon: "mui" }, { name: "Framer Motion", icon: "framer" } ] },
  { category: "Backend", items: [
    { name: "Node.js", icon: "node" }, { name: "Python", icon: "python" }, { name: "Java", icon: "java" }, { name: "C++", icon: "cpp" }, { name: "PHP", icon: "php" } ] },
  { category: "Database", items: [
    { name: "MySQL", icon: "mysql" }, { name: "PostgreSQL", icon: "postgresql" }, { name: "MongoDB", icon: "mongodb" }, { name: "Firebase Firestore", icon: "firebase" } ] },
  { category: "Tools", items: [
    { name: "OpenCV.js", icon: "opencv" }, { name: "Claude", icon: "claude" }, { name: "Gemini", icon: "gemini" }, { name: "Git", icon: "git" }, { name: "GitHub", icon: "github" } ] },
];
