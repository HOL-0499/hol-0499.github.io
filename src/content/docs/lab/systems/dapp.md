---
title: "Dell Automation Platform"
description: "Systems in segment: Dell Automation Platform."
sidebar:
  order: 6
---

## dpa

| | |
|---|---|
| IP | `DHCP` |
| Account | `administrator` |
| Workload | DPA, discontinued |
| Runs on | DAP |
| Default state | OFF |

DPA, discontinued.

Freshly deployed, nothing configured.

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)
- v3.2 (Changed): Moved DPA from VMware to Nutanix

## msr

| | |
|---|---|
| IP | `DHCP` |
| Account | `admin` |
| Workload | Multisystem Reporting |
| Runs on | DAP |
| Default state | ON |

Multisystem Reporting. ppdm-1 already onboarded.

**Release history**

- v3.2 (New): MSR is now preinstalled and runs on Nutanix
- v3.3 (New): MSR preinstalled, runs on Nutanix (repeated from v3.2)
- v4.1 (Software update): Dell PowerProtect Multisystem Reporting (MSR) 20.3

## ddmc

| | |
|---|---|
| IP | `192.168.1.35` |
| Account | `sysadmin` |
| Workload | DDMC |
| Runs on | DAP |
| Default state | ON |

DDMC. No Smart Scale included anymore.

Freshly deployed, nothing configured.

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)
- v3.2 (Changed): Moved DDMC from VMware to Nutanix
- v3.3 (Changed): Updated DDVE / DDMC to 8.6
- v4.1 (Software update): Dell PowerProtect DD Management Center (DDMC) 8.9

## syslog

| | |
|---|---|
| IP | `DHCP` |
| Account | `admin` |
| Workload | Graylog syslog server |
| Runs on | DAP |
| Default state | ON |

Graylog syslog server. Usual UDP, TCP and TLS inputs.

A Graylog server with three running inputs: UDP 514, TCP 514 and TLS 6514.

To use TLS on your device, you have to trust the certificate chain.

**Release history**

- v3.3 (New): Syslog server (Graylog)

## MDR-collector

| | |
|---|---|
| IP | `DHCP` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

## ansible

| | |
|---|---|
| IP | `DHCP` |
| Account | `admin` |
| Workload | Ansible jumphost for Ansible CLI automation |
| Runs on | DAP |
| Default state | ON |

Ansible jumphost for Ansible CLI automation. Filled with automation magic from Karsten.

A Linux host preconfigured to run automation with Ansible playbooks.

The OpenShift CLI environment lives here: SSH in as admin and cd to ~/workspace/0499/lab3 to source the environment for oc / kubectl.

:::caution[Known issues]
- [OpenShift: onboard / discover Kubernetes in PPDM](/lab/issues/openshift-onboard/)
:::

**Release history**

- v4.1 (Changed): Relocated Ansible to DAP and enabled automatic startup

## edge-node

| | |
|---|---|
| IP | `DHCP` |
| Account | `N/A` |
| Workload | Native edge node |
| Runs on | democenter level |
| Default state | ON |

_Host system._

Native edge node. Compute and storage for VMs.

**Release history**

- v3.6 (New): Dell Automation Platform with a single edge node. Resource limits mean DAP orchestration runs as a VMware VM; the NativeEdge node runs on Democenter level at the same speed as the other hypervisors
