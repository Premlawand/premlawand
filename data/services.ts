import { Cloud, FileSearch, MailWarning, Radar, ScanSearch, Waypoints } from "lucide-react";
import type { Service } from "@/types";

/** Capabilities aligned strictly with demonstrated training and lab work. */
export const services: Service[] = [
  {
    title: "SOC Monitoring & Alert Triage",
    description:
      "L1 security monitoring: reviewing SIEM alerts, telling true positives from noise, and escalating with clear context.",
    icon: Radar,
    deliverables: ["Alert triage", "Log & event analysis", "Escalation per SLA"],
  },
  {
    title: "Vulnerability Assessment",
    description:
      "Authorized reconnaissance, scanning and enumeration, with findings mapped to CVEs and prioritized by CVSS.",
    icon: ScanSearch,
    deliverables: ["Nmap discovery", "CVE / CVSS mapping", "Prioritized findings"],
  },
  {
    title: "Phishing & Email Security Analysis",
    description:
      "Investigating reported emails through header, SPF/DKIM/DMARC, URL and attachment analysis to produce a quick verdict.",
    icon: MailWarning,
    deliverables: ["Header analysis", "IOC extraction", "Containment guidance"],
  },
  {
    title: "Network Traffic Analysis",
    description:
      "Packet-level investigation in Wireshark to explain suspicious traffic and support network-based alerts.",
    icon: Waypoints,
    deliverables: ["PCAP review", "Protocol analysis", "Anomaly notes"],
  },
  {
    title: "Incident Documentation & Reporting",
    description:
      "Structured incident notes, ticket write-ups and timelines that make escalation and handover straightforward.",
    icon: FileSearch,
    deliverables: ["Incident tickets", "Evidence timelines", "IOC lists"],
  },
  {
    title: "Cloud Security Fundamentals",
    description:
      "Baseline review of IAM hygiene and cloud-log visibility using AWS security concepts.",
    icon: Cloud,
    deliverables: ["IAM review", "Cloud log checks", "Baseline recommendations"],
  },
];
