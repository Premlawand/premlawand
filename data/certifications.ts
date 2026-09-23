import { BadgeCheck, BookOpen, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import type { Certification } from "@/types";

export const certifications: Certification[] = [
  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "Sep 10, 2026",
    type: "certification",
    icon: ShieldCheck,
    description: "Penetration-testing methodology, reconnaissance, vulnerability exploitation concepts and reporting.",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Sep 12, 2026",
    type: "certification",
    icon: BadgeCheck,
    description: "Threat landscape, security principles, attack types and defensive fundamentals.",
  },
  {
    title: "Generative AI for Cyber Security Professionals",
    issuer: "Udemy",
    date: "Sep 4, 2026",
    type: "certification",
    icon: Sparkles,
    description: "Applying generative AI to threat analysis, security automation and SOC workflows.",
  },
  {
    title: "Cybersecurity + AI Program — Six-Month Trainee Internship",
    issuer: "CyberSecXperts",
    date: "Nov 2025 – Jun 2026",
    type: "program",
    icon: GraduationCap,
    description: "An eight-module program running from security foundations through SOC investigation and job readiness.",
  },
  {
    title: "Cybersecurity Training — Cybersecurity Trainee",
    issuer: "NMD Pvt. Ltd.",
    date: "Aug 2026 – Present",
    type: "program",
    icon: BookOpen,
    description: "SOC-focused training in network defense, SIEM, vulnerability management and incident response.",
  },
];
