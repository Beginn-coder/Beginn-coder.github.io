# Northstar: Blue Team ICS/OT Security Lab



**Status: planning and early setup.** Nothing on this page is a completed implementation. It describes what I intend to build, and I will update it as components are finished.



## Vision



Northstar is a planned enterprise-inspired cybersecurity environment that simulates a fictional pharmaceutical manufacturing organization with interconnected IT and operational technology (OT) infrastructure. FILL-one sentence on what it will demonstrate.



## Planned scope



* A hybrid IT foundation with identity and access security
* Simulated industrial control, with a PLC and HMI communicating over Modbus TCP
* IT/OT network segmentation and firewall enforcement
* Network monitoring and threat detection
* Endpoint monitoring and hardening
* Threat intelligence and deception technology
* Vulnerability assessment and prioritization
* OT asset inventory
* Centralized monitoring and investigation in a SIEM
* Workflow automation and remediation tracking
* Security metrics and dashboards



## Planned technologies

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| Enterprise infrastructure | Azure, Azure Arc, Windows Server, Windows 11, Ubuntu | Hybrid IT foundation |
| Identity | Active Directory, Entra ID, Group Policy | Identity and access security |
| PLC | OpenPLC | Simulated industrial control |
| HMI/SCADA | Scada-LTS or Node-RED (to be selected) | Manufacturing process visualization |
| Industrial protocol | Modbus TCP | PLC/HMI communication |
| Network segmentation | pfSense | IT/OT separation and firewall enforcement |
| Network monitoring | Suricata, Zeek, Wireshark | Threat detection and traffic analysis |
| Endpoint security | Sysmon, Microsoft Defender | Endpoint monitoring and hardening |
| Vulnerability management | Greenbone/OpenVAS, NVD, CISA KEV | Vulnerability assessment and prioritization |
| Asset inventory | NetBox or a structured inventory (to be selected) | OT asset tracking |
| SIEM | Microsoft Sentinel | Centralized monitoring and investigation |
| Automation | Azure Logic Apps, Python, PowerShell | Workflow automation |
| Ticketing | Jira | Remediation tracking |
| Reporting | Power BI or Grafana (to be selected) | Security metrics and dashboards |




## Current progress

Start date: 2027



