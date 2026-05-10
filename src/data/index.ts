import {
  Code2,
  Database,
  Layout,
  Server,
  Settings,
  Smartphone,
  Zap,
} from "lucide-react";

export const skills = {
  Frontend: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Angular", level: 85 },
    { name: "SCSS/CSS3", level: 98 },
  ],
  Backend: [
    { name: "Node.js", level: 90 },
    { name: "Express.js", level: 88 },
    { name: "REST APIs", level: 95 },
    { name: "GraphQL", level: 80 },
    { name: "Auth/JWT", level: 90 },
  ],
  Databases: [
    { name: "MongoDB", level: 85 },
    { name: "PostgreSQL", level: 80 },
    { name: "MySQL", level: 85 },
    { name: "Redis", level: 75 },
  ],
  Architecture: [
    { name: "Microfrontends", level: 85 },
    { name: "System Design", level: 88 },
    { name: "CI/CD", level: 85 },
    { name: "Performance Eval", level: 90 },
  ],
};

export const projects = [
  {
    title: "Attorney Corporation Services",
    description: "An e-commerce platform offering corporate and LLC kits, legal supplies, estate plan organizers, and specialized incorporation services for legal professionals.",
    tech: ["Angular", "Bootstrap", "ASP.net", "JavaScript", "HTML5", "Google Tag Manager", "Google Analytics"],
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    demo: "http://blumberg.com/",
  },
  {
    title: "Template-Ease Multimedia Editor",
    description: "A sophisticated multimedia editor that handles text, images, and shape enhancements. It skillfully arranges frames for powerful templates and excels in font management, image manipulation, and color coordination.",
    tech: ["Angular", "Azure", "TypeScript", "SCSS", "Node.js"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    demo: "https://gentle-bush-03711f210.3.azurestaticapps.net/ibdev/login",
  },
  {
    title: "BYJU'S",
    description: "An interactive, large-scale EdTech platform delivering personalized learning programs and secure subscription management to millions of students.",
    tech: ["React", "Agora", "Stripe", "Java", "Styled Components", "WebRTC"],
    image: "",
    github: "#",
    demo: "https://byjus.com/",
  },
  {
    title: "Gurukula",
    description: "A comprehensive educational platform providing modern learning resources, interactive tools, and seamless Razorpay payment integrations for premium content access.",
    tech: ["Next.js", "Python", "Firebase", "HTML5", "Razorpay", "JavaScript"],
    image: "",
    github: "#",
    demo: "https://gurukula.com/",
  },
  {
    title: "Phablecare Main Platform",
    description: "The primary consumer platform for Phablecare's mission to create a unified healthcare ecosystem connecting patients, doctors, hospitals, health devices, and insurance providers.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AWS"],
    image: "https://images.unsplash.com/photo-1576091160550-2173ff9e5952?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    demo: "https://phablecare.com/",
  },
  {
    title: "Phablecare Admin Portal",
    description: "The administrative backbone of the Phablecare ecosystem, allowing operators to seamlessly manage a vast network of patients, hospitals, service providers, and health device integrations.",
    tech: ["Angular", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    demo: "https://admin.phablecare.com/",
  },
  {
    title: "Phablecare Doctor Portal",
    description: "A dedicated portal empowering doctors within the Phable ecosystem to manage patient care efficiently, monitor integrated health devices, and provide seamless remote treatments.",
    tech: ["Angular", "React", "Node.js", "AWS", "Bootstrap"],
    image: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    demo: "https://doctor.phablecare.com/",
  },
  {
    title: "Gogira 360 Virtual Tours",
    description: "An immersive property tour platform featuring 360-degree panoramic views. I developed the core application responsible for generating and rendering these highly interactive virtual experiences.",
    tech: ["React", "Three.js", "WebGL", "Node.js"],
    image: "https://images.unsplash.com/photo-1558442074-3c19857bc1dc?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    demo: "http://gogira360.com",
  },
  {
    title: "Panasonic POIS Plus",
    description: "A comprehensive nationwide survey management system. It features an advanced admin panel to monitor the real-time performance and track concerns of field representatives across roles like ASM, JSM, and Sales.",
    tech: ["Angular", "TypeScript", "Node.js", "MongoDB", "Express.js"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    github: "#",
    demo: "https://poisplus.in.eww.panasonic.com",
  },
];

export const experience = [
  {
    year: "Jul 2021 - Present",
    role: "Module Lead",
    company: "Infobeans Technologies",
    description: "Spearheading the architecture and development of scalable enterprise applications. Managing cloud infrastructure on AWS and leading full-stack implementations using Angular, Next.js, and React for the frontend, powered by robust Node.js, Express, and MongoDB backends.",
    tech: ["Angular", "Next.js", "React", "Node.js", "Express.js", "AWS", "Mongodb", "Tailwind", "Bootstrap", "Micro Frontend"],
  },
  {
    year: "Jan 2019 - Jul 2021",
    role: "Software Developer",
    company: "Cyber Infrastructure Pvt Ltd",
    description: "Developed end-to-end full-stack applications leveraging Angular and React for dynamic, responsive user interfaces. Engineered secure RESTful APIs using Node.js and Express, integrated with MongoDB, and deployed scalable solutions on AWS.",
    tech: ["Angular", "React", "Node.js", "Expressjs", "AWS", "Mongodb", "Tailwind", "Bootstrap"],
  },
  {
    year: "Oct 2016 - Jan 2019",
    role: "Web Developer",
    company: "Inwizards Software Pvt Ltd",
    description: "Built and maintained responsive web applications using the MEAN stack. Designed interactive frontend components with Angular and Bootstrap, while developing and integrating backend data services with Node.js, Express, and MongoDB.",
    tech: ["Angular", "Node.js", "Expressjs", "Mongodb", "Bootstrap"],
  },
];

export const services = [
  {
    title: "Frontend Architecture",
    description: "Designing scalable, maintainable, and performant frontend architectures using modern frameworks like React and Next.js.",
    icon: Layout,
  },
  {
    title: "Backend API Engineering",
    description: "Building robust, secure, and lightning-fast RESTful and GraphQL APIs using Node.js and scalable databases.",
    icon: Server,
  },
  {
    title: "Microfrontend Solutions",
    description: "Decoupling large monolithic frontend applications into manageable, independently deployable micro-apps.",
    icon: Database,
  },
  {
    title: "Performance Optimization",
    description: "Auditing and optimizing web applications for maximum speed, perfect Core Web Vitals, and enhanced SEO.",
    icon: Zap,
  },
  {
    title: "Full Stack Development",
    description: "End-to-end web application development from database design to flawless UI implementation.",
    icon: Code2,
  },
  {
    title: "System Integration",
    description: "Seamlessly connecting third-party services, payment gateways, and external APIs into existing workflows.",
    icon: Settings,
  },
];

export const testimonials = [
  {
    name: "Mike",
    role: "President @ Viatech",
    text: "I don’t get impressed easily, but I was truly impressed by Ankit. In my life, only three people have genuinely impressed me — the CEO of Viatech, a member of his family, and Ankit. His dedication, professionalism, and impact stand out remarkably.",
  },
  {
    name: "Dana Edwards",
    role: "Operation & Technology @ Viatech",
    text: "Thank you, Ankit, for the great work you continue to deliver across so many areas. I was happy to hear how much you value collaboration and communication, and how you continue to embrace opportunities for both personal and professional growth. Your contributions and the pride you take in your work are clear to everyone. It’s also wonderful to know how much you have enjoyed reconnecting with Yamini and how much you continue to appreciate Prasanna’s leadership.",
  },
  {
    name: "Venktesh Walazabad",
    role: "vice President & Yechnology @ PHABLE",
    text: "Ankit demonstrated exceptional ownership while leading the frontend development for the PHABLE project. He successfully designed and delivered multiple critical modules, including Aadhaar API-based user authentication and verification workflows. His technical expertise, commitment to quality, and ability to execute complex requirements played a key role in the project’s success.",
  },
];
