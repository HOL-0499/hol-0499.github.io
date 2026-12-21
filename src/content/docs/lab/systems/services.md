---
title: "prod vm network (Democenter level)"
description: "Systems in segment: prod vm network (Democenter level)."
sidebar:
  order: 2
---

## Launchpad

| | |
|---|---|
| IP | `192.168.1.2` |
| Account | `administrator@demo.local` |
| Workload | Your jumpbox; AD controller for demo.local, plus DHCP and DNS |
| Runs on | democenter level |
| Default state | ON |

_Host system._

Your jumpbox; AD controller for demo.local, plus DHCP and DNS.

The initial place for accessing the 0499 lab environment. It runs the AD controller role for demo.local, plus a DHCP and a DNS server.

The DHCP lease pool is 192.168.1.100 to 192.168.1.199. All addresses below 192.168.1.100 are manual: check for duplicate IPs and correct DNS entries yourself.

DHCP updates hostnames from Linux and Windows clients in DNS automatically, so name resolution works for VMs you deploy. Any manually configured IP has to be maintained in DNS by hand.

**Release history**

- v3.1 (New): DbGate, a UI for the databases
- v3.1 (Changed): Updated the launchpad to Windows 2025
- v3.4 (New): 2FAGuard tool for scanning TOTP tokens
- v3.6 (Changed): Restructured the Edge browser shortcuts, grouped by topic
- v3.7 (Changed): Restructured the Edge browser shortcuts, grouped by topic
- v4.1 (New): Desktop shortcut "personalize my desktop" to add a unique string to the desktop status message
- v4.3 (Software update): ppdm-cli 20.3

## ddve-01

| | |
|---|---|
| IP | `192.168.1.30+31` |
| Account | `sysadmin` |
| Workload | PP DataDomain |
| Runs on | democenter level |
| Default state | ON |

_Host system._

PP DataDomain. Primary protection target.

**Release history**

- v3.3 (Changed): Updated DDVE / DDMC to 8.6
- v4.1 (Software update): Dell PowerProtect DD 8.9

## ddve-02

| | |
|---|---|
| IP | `192.168.1.32+33` |
| Account | `sysadmin` |
| Workload | PP DataDomain |
| Runs on | democenter level |
| Default state | ON |

_Host system._

PP DataDomain. Secondary protection target.

**Release history**

- v3.3 (Changed): Updated DDVE / DDMC to 8.6
- v4.1 (Software update): Dell PowerProtect DD 8.9

## nas

| | |
|---|---|
| IP | `Not shown in graphic` |
| Account | `admin` |
| Workload | NFS / SMB / HTTP / S3 central datastore |
| Runs on | democenter level |
| Default state | ON |

_Host system._

NFS / SMB / HTTP / S3 central datastore. Rocky Linux and ZFS.

Runs Rocky Linux and does the NFS datastore job for the ESXi servers. Don't touch it.

Artifacts are also available over SMB, HTTP and S3 with simultaneous access:

SMB: on the launchpad, drive Z: or \\nas.demo.local\artifacts\artifacts. HTTP: http://nas.demo.local. S3: http://nas.demo.local:9000/artifacts (for example with WinSCP or brows3).

**Release history**

- v3.7 (New): nas extended with simultaneous SMB / HTTP / S3 access
- v4.1 (New): Proxmox reintroduced: two-node cluster, PBS, PDM, NFS shared storage from nas.demo.local, no local storage on the nodes
- v4.1 (Changed): Replaced Hyper-V S2D storage with iSCSI LUNs from nas.demo.local; no local storage on the Hyper-V nodes
