import { Cloud, Crosshair, Network, Radar, Terminal, Wrench } from "lucide-react";
import type { SkillCategory } from "@/types";

/**
 * Proficiency scale:
 * 3 = Hands-on — applied repeatedly in labs and investigation scenarios
 * 2 = Working  — practiced in guided exercises
 * 1 = Foundational — studied concepts, early exposure
 */
export const proficiencyLabels = {
  1: "Foundational",
  2: "Working",
  3: "Hands-on",
} as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "defensive",
    title: "Defensive Security & SOC",
    description: "Monitoring, triage and first response across SIEM and security telemetry.",
    icon: Radar,
    accent: "cyan",
    skills: [
      { name: "Security Monitoring (SOC)", level: 3 },
      { name: "Log & Event Analysis", level: 3 },
      { name: "Alert Triage & Investigation", level: 3 },
      { name: "IOC Analysis", level: 3 },
      { name: "Incident Response Fundamentals", level: 2 },
      { name: "SIEM Fundamentals / Splunk", level: 2 },
      { name: "Ticketing, SLA & Escalation", level: 2 },
      { name: "Threat Intelligence", level: 1 },
    ],
  },
  {
    id: "offensive",
    title: "Offensive Security",
    description: "Controlled reconnaissance and vulnerability assessment methodology.",
    icon: Crosshair,
    accent: "amber",
    skills: [
      { name: "Reconnaissance & OSINT", level: 3 },
      { name: "Nmap Scanning & Enumeration", level: 3 },
      { name: "Vulnerability Assessment", level: 2 },
      { name: "CVE / CVSS Scoring", level: 2 },
      { name: "Ethical Hacking Methodology", level: 2 },
      { name: "Web Security (OWASP)", level: 2 },
      { name: "Malware Concepts", level: 1 },
    ],
  },
  {
    id: "network",
    title: "Network Security",
    description: "Protocol-level understanding of how traffic flows and where it is defended.",
    icon: Network,
    accent: "green",
    skills: [
      { name: "TCP/IP & OSI Model", level: 3 },
      { name: "IPv4/IPv6 & Subnetting", level: 3 },
      { name: "DNS, DHCP, Ports & Protocols", level: 3 },
      { name: "Packet Analysis", level: 3 },
      { name: "Switching, Routing & VLANs", level: 2 },
      { name: "Firewalls & IDS/IPS", level: 2 },
      { name: "VPN", level: 2 },
    ],
  },
  {
    id: "systems",
    title: "Systems & Endpoint",
    description: "Hardening and investigating Linux and Windows hosts.",
    icon: Terminal,
    accent: "cyan",
    skills: [
      { name: "Linux Command Line", level: 3 },
      { name: "Files, Permissions & Processes", level: 3 },
      { name: "Services & SSH", level: 2 },
      { name: "System Monitoring", level: 2 },
      { name: "Endpoint Security / EDR / XDR", level: 2 },
      { name: "Windows Security Fundamentals", level: 1 },
    ],
  },
  {
    id: "cloud",
    title: "Web, Email & Cloud",
    description: "Securing the application, messaging and cloud layers.",
    icon: Cloud,
    accent: "green",
    skills: [
      { name: "Phishing Analysis", level: 3 },
      { name: "SPF, DKIM & DMARC", level: 2 },
      { name: "HTTP/HTTPS & WAF", level: 2 },
      { name: "Cloud Security Fundamentals", level: 2 },
      { name: "AWS Concepts & IAM", level: 1 },
      { name: "Cloud Monitoring & Logs", level: 1 },
      { name: "Generative AI for Cybersecurity", level: 2 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "The tooling used across labs and investigation scenarios.",
    icon: Wrench,
    accent: "amber",
    skills: [
      { name: "Wireshark", level: 3 },
      { name: "Cisco Packet Tracer", level: 3 },
      { name: "Nmap", level: 3 },
      { name: "Linux CLI", level: 3 },
      { name: "Splunk (training)", level: 1 },
      { name: "Vulnerability Scanners (concepts)", level: 1 },
    ],
  },
];

export const toolStack = [
  "Wireshark",
  "Cisco Packet Tracer",
  "Nmap",
  "Splunk",
  "Linux",
  "SSH",
  "OSINT",
  "EDR / XDR",
  "WAF",
  "IDS / IPS",
  "AWS IAM",
  "CVSS",
];
