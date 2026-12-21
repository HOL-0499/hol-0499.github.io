---
title: "Nutanix AHV cluster"
description: "Systems in segment: Nutanix AHV cluster."
sidebar:
  order: 3
---

## nutanix

| | |
|---|---|
| IP | `192.168.1.80` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

A single-node Nutanix cluster running Nutanix's AHV hypervisor (a kind of KVM).

Every Nutanix node runs a control VM (CVM) that controls the underlying node. Limited resources are available.

:::caution[Known issues]
- [Nutanix / Prism Central: no web UI because the CVM doesn't start](/lab/issues/nutanix-cvm/)
:::

**Release history**

- v3.1 (New): Nutanix AHV one-node cluster
- v3.2 (Changed): Nutanix AHV updated to AOS 7.0
- v3.4 (Changed): Moved some workloads from Nutanix to Proxmox (check the overview)

## ntnx-node1-cvm

| | |
|---|---|
| IP | `192.168.1.82` |
| Account | `nutanix` |
| Workload | Nutanix CVM |
| Runs on | nutanix |
| Default state | ON |

Nutanix CVM. Controls the AHV node.

Every Nutanix node runs a control VM (CVM) that controls the underlying node.

:::caution[Known issues]
- [Nutanix / Prism Central: no web UI because the CVM doesn't start](/lab/issues/nutanix-cvm/)
:::

## ntnx-prismcentral

| | |
|---|---|
| IP | `192.168.1.83` |
| Account | `admin` |
| Workload | Nutanix Prism Central |
| Runs on | nutanix |
| Default state | ON |

Nutanix Prism Central. Like a vCenter.

A "manager of managers", similar to vCenter. Prism Central (PC) can control multiple Nutanix clusters.

:::caution[Known issues]
- [Nutanix / Prism Central: no web UI because the CVM doesn't start](/lab/issues/nutanix-cvm/)
:::

**Release history**

- v3.2 (New): Nutanix Prism Central v7.3 now runs by default on the Nutanix cluster
- v3.3 (New): Nutanix Prism Central v7.3 runs by default on the Nutanix cluster (repeated from v3.2 in the manual)

## hycu1

| | |
|---|---|
| IP | `192.168.1.85` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

**Release history**

- v3.1 (New): HYCU R-Cloud
- v3.2 (Changed): HYCU R-Cloud and HYCU updated to v5.2

## NTNX-node1

| | |
|---|---|
| IP | `192.168.1.81` |
| Account | `root` |
| Workload | Nutanix WebUI |
| Runs on | democenter level |
| Default state | OFF |

_Host system._

Nutanix WebUI. Nutanix hypervisor aka. AHV.

A single-node Nutanix cluster running AHV. Every Nutanix node runs a CVM that controls it.

:::caution[Known issues]
- [Nutanix / Prism Central: no web UI because the CVM doesn't start](/lab/issues/nutanix-cvm/)
:::

**Release history**

- v3.1 (New): Nutanix AHV one-node cluster
- v3.2 (Changed): Nutanix AHV updated to AOS 7.0
- v4.0 (Changed): Not all VMs on VCD Democenter level run by default. Start Nutanix, OpenShift, Hyper-V and the CR vault ESXi manually with self-service VM control

## nutanix-move

| | |
|---|---|
| IP | `Not shown in graphic` |
| Account | `nutanix` |
| Workload | Nutanix Move |
| Runs on | nutanix |
| Default state | OFF |

Nutanix Move. Migrate VMs from other hypervisors to Nutanix.

**Release history**

- v3.2 (Changed): Nutanix Move updated to 5.6.0
