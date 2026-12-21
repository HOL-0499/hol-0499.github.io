---
title: "HOL-0499 lab environment v4.4"
description: "Overview of the HOL-0499 lab: systems, segments and ground rules."
sidebar:
  order: 1
---

A lab that represents a more or less realistic customer environment with several workloads.

| Systems | Default ON | Default OFF | Known issues |
|---|---|---|---|
| 59 | 19 | 33 | 7 |

:::caution[Before you start]
- Read the [release notes](/lab/releases/release-notes/) first. The manual asks for this.
- Always use FQDNs. The usual DNS suffix is `*.demo.local`.
- Default OFF systems must be started with self-service VM control (since v4.0).
- Account passwords: the lab default is documented in the lab manual. Exceptions are listed on each system.
:::

## Segments
| Segment | Systems |
|---|---|
| [Broadcom ESXi cluster](/lab/systems/broadcom/) | 24 |
| [prod vm network (Democenter level)](/lab/systems/services/) | 4 |
| [Nutanix AHV cluster](/lab/systems/nutanix/) | 6 |
| [Red Hat OpenShift cluster](/lab/systems/openshift/) | 3 |
| [MS Hyper-V cluster](/lab/systems/hyperv/) | 6 |
| [Dell Automation Platform](/lab/systems/dapp/) | 7 |
| [Proxmox cluster](/lab/systems/proxmox/) | 3 |
| [CR Vault (Broadcom ESXi)](/lab/systems/vault/) | 6 |

VLAN2 (`192.168.2.x/24`) carries the storage network for iSCSI, NVMe/TCP and replication.

## Where to go next
- [Actual issues and solutions](/lab/issues/powerstore-offline/): seven known problems, each with a fix.
- [Systems](/lab/systems/broadcom/): every system by segment.
- [Release notes](/lab/releases/release-notes/) and [component matrix](/lab/releases/component-matrix/).
- [Tools on the launchpad](/lab/tools/).
