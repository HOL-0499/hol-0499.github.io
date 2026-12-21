---
title: "Broadcom ESXi cluster"
description: "Systems in segment: Broadcom ESXi cluster."
sidebar:
  order: 1
---

## vCenter01

| | |
|---|---|
| IP | `192.168.1.3` |
| Account | `admin@vsphere.local` |
| Workload | vSphere |
| Runs on | democenter level |
| Default state | ON |

vSphere. The production vCenter.

Use either admin@vsphere.local or Windows session authentication. administrator@vsphere.local is locked due to the license agreement with Broadcom.

If you need user accounts in vSphere, use AD users from demo.local.

## ppdm-1

| | |
|---|---|
| IP | `192.168.1.50` |
| Account | `admin` |
| Workload | PP Data Manager |
| Runs on | vmware |
| Default state | OFF |

PP Data Manager. Next-gen data protection with genAI.

Freshly installed, with only the vcenter01 asset configured.

It does TSDM protection of all vSphere VMs, so if you mess something up, stay cool: you have a backup.

The report and index engines are already deployed. ppdm-cli is available (see ppdm-cli.md in the repo).

:::caution[Known issues]
- [OpenShift: onboard / discover Kubernetes in PPDM](/lab/issues/openshift-onboard/)
:::

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)
- v3.3 (Changed): Updated PPDM and CRS to 19.22
- v3.7 (Changed): Hotfix for PPDM 20.1
- v4.1 (Software update): Dell PowerProtect Data Manager 20.3
- v4.2 (New): Extra ESXi server ps-esxi running two separate PowerStore VSA appliances; PowerStore OS 5.x with PPDM 20.3 brings Metro volume support. Power on ps-esxi first.
- v4.3 (Software update): PowerProtect Data Manager 20.3.0.10-11 (SP1) in Prod and Vault

## ppdm-1-report

| | |
|---|---|
| IP | `192.168.1.52` |
| Account | `NA` |
| Workload | PPDM report node |
| Runs on | vmware |
| Default state | OFF |

PPDM report node.

## ppdm-1-search

| | |
|---|---|
| IP | `192.168.1.51` |
| Account | `NA` |
| Workload | PPDM search node |
| Runs on | vmware |
| Default state | OFF |

PPDM search node.

## hana01

| | |
|---|---|
| IP | `DHCP` |
| Account | `H01adm` |
| Workload | HANA HXE 2.0 SPS08 |
| Runs on | vmware |
| Default state | OFF |

HANA HXE 2.0 SPS08. User SYSTEM for backup.

**Release history**

- v3.5 (New): hana01 + hana02 with SLES15 SP7 and HANA 2.0 SPS08

## hana02

| | |
|---|---|
| IP | `DHCP` |
| Account | `H02adm` |
| Workload | HANA HXE 2.0 SPS08 |
| Runs on | vmware |
| Default state | OFF |

HANA HXE 2.0 SPS08. User SYSTEM for backup.

**Release history**

- v3.5 (New): hana01 + hana02 with SLES15 SP7 and HANA 2.0 SPS08

## ontap-cluster

| | |
|---|---|
| IP | `192.168.1.70` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

ONTAP two-node simulator cluster with no shared backend (a simulator limit).

Manage it through the virtual cluster name ontap-cluster.demo.local or IP 192.168.1.70. Some storage virtual machines for CIFS, NFS and iSCSI are already prepared.

Try a DNAS backup with PPDM, or import external ONTAP storage with PowerStore.

:::caution[Known issues]
- [ONTAP cluster doesn't start](/lab/issues/ontap-start/)
:::

**Release history**

- v3.1 (New): ONTAP 9.15 simulator, two-node cluster

## powerstore-1+2

| | |
|---|---|
| IP | `192.168.1.40+45` |
| Account | `admin` |
| Workload | PowerStore OS |
| Runs on | vmware |
| Default state | OFF |

PowerStore OS. Block workload for PPDM Storage Direct and DNAS; joined to the demo.local AD.

You need to power on the ps-esxi VM first.

Freshly deployed with the initial network configuration done. Both systems are ready to be connected for replication and Metro.

The storage network for iSCSI, NVMe/TCP and replication is in VLAN2. To consume storage, configure your device on VLAN2.

Intended for demonstrating the synergy between Dell primary storage and backup storage, orchestrated by PowerProtect. With PowerStore OS 5.0.0.2 and PPDM 20.3, Metro volumes can be protected.

The PowerStore VSAs also run NAS services, ready to demonstrate the PPDM DNAS feature tightly integrated with PowerStore.

:::caution[Known issues]
- [PowerStore node goes offline](/lab/issues/powerstore-offline/)
:::

**Release history**

- v4.2 (Software update): PowerStore OS v5.0.0.2
- v4.2 (New): Extra ESXi server ps-esxi running two separate PowerStore VSA appliances; PowerStore OS 5.x with PPDM 20.3 brings Metro volume support. Power on ps-esxi first.
- v4.2 (Changed): PowerStore appliances are now two-node systems

## nve-1

| | |
|---|---|
| IP | `192.168.1.55` |
| Account | `administrator` |
| Workload | NetWorker |
| Runs on | vmware |
| Default state | OFF |

NetWorker. Legacy data protection.

Freshly installed, with only vcenter01 configured for image backup.

It does VADP protection of all vSphere VMs, so you have a backup if something goes wrong.

:::note[Account exceptions]
- NVE upgrade root passphrase: "(see lab manual)" (without exclamation mark)
:::

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)

