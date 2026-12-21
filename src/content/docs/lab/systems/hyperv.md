---
title: "MS Hyper-V cluster"
description: "Systems in segment: MS Hyper-V cluster."
sidebar:
  order: 5
---

## SQL01

| | |
|---|---|
| IP | `192.168.1.11` |
| Account | `administrator@demo.local` |
| Workload | SQL 2019 AAG |
| Runs on | hyper-v |
| Default state | OFF |

SQL 2019 AAG.

## SQL02

| | |
|---|---|
| IP | `192.168.1.12` |
| Account | `administrator@demo.local` |
| Workload | SQL 2019 AAG |
| Runs on | hyper-v |
| Default state | OFF |

SQL 2019 AAG.

## scvmm

| | |
|---|---|
| IP | `DHCP` |
| Account | `administrator@demo.local` |
| Workload | System Center Virtual Machine Manager |
| Runs on | hyper-v |
| Default state | ON |

System Center Virtual Machine Manager. Old-style UI for centrally managing VMs.

The old-style way to manage VMs. It can be extended with the NetWorker plugin.

## wac

| | |
|---|---|
| IP | `DHCP` |
| Account | `administrator@demo.local` |
| Workload | Windows Admin Center |
| Runs on | hyper-v |
| Default state | ON |

Windows Admin Center. UI for centrally managing Windows machines.

The option to have an HTML5 UI for managing Windows systems. It must be accessed with Edge; it doesn't work with Firefox.

**Release history**

- v3.1 (Changed): Updated Windows Admin Center

## hv-cluster

| | |
|---|---|
| IP | `192.168.1.27` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

**Release history**

- v3.1 (Changed): Moved all Hyper-V VMs from SMB to a CSV datastore

## hv-node1/2

| | |
|---|---|
| IP | `192.168.1.25+26` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | OFF |

_Host system._

**Release history**

- v3.1 (Changed): Moved all Hyper-V VMs from SMB to a CSV datastore
- v3.1 (Changed): Updated the Hyper-V nodes to Windows 2025
- v4.0 (Changed): Not all VMs on VCD Democenter level run by default. Start Nutanix, OpenShift, Hyper-V and the CR vault ESXi manually with self-service VM control
- v4.1 (Changed): Replaced Hyper-V S2D storage with iSCSI LUNs from nas.demo.local; no local storage on the Hyper-V nodes
