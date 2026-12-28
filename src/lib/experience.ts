import aca from "../assets/pro/aca.jpg"
import bus from "../assets/pro/bus.jpg"
import edm from "../assets/pro/edm.jpg"
import sup from "../assets/pro/sup.jpg"

export type ExperienceProject = {
  title: string;
  description: string;
  src: string;
  width: number;
  height: number;
  link: string;
  color: string;
  accent: string;
};

export const projects: ExperienceProject[] = [
  {
    title: "Support Engineer",
    description: "Engineering technical solutions for the Eduflex ERP platform. I lead end-to-end system implementations, module troubleshooting, and performance optimization. Focused on bridging complex client requirements with technical execution.",
    src: sup,
    width: 1200,
    height: 654,
    link: "https://eduflex.co.in",
    // Deep Indigo/Slate: Represents stability and infrastructure
    color: "#0f172a",
    accent: "#38bdf8"
  },
  {
    title: "Academic Module Development",
    description: "Rebuilt the academic management module with student assignment tracking, exam systems, and staff allocation. Enabled real-time progress monitoring and parent portal integration via mobile application for seamless campus operations.",
    src: aca,
    width: 1168,
    height: 784,
    link: "https://eduflex.co.in",
    // Muted Emerald/Cyan: Represents growth and education
    color: "#111827",
    accent: "#10b981"
  },
  {
    title: "EDM System - Multi-User Platform",
    description: "Built a three-tier E-Distribution system (Org/Agent/Shop) using MERN. Features cart-based ordering, intelligent routing, real-time inventory management, and role-specific analytics dashboards with React Charts.",
    src: edm,
    width: 1168,
    height: 784,
    link: "https://github.com",
    // Deep Crimson/Rose: Represents energy, commerce, and movement
    color: "#1a0e2e",
    accent: "#ef4444"
  },
  {
    title: "School Transportation Management",
    description: "Full-featured React Native app with real-time GPS monitoring, geofencing, and arrival notifications. Integrated background location services and role-based dashboards for parents, drivers, and admins.",
    src: bus,
    width: 1100,
    height: 738,
    link: "https://github.com",
    // Deep Cobalt/Blue: Represents tech, GPS, and security
    color: "#0c1928",
    accent: "#6366f1"
  },
];
