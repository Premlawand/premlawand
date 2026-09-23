import type { Education, NavItem, Profile } from "@/types";

export const profile: Profile = {
  name: "Prem Lawand",
  firstName: "Prem",
  lastName: "Lawand",
  initials: "PL",
  title: "Cybersecurity Trainee | SOC Analyst L1",
  roles: ["SOC Analyst L1", "Threat Detection", "Network Security", "Incident Response"],
  tagline:
    "Monitoring, triaging and investigating security events, with hands-on training in SIEM, network analysis, Linux and cloud security.",
  headline: "Building a job-ready foundation in security operations and threat detection.",
  summary: [
    "I am a cybersecurity trainee focused on security operations, network defense and threat detection. I completed a six-month remote Cybersecurity Trainee Internship with CyberSecXperts and I am now in structured, SOC-focused training at NMD Pvt. Ltd. in Pune.",
    "My hands-on work spans packet analysis in Wireshark, network design in Cisco Packet Tracer, Linux system security, reconnaissance and vulnerability assessment, and SIEM workflows covering log analysis, alert review, IOC analysis, ticketing and escalation. I have also worked through investigation scenarios involving phishing, firewall, VPN, proxy, endpoint and cloud telemetry.",
  ],
  objective:
    "To start my career as a SOC Analyst L1 / Cybersecurity Analyst, apply my foundation in networking, Linux, security monitoring and incident response, and grow toward threat hunting, detection engineering and advanced incident-response work.",
  email: "premlawand@gmail.com",
  phone: "+91-8181044949",
  location: "Pune, Maharashtra",
  country: "India",
  availability: "Open to SOC Analyst L1 / Cybersecurity Analyst roles",
  careerStart: "2025-11-01",
  domains: [
    "Security Operations (SOC)",
    "Threat Detection & IOC Analysis",
    "Network Security",
    "Vulnerability Assessment",
    "Email & Endpoint Security",
    "Cloud Security Fundamentals",
  ],
  highlights: [
    "Completed a six-month remote Cybersecurity Trainee Internship (Nov 2025 – Jun 2026)",
    "Earned the Cisco Networking Academy Ethical Hacker credential",
    "Completed an eight-module program covering SOC, SIEM, network, endpoint and cloud security",
    "Worked through SOC investigation scenarios on firewall, IPS/WAF, proxy, email gateway, VPN and cloud events",
  ],
  social: {
    linkedin: "https://linkedin.com/in/premlawand",
    // github: "https://github.com/<username>", // add when available
  },
};

export const education: Education[] = [
  {
    degree: "B.E. — Computer Science",
    institution: "Savitribai Phule Pune University (SPPU)",
    period: "2022 – 2026",
    status: "Pursuing",
  },
  {
    degree: "B.Com",
    institution: "Shriram Shikshan Sanstha Institute, Paniv, Malshiras",
    period: "2023 – 2026",
    status: "Pursuing",
  },
];

export const focusAreas = [
  "Networking",
  "Linux & System Security",
  "SIEM / SOC Fundamentals",
  "Ethical Hacking & Vulnerability Assessment",
  "Cloud Security",
];

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];
