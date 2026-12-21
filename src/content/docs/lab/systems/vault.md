---
title: "CR Vault (Broadcom ESXi)"
description: "Systems in segment: CR Vault (Broadcom ESXi)."
sidebar:
  order: 8
---

## vault-vcenter

| | |
|---|---|
| IP | `192.168.1.66` |
| Account | `admin@vsphere.local` |
| Workload | vSphere for the vault |
| Runs on | vmware |
| Default state | ON |

vSphere for the vault. The separate vCenter in the vault.

## CR

| | |
|---|---|
| IP | `192.168.1.60` |
| Account | `crso + cradmin` |
| Workload | PPCR for the vault |
| Runs on | vmware |
| Default state | OFF |

PPCR for the vault. Vault Cyber Recovery manager.

:::caution[Known issues]
- [CR: UI login not possible](/lab/issues/cr-login/)
:::

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)
- v3.3 (Changed): Updated PPDM and CRS to 19.22
- v4.1 (Software update): Dell PowerProtect Cyber Recovery 20.3

## vault-ppdm

| | |
|---|---|
| IP | `192.168.1.69` |
| Account | `root/(redacted)` |
| Workload | PPDM for the vault |
| Runs on | vmware |
| Default state | OFF |

PPDM for the vault. PPDM is waiting in the install screen.

:::note[Account exceptions]
- OS level: root / (redacted)
- App level: admin / (redacted)
:::

**Release history**

- v4.3 (Software update): PowerProtect Data Manager 20.3.0.10-11 (SP1) in Prod and Vault

## CS

| | |
|---|---|
| IP | `192.168.1.61` |
| Account | `admin` |
| Workload | CyberSense |
| Runs on | vmware |
| Default state | OFF |

CyberSense. Optional deep forensics.

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)
- v3.3 (Changed): Updated CyberSense
- v4.1 (Software update): Dell CyberSense 20.3

## Vault-ddve

| | |
|---|---|
| IP | `192.168.1.67` |
| Account | `sysadmin` |
| Workload | PPDD for the vault |
| Runs on | vmware |
| Default state | OFF |

PPDD for the vault. The separate protection target.

## vault-esxi

| | |
|---|---|
| IP | `192.168.1.65` |
| Account | `root` |
| Workload | ESXi |
| Runs on | democenter level |
| Default state | OFF |

_Host system._

ESXi. For simulating a CR vault area.

**Release history**

- v3.1 (Changed): Moved all vault-esxi VMs from the local datastore to the NFS datastore
- v3.1 (Removed): vault-esxi local datastore
- v4.0 (Changed): Not all VMs on VCD Democenter level run by default. Start Nutanix, OpenShift, Hyper-V and the CR vault ESXi manually with self-service VM control
