import { Activity, Crosshair, MailWarning, Network, Waypoints } from "lucide-react";
import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "soc-monitoring-lab",
    title: "SOC Security Monitoring & Threat Detection Lab",
    category: "Blue Team · SOC",
    icon: Activity,
    problem:
      "A SOC analyst has to separate real threats from noise across large volumes of logs and alerts, then document and escalate findings within SLA.",
    solution:
      "Ran end-to-end L1 workflows in a controlled lab: ingested and reviewed security logs, triaged alerts, pulled IOCs out of suspicious events, and followed incident-response playbooks through documentation and escalation.",
    technologies: ["SIEM", "Splunk", "Log Analysis", "IOC Analysis", "Ticketing"],
    impact:
      "Built the core L1 habit: take an alert, investigate it with context, reach a clear verdict and hand off a well-documented ticket.",
    outcomes: [
      "Triage workflow from alert to verdict to escalation",
      "Structured incident documentation and ticket notes",
      "Pattern recognition for common false positives",
    ],
  },
  {
    slug: "network-threat-investigation",
    title: "Network Security Analysis & Threat Investigation Lab",
    category: "Network Forensics",
    icon: Waypoints,
    problem:
      "Suspicious network activity often shows up first in packet-level behavior, so it can be missed without a solid grasp of protocols.",
    solution:
      "Analyzed packet captures in Wireshark to dissect protocol behavior, used display filters to isolate suspicious flows, and matched traffic patterns against known indicators of malicious activity.",
    technologies: ["Wireshark", "TCP/IP", "DNS", "HTTP/HTTPS", "PCAP Analysis"],
    impact:
      "Built packet-level investigation skills, the evidence layer that network alerts and IDS/IPS detections depend on.",
    outcomes: [
      "Fluent use of Wireshark filters and stream reconstruction",
      "Identified anomalous DNS, HTTP and port activity",
      "Linked network evidence to security alerts",
    ],
  },
  {
    slug: "packet-tracer-scenarios",
    title: "Cisco Packet Tracer Network Scenarios",
    category: "Network Architecture",
    icon: Network,
    problem:
      "You cannot defend a network well without understanding how it is addressed, segmented and routed.",
    solution:
      "Designed and simulated multi-device network topologies with subnetting, VLAN segmentation, switching and routing, then traced traffic flow end to end to check connectivity and isolation.",
    technologies: ["Cisco Packet Tracer", "Subnetting", "VLANs", "Routing", "Switching"],
    impact:
      "Strengthened the network-architecture intuition used to assess segmentation, firewall placement and lateral-movement paths.",
    outcomes: [
      "Built segmented topologies with VLANs and inter-VLAN routing",
      "Validated addressing plans and traffic paths",
      "Diagnosed connectivity faults systematically",
    ],
  },
  {
    slug: "ethical-hacking-lab",
    title: "Ethical Hacking & Vulnerability Assessment Lab",
    category: "Red Team · Assessment",
    icon: Crosshair,
    problem:
      "Attackers exploit exposed services and unpatched weaknesses, so defenders need to find them first.",
    solution:
      "Followed a structured assessment methodology in authorized lab environments: OSINT and reconnaissance, Nmap scanning and service enumeration, then mapping findings to CVEs and prioritizing them with CVSS.",
    technologies: ["Nmap", "OSINT", "Enumeration", "CVE / CVSS", "OWASP"],
    impact:
      "Learned to see the attack surface from the attacker's side, which sharpens detection and prioritization on the defensive side.",
    outcomes: [
      "Repeatable recon, scan, enumerate and assess workflow",
      "Risk-ranked findings using CVSS",
      "Understanding of common web vulnerabilities (OWASP)",
    ],
  },
  {
    slug: "phishing-investigation",
    title: "Phishing & Email Security Investigation Practice",
    category: "Email Security · DFIR",
    icon: MailWarning,
    problem:
      "Phishing remains a leading initial-access vector, and SOC teams triage reported emails every day.",
    solution:
      "Investigated phishing scenarios by analyzing headers and authentication results (SPF, DKIM, DMARC), inspecting suspicious URLs and attachments, and recording threat-analysis findings with IOCs.",
    technologies: ["SPF / DKIM / DMARC", "Header Analysis", "URL Analysis", "IOC Extraction", "Email Gateway"],
    impact:
      "Practiced one of the most frequent SOC L1 tasks: deciding quickly whether a reported email is malicious and what to contain.",
    outcomes: [
      "Email header and authentication-result analysis",
      "Safe triage of suspicious links and attachments",
      "IOC extraction for blocking and threat hunting",
    ],
  },
];
