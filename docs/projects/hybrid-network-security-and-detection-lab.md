
# Hybrid Network Security & Detection Lab

**Role:** Security & Detection Engineer  
**Stack:** pfSense, SafeLine WAF, Suricata IDS, Wazuh 4.14 (Cloud SIEM), Docker, Ubuntu Server, Kali Linux  
**Source Code & Build Guides:** [GitHub Repository](https://github.com/Beginn-coder/Hybrid-Network-Security-and-Detection-Lab)

---

## Executive Summary

I designed and built a multi-layered, segmented hybrid security lab to simulate external network and web application attacks against an intentionally vulnerable target while capturing end-to-end telemetry. By combining perimeter network filtering, reverse-proxy web application defense, host-level intrusion detection, and a cloud-hosted SIEM, this environment demonstrates how blue teams enforce defense-in-depth, tune out alert fatigue, and map live attack traffic to actionable detections.


## Architecture & Traffic Flow

The lab separates untrusted offensive traffic from protected backend workloads across isolated virtual network segments hosted locally, forwarding normalized security events to a cloud SIEM instance:

```text
[ Kali Attacker ] ──▶ [ pfSense Perimeter ] ──▶ [ SafeLine WAF ] ──▶ [ DVWA Target ]
  (External Zone)       (Layer 3/4 Filter)       (Layer 7 Proxy)      (Locked Backend)
                              │                         │
                              ▼                         ▼
                       [ Cloud Wazuh SIEM & Suricata Telemetry ]
```

## Detection Engineering & Validation

To prove the effectiveness of the defensive stack and custom rule logic, I executed three controlled attack campaigns from the isolated offensive node and verified alert generation in the SIEM:

1. **Network Flood & Recon Detection (Layer 3/4):** Launched rapid TCP SYN bursts against non-web ports. The perimeter firewall dropped the unauthorized packets and streamed syslog events to the SIEM, where a custom frequency-based correlation rule escalated repeated drops into a high-severity alert (**MITRE T1046**). Routine background DNS and broadcast chatter were explicitly tuned to severity zero to eliminate false positives.
2. **SQL Injection Interception (Layer 7):** Sent crafted database enumeration payloads against the web login interface. The WAF blocked the requests with an HTTP 403 response before they reached the application container, triggering a custom SIEM alert capturing the source IP and targeted URI (**MITRE T1190**).
3. **Reflected Cross-Site Scripting Defense (Layer 7):** Injected script payloads into vulnerable input parameters. The reverse proxy intercepted the malicious script at the edge and emitted structured telemetry, generating a high-fidelity detection rule for rapid analyst triage (**MITRE T1190**).

---

## Engineering Highlights & Challenges Solved

* **Noise Suppression & Alert Tuning:** Raw perimeter firewall logs generate heavy baseline chatter from standard network discovery and name resolution. I authored custom decoders and suppression rules so routine traffic stays silent while genuine threshold breaches trigger high-priority alerts.
* **Hypervisor Performance Optimization:** Resolved severe guest VM stalling on Windows by diagnosing Virtualization-Based Security conflicts and disabling underlying hypervisor contention so packet capture and container workloads ran smoothly.
* **Modular Documentation:** Structured the entire 15-stage deployment—from baseline pre-segmentation testing to final cloud SIEM integration—into reproducible, step-by-step engineering runbooks inside the [project repository](https://github.com/Beginn-coder/Hybrid-Network-Security-and-Detection-Lab).