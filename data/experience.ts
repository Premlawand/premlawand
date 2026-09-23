import type { Experience, LearningMilestone } from "@/types";

export const experience: Experience[] = [
  {
    company: "NMD Pvt. Ltd.",
    role: "Cybersecurity Trainee",
    location: "Pune",
    start: "Aug 2026",
    end: "Present",
    current: true,
    summary:
      "Structured, SOC-focused cybersecurity training built around guided labs and security assessments.",
    responsibilities: [
      "Working through guided labs on network defense, threat detection, SIEM, vulnerability management and incident response.",
      "Building hands-on experience with Linux security, cloud security, AI-assisted security analysis and security-monitoring workflows.",
      "Preparing for a SOC Analyst L1 role through regular technical practice and security-focused assessments.",
    ],
    impact: [
      "Extending internship skills into cloud, IAM and data-protection scenarios",
      "Applying AI tooling to security analytics and triage workflows",
    ],
    technologies: ["SIEM", "Linux", "Cloud Security", "IAM", "Generative AI", "Vulnerability Management"],
  },
  {
    company: "CyberSecXperts",
    role: "Cybersecurity Trainee Intern",
    location: "Remote",
    start: "Nov 2025",
    end: "Jun 2026",
    summary:
      "Six-month remote internship alongside a structured Cybersecurity + AI program, covering foundations through SOC job readiness.",
    responsibilities: [
      "Carried out hands-on labs in network security analysis, packet inspection, vulnerability assessment, ethical-hacking methodology and security monitoring.",
      "Used Wireshark and Cisco Packet Tracer for packet analysis, network troubleshooting and controlled security scenarios.",
      "Practiced Linux security fundamentals, including command-line operations, permissions, processes, services, SSH and security-log investigation.",
      "Worked through SIEM/SOC workflows: log analysis, alert review, IOC analysis, incident documentation, ticketing and escalation.",
      "Investigated controlled scenarios involving phishing, email security, firewall events, VPN activity, endpoint alerts, proxy traffic and cloud-security concepts.",
    ],
    impact: [
      "Completed all 8 program modules, from foundations through SOC job readiness",
      "Handled the full L1 workflow in scenarios: detection, triage, documentation and escalation",
      "Investigated scenarios across 6+ telemetry sources: firewall, IPS/WAF, proxy, email gateway, VPN and cloud",
    ],
    technologies: ["Wireshark", "Cisco Packet Tracer", "Splunk", "Nmap", "Linux", "SIEM", "EDR/XDR", "OSINT"],
  },
];

export const learningTimeline: LearningMilestone[] = [
  {
    period: "Nov – Dec 2025",
    title: "Cybersecurity Foundations",
    topics: "CIA triad, threats, vulnerabilities, security controls, risk concepts, computer and OS fundamentals.",
  },
  {
    period: "Dec 2025 – Jan 2026",
    title: "Networking & Network Security",
    topics: "OSI/TCP-IP, addressing, subnetting, DNS, DHCP, ports, switching, routing, VLANs, VPN, firewalls.",
  },
  {
    period: "Jan – Feb 2026",
    title: "Linux & System Security",
    topics: "Command line, filesystem, permissions, processes, services, SSH, security-log investigation fundamentals.",
  },
  {
    period: "Feb – Mar 2026",
    title: "Ethical Hacking & Vulnerability Assessment",
    topics: "Reconnaissance, OSINT, Nmap, enumeration, CVE/CVSS, controlled security testing, web-security concepts.",
  },
  {
    period: "Mar – Apr 2026",
    title: "SOC Monitoring & SIEM",
    topics: "Security monitoring, SIEM concepts, Splunk, log/event analysis, alert investigation, IOC analysis, incident response.",
  },
  {
    period: "Apr – May 2026",
    title: "Web, Email & Endpoint Security",
    topics: "HTTP/HTTPS, OWASP, WAF, phishing, SPF/DKIM/DMARC, endpoint security, EDR/XDR, malware investigation.",
  },
  {
    period: "May – Jun 2026",
    title: "SOC Investigation & Job Readiness",
    topics: "Firewall, IPS/WAF, proxy, email gateway, VPN, cloud and Linux investigation scenarios; ticketing, escalation, mock interviews.",
  },
  {
    period: "Jul 2026",
    title: "Continued Upskilling",
    topics: "Cloud security, IAM, data protection, AI for cybersecurity, security analytics and SOC-focused practical exercises.",
  },
];
