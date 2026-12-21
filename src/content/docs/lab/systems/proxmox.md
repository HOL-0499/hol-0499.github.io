---
title: "Proxmox cluster"
description: "Systems in segment: Proxmox cluster."
sidebar:
  order: 7
---

## PDM

| | |
|---|---|
| IP | `192.168.1.92` |
| Account | `root` |
| Workload | Proxmox Datacenter Manager |
| Runs on | proxmox level |
| Default state | ON |

Proxmox Datacenter Manager. For managing multiple Proxmox clusters.

**Release history**

- v4.1 (New): Proxmox reintroduced: two-node cluster, PBS, PDM, NFS shared storage from nas.demo.local, no local storage on the nodes

## PBS

| | |
|---|---|
| IP | `192.168.1.93` |
| Account | `root` |
| Workload | Proxmox Backup Server |
| Runs on | proxmox level |
| Default state | ON |

Proxmox Backup Server. Proxmox's own backup appliance.

**Release history**

- v3.2 (New): Proxmox PBS v4.0 installed
- v3.3 (New): Proxmox PBS v4.0 installed (repeated from v3.2)
- v3.6 (Removed): Proxmox PVE and PBS
- v4.1 (New): Proxmox reintroduced: two-node cluster, PBS, PDM, NFS shared storage from nas.demo.local, no local storage on the nodes

## Proxmox1/2

| | |
|---|---|
| IP | `192.168.1.90+91` |
| Account | `root` |
| Workload | PVE |
| Runs on | democenter level |
| Default state | OFF |

_Host system._

PVE. Proxmox node with KVM hypervisor.

**Release history**

- v3.2 (New): Proxmox PVE v9.0 installed
- v3.3 (New): Proxmox PVE v9.0 installed (repeated from v3.2)
- v3.4 (Changed): Moved some workloads from Nutanix to Proxmox (check the overview)
- v3.6 (Removed): Proxmox PVE and PBS
- v4.1 (New): Proxmox reintroduced: two-node cluster, PBS, PDM, NFS shared storage from nas.demo.local, no local storage on the nodes
