import { profile } from "@/data/profile";

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://premlawand.prem-lawand-portfolio.workers.dev";

export const siteConfig = {
  url: rawUrl.replace(/\/$/, ""),
  name: `${profile.name} — Cybersecurity Portfolio`,
  shortName: profile.name,
  title: `${profile.name} | SOC Analyst L1 & Cybersecurity Trainee`,
  description:
    "Portfolio of Prem Lawand, a Pune-based cybersecurity trainee and SOC Analyst L1 candidate with hands-on training in security monitoring, SIEM, threat detection, network security, vulnerability assessment and incident response.",
  keywords: [
    "Prem Lawand",
    "SOC Analyst L1",
    "Cybersecurity Trainee",
    "Cybersecurity Analyst Pune",
    "Security Operations Center",
    "SIEM",
    "Splunk",
    "Threat Detection",
    "Incident Response",
    "Vulnerability Assessment",
    "Ethical Hacking",
    "Wireshark",
    "Network Security",
    "Phishing Analysis",
    "Cloud Security",
  ],
  locale: "en_IN",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
} as const;
