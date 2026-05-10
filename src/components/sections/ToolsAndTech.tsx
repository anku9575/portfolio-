"use client";

import { motion } from "framer-motion";
import { 
  Database, Layout, Server, Terminal, Globe, Layers, Code2, 
  Workflow, Cloud, Triangle, CheckCircle, GitBranch, Send, Code, 
  FileCode, PenTool, GitCommit, FileJson, Repeat, Zap, HardDrive, Network, 
  CloudRain, LayoutGrid, AppWindow, ServerCog, Box, Frame, Book, PieChart, 
  Orbit, LayoutTemplate, Activity, DatabaseZap, Flame, Move, Image, GitMerge, 
  CloudLightning, Settings
} from "lucide-react";

const tools = [
  { name: "JavaScript", icon: FileJson, color: "#F7DF1E" },
  { name: "TypeScript", icon: Code2, color: "#3178C6" },
  { name: "React", icon: Layout, color: "#61DAFB" },
  { name: "Next.js", icon: Globe, color: "#FFFFFF" },
  { name: "Angular", icon: Triangle, color: "#DD0031" },
  { name: "HTML5", icon: Code, color: "#E34F26" },
  { name: "CSS3", icon: Code2, color: "#1572B6" },
  { name: "Tailwind CSS", icon: Layers, color: "#06B6D4" },
  { name: "Bootstrap", icon: LayoutTemplate, color: "#7952B3" },
  { name: "Redux", icon: Orbit, color: "#764ABC" },
  { name: "NgRx", icon: Orbit, color: "#D11370" },
  { name: "RxJS", icon: Activity, color: "#B7178C" },
  { name: "Framer Motion", icon: Move, color: "#0055FF" },
  { name: "Node.js", icon: Server, color: "#339933" },
  { name: "Express.js", icon: ServerCog, color: "#FFFFFF" },
  { name: "NestJS", icon: Box, color: "#E0234E" },
  { name: "GraphQL", icon: Workflow, color: "#E10098" },
  { name: "MongoDB", icon: Database, color: "#47A248" },
  { name: "MySQL", icon: Database, color: "#4479A1" },
  { name: "Supabase", icon: DatabaseZap, color: "#3ECF8E" },
  { name: "Firebase", icon: Flame, color: "#FFCA28" },
  { name: "AWS", icon: Cloud, color: "#FF9900" },
  { name: "AWS Lambda", icon: Zap, color: "#FF9900" },
  { name: "AWS S3", icon: HardDrive, color: "#569A31" },
  { name: "AWS API Gateway", icon: Network, color: "#FF4F8B" },
  { name: "Google Cloud", icon: CloudRain, color: "#4285F4" },
  { name: "Cloudflare", icon: CloudLightning, color: "#F38020" },
  { name: "Cloudinary", icon: Image, color: "#3448C5" },
  { name: "Docker", icon: Cloud, color: "#2496ED" },
  { name: "CI/CD", icon: Repeat, color: "#39A854" },
  { name: "Git", icon: GitCommit, color: "#F05032" },
  { name: "GitHub", icon: GitMerge, color: "#FFFFFF" },
  { name: "Bitbucket", icon: GitBranch, color: "#0052CC" },
  { name: "Bash", icon: Terminal, color: "#4EAA25" },
  { name: "Linux", icon: Settings, color: "#FCC624" },
  { name: "Windows", icon: AppWindow, color: "#0078D6" },
  { name: "VS Code", icon: Code, color: "#007ACC" },
  { name: "Sublime", icon: FileCode, color: "#FF9800" },
  { name: "Postman", icon: Send, color: "#FF6C37" },
  { name: "Jira", icon: CheckCircle, color: "#0052CC" },
  { name: "Trello", icon: LayoutGrid, color: "#0052CC" },
  { name: "Notion", icon: Book, color: "#FFFFFF" },
  { name: "Figma", icon: PenTool, color: "#F24E1E" },
  { name: "Framer", icon: Frame, color: "#0055FF" },
  { name: "Chart.js", icon: PieChart, color: "#FF6384" },
];

// Duplicate the tools array multiple times to create a seamless infinite loop
const marqueeItems = [...tools, ...tools, ...tools, ...tools];

export default function ToolsAndTech() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-[#050816]">
      <div className="container mx-auto px-6 md:px-12 text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Tools & Technologies <span className="text-[var(--color-secondary)]">I Work With</span>
        </h2>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full flex overflow-hidden py-10">
        {/* Gradient overlays for smooth fading at the edges */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#050816] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#050816] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex whitespace-nowrap gap-6 md:gap-8 px-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 150,
          }}
        >
          {marqueeItems.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <div
                key={idx}
                className="w-28 h-28 md:w-36 md:h-36 shrink-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/5 bg-[#111111]/80 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] hover:bg-[#1a1a1a]/90 transition-all hover:-translate-y-1 cursor-pointer"
              >
                <Icon className="w-8 h-8 md:w-10 md:h-10" color={tool.color} />
                <span className="text-[10px] md:text-xs font-bold text-gray-300 tracking-wider uppercase text-center px-2">
                  {tool.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 text-center">
        <p className="text-xs md:text-sm tracking-[0.4em] text-gray-500 uppercase font-medium">
          SPEAK THY SPELL, AND THE PATH SHALL REVEAL ITSELF.
        </p>
      </div>
    </section>
  );
}
