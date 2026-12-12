# Modular Cybersecurity Engineering Lab

**Status: planning.** Nothing on this page is a completed implementation. It describes what I intend to build, and I will update it as components are finished.

## Vision

The Modular Cybersecurity Engineering Lab is a planned, extensible enterprise-like environment for infrastructure engineering, offensive security, defensive validation, and hybrid cloud.

## Planned scope

* Virtualized infrastructure and networking
* An enterprise identity environment built on Active Directory
* Intentionally vulnerable applications and adversary emulation
* Network and endpoint monitoring to validate detection of offensive activity
* Vulnerability and container security assessment
* Digital forensics and incident response workflows
* Hybrid cloud connectivity and automation with Azure

## Planned technologies

|Area|Planned technologies|
|-|-|
|Virtualization and infrastructure|Proxmox VE, pfSense, Ubuntu Server, Docker, Portainer, Ansible|
|Offensive security and adversary emulation|Kali Linux, Metasploitable 2, DVWA, OWASP WebGoat, OWASP Juice Shop, OWASP crAPI, MITRE CALDERA, Atomic Red Team|
|Enterprise infrastructure and identity|Windows Server 2025, Windows 11, Active Directory Domain Services, DNS and DHCP, Group Policy, PowerShell, BloodHound Community Edition|
|Network and endpoint security|Security Onion, Zeek, Suricata, Sysmon, Windows Event Logging|
|Vulnerability and container security|Tenable Nessus, Trivy, Docker image scanning, vulnerability remediation and verification|
|Digital forensics and incident response|DFIR-IRIS, Python, REST API integrations, webhooks, custom enrichment modules|
|Hybrid cloud and automation|Microsoft Azure, Azure VPN Gateway, Azure Arc, Microsoft Entra ID, Azure Monitor, Terraform|

## Safety and scope

All offensive security activity takes place only inside an isolated lab environment that I own and control, and the intentionally vulnerable systems are not exposed to the internet.

## Current progress

Starts 2027