## nve-1-vproxy

| | |
|---|---|
| IP | `192.168.1.56` |
| Account | `admin` |
| Workload | vProxy |
| Runs on | vmware |
| Default state | OFF |

vProxy.

## powerscale

| | |
|---|---|
| IP | `192.168.1.43` |
| Account | `root` |
| Workload | Isilon OneFS |
| Runs on | vmware |
| Default state | OFF |

Isilon OneFS. NAS workload for PPDM DNAS; joined to the demo.local AD.

Freshly deployed and joined to the demo.local AD domain. It has some files in the \\powerscale\data SMB share.

Intended for demonstrating the DNAS workload in PPDM.

**Release history**

- v4.1 (Changed): Updated the PowerScale cluster to OneFS 9.13 LTS

## postgresql

| | |
|---|---|
| IP | `DHCP` |
| Account | `root` |
| Workload | PostgreSQL |
| Runs on | vmware |
| Default state | OFF |

PostgreSQL. Use DbGate to access the DB with a UI.

**Release history**

- v3.1 (New): PostgreSQL

## mariadb-1

| | |
|---|---|
| IP | `DHCP` |
| Account | `root` |
| Workload | MariaDB |
| Runs on | vmware |
| Default state | OFF |

MariaDB. Use DbGate to access the DB with a UI.

**Release history**

- v3.1 (New): MariaDB

## mongodb-1

| | |
|---|---|
| IP | `DHCP` |
| Account | `root` |
| Workload | MongoDB |
| Runs on | vmware |
| Default state | OFF |

MongoDB. Use DbGate to access the DB with a UI.

**Release history**

- v3.1 (New): MongoDB

## DAP

| | |
|---|---|
| IP | `192.168.1.10` |
| Account | `admin` |
| Workload | Dell Automation Platform aka. DAP |
| Runs on | vmware |
| Default state | ON |

Dell Automation Platform aka. DAP. Portal and orchestrator.

**Release history**

- v3.6 (New): Dell Automation Platform with a single edge node. Resource limits mean DAP orchestration runs as a VMware VM; the NativeEdge node runs on Democenter level at the same speed as the other hypervisors

## file

| | |
|---|---|
| IP | `DHCP` |
| Account | `administrator@demo.local` |
| Workload | Windows 2022 file server |
| Runs on | vmware |
| Default state | OFF |

Windows 2022 file server. Central file server.

## exchange1 +2

| | |
|---|---|
| IP | `192.168.18 + 19` |
| Account | `administrator@demo.local` |
| Workload | Exchange 2019 DAG |
| Runs on | vmware |
| Default state | OFF |

Exchange 2019 DAG. Clustered mail system.

This Exchange DAG lets you send and receive email internally only. It does not (yet) relay any SMTP mail.

The IP-less DAG is named mail.demo.local and resides on two nodes, exchange1 and exchange2. Some systems already send email (ASUPs, for example). Try configuring it for your workload.

## sql03 + 04

| | |
|---|---|
| IP | `192.168.1.20 + 21` |
| Account | `administrator@demo.local` |
| Workload | SQL 2022 AAG |
| Runs on | vmware |
| Default state | OFF |

SQL 2022 AAG.

## ora1+2

| | |
|---|---|
| IP | `DHCP` |
| Account | `root or oracle` |
| Workload | Oracle 19c Data Guard: ora1 active, ora2 standby |
| Runs on | vmware |
| Default state | OFF |

Oracle 19c Data Guard: ora1 active, ora2 standby. Use Data Studio Client to access the DB with a UI.

## DB2

| | |
|---|---|
| IP | `DHCP` |
| Account | `root or db2inst1` |
| Workload | IBM DB2 |
| Runs on | vmware |
| Default state | OFF |

IBM DB2. Use Data Studio Client to access the DB with a UI.

## mysql-01

| | |
|---|---|
| IP | `DHCP` |
| Account | `root` |
| Workload | MySQL |
| Runs on | vmware |
| Default state | OFF |

MySQL. Use DbGate to access the DB with a UI.

## esxi01/02

| | |
|---|---|
| IP | `192.168.1.4-5` |
| Account | `root` |
| Workload | ESXi |
| Runs on | democenter level |
| Default state | ON |

_Host system._

ESXi. All usual workloads.

**Release history**

- v3.2 (Removed): ESXi node3

## ps-esxi

| | |
|---|---|
| IP | `192.168.1.6` |
| Account | `root` |
| Workload | ESXi |
| Runs on | democenter level |
| Default state | OFF |

_Host system._

ESXi. Dedicated to the PowerStores.

Power this host on first if you want to use PowerStore. Since v4.2 it runs the two separate PowerStore VSA appliances.

:::caution[Known issues]
- [PowerStore node goes offline](/lab/issues/powerstore-offline/)
:::

**Release history**

- v4.2 (New): Extra ESXi server ps-esxi running two separate PowerStore VSA appliances; PowerStore OS 5.x with PPDM 20.3 brings Metro volume support. Power on ps-esxi first.

## dpc

| | |
|---|---|
| IP | `Not shown in graphic` |
| Account | `administrator@dpc.local` |
| Workload | DPC, discontinued |
| Runs on | vmware |
| Default state | OFF |

DPC, discontinued.

Freshly deployed, nothing configured.

:::caution[Known issues]
- [DPC: UI login not possible](/lab/issues/dpc-login/)
:::

**Release history**

- v3.1 (Changed): Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025)
- v4.2 (Removed): DPC (Data Protection Central)
