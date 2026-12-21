---
title: "Release notes v3.1 to v4.3"
description: "What changed in each lab release."
sidebar:
  order: 1
---

The v4.4 manual has no separate notes for v4.4; it describes the current state of the lab.

## v4.3

- **Software update**: PowerProtect Data Manager 20.3.0.10-11 (SP1) in Prod and Vault _(ppdm-1, vault-ppdm)_
- **Software update**: OpenShift cluster bumped to 4.22 _(ocp-node1/2/3)_
- **Software update**: ppdm-cli 20.3 _(Launchpad)_

## v4.2

- **Software update**: PowerStore OS v5.0.0.2 _(powerstore-1+2)_
- **New**: Extra ESXi server ps-esxi running two separate PowerStore VSA appliances; PowerStore OS 5.x with PPDM 20.3 brings Metro volume support. Power on ps-esxi first. _(ps-esxi, powerstore-1+2, ppdm-1)_
- **Changed**: PowerStore appliances are now two-node systems _(powerstore-1+2)_
- **Removed**: DPC (Data Protection Central) _(dpc)_

## v4.1

- **Software update**: Dell PowerProtect Data Manager 20.3 _(ppdm-1)_
- **Software update**: Dell PowerProtect Cyber Recovery 20.3 _(CR)_
- **Software update**: Dell CyberSense 20.3 _(CS)_
- **Software update**: Dell PowerProtect DD 8.9 _(ddve-01, ddve-02)_
- **Software update**: Dell PowerProtect Multisystem Reporting (MSR) 20.3 _(msr)_
- **Software update**: Dell PowerProtect DD Management Center (DDMC) 8.9 _(ddmc)_
- **New**: Desktop shortcut "personalize my desktop" to add a unique string to the desktop status message _(Launchpad)_
- **New**: Proxmox reintroduced: two-node cluster, PBS, PDM, NFS shared storage from nas.demo.local, no local storage on the nodes _(Proxmox1/2, PBS, PDM, nas)_
- **Changed**: Replaced MinIO with VersityGW
- **Changed**: Updated the PowerScale cluster to OneFS 9.13 LTS _(powerscale)_
- **Changed**: Replaced Hyper-V S2D storage with iSCSI LUNs from nas.demo.local; no local storage on the Hyper-V nodes _(hv-node1/2, nas)_
- **Changed**: Relocated Ansible to DAP and enabled automatic startup _(ansible)_
- **Changed**: Updated OpenShift Container Platform to 4.21 _(ocp-node1/2/3)_
- **Changed**: Added an OpenShift secondary network (ClusterUserDefinedNetwork) _(ocp-node1/2/3)_
- **Changed**: Added the Kubernetes NMState Operator for a physical bridge network for VMs _(ocp-node1/2/3)_
- **Changed**: Added a ready-to-run DDVE test template on OpenShift _(ocp-node1/2/3)_

## v4.0

- **New**: Self-service VM control: power VMs on and off and connect to the console of a running VM (three-dot menu, lower left → Explore)
- **Changed**: Not all VMs on VCD Democenter level run by default. Start Nutanix, OpenShift, Hyper-V and the CR vault ESXi manually with self-service VM control _(NTNX-node1, ocp-node1/2/3, hv-node1/2, vault-esxi)_

## v3.7

- **New**: nas extended with simultaneous SMB / HTTP / S3 access _(nas)_
- **Changed**: Hotfix for PPDM 20.1 _(ppdm-1)_
- **Changed**: Restructured the Edge browser shortcuts, grouped by topic _(Launchpad)_

## v3.6

- **New**: Dell Automation Platform with a single edge node. Resource limits mean DAP orchestration runs as a VMware VM; the NativeEdge node runs on Democenter level at the same speed as the other hypervisors _(DAP, edge-node)_
- **Changed**: Updated SRP components to the latest releases
- **Changed**: Restructured the Edge browser shortcuts, grouped by topic _(Launchpad)_
- **Removed**: Proxmox PVE and PBS _(Proxmox1/2, PBS)_

## v3.5

- **New**: hana01 + hana02 with SLES15 SP7 and HANA 2.0 SPS08 _(hana01, hana02)_
- **Changed**: Updated SRP components to the latest releases

## v3.4

- **New**: 2FAGuard tool for scanning TOTP tokens _(Launchpad)_
- **Changed**: Moved some workloads from Nutanix to Proxmox (check the overview) _(Proxmox1/2, nutanix)_
- **Changed**: Updated SRP components to the latest releases

## v3.3

- **New**: Nutanix Prism Central v7.3 runs by default on the Nutanix cluster (repeated from v3.2 in the manual) _(ntnx-prismcentral)_
- **New**: MSR preinstalled, runs on Nutanix (repeated from v3.2) _(msr)_
- **New**: Proxmox PVE v9.0 installed (repeated from v3.2) _(Proxmox1/2)_
- **New**: Proxmox PBS v4.0 installed (repeated from v3.2) _(PBS)_
- **New**: Syslog server (Graylog) _(syslog)_
- **Changed**: Updated OpenShift to 4.20.3 _(ocp-node1/2/3)_
- **Changed**: Updated DDVE / DDMC to 8.6 _(ddve-01, ddve-02, ddmc)_
- **Changed**: Updated PPDM and CRS to 19.22 _(ppdm-1, CR)_
- **Changed**: Updated CyberSense _(CS)_

## v3.2

- **New**: Nutanix Prism Central v7.3 now runs by default on the Nutanix cluster _(ntnx-prismcentral)_
- **New**: MSR is now preinstalled and runs on Nutanix _(msr)_
- **New**: Proxmox PVE v9.0 installed _(Proxmox1/2)_
- **New**: Proxmox PBS v4.0 installed _(PBS)_
- **Changed**: Nutanix AHV updated to AOS 7.0 _(nutanix, NTNX-node1)_
- **Changed**: HYCU R-Cloud and HYCU updated to v5.2 _(hycu1)_
- **Changed**: Nutanix Move updated to 5.6.0 _(nutanix-move)_
- **Changed**: Moved DPA from VMware to Nutanix _(dpa)_
- **Changed**: Moved DDMC from VMware to Nutanix _(ddmc)_
- **Removed**: ESXi node3 _(esxi01/02)_

## v3.1

- **New**: Nutanix AHV one-node cluster _(nutanix, NTNX-node1)_
- **New**: HYCU R-Cloud _(hycu1)_
- **New**: MariaDB _(mariadb-1)_
- **New**: PostgreSQL _(postgresql)_
- **New**: MongoDB _(mongodb-1)_
- **New**: DbGate, a UI for the databases _(Launchpad)_
- **New**: Rocky 9 / CentOS 9 / SLES15 / Win2025 templates
- **New**: ONTAP 9.15 simulator, two-node cluster _(ontap-cluster)_
- **New**: OpenShift Virtualization _(ocp-node1/2/3)_
- **New**: OpenShift Ansible Automation Platform _(Ansible automation platform)_
- **Changed**: Moved all Hyper-V VMs from SMB to a CSV datastore _(hv-node1/2, hv-cluster)_
- **Changed**: Moved all vault-esxi VMs from the local datastore to the NFS datastore _(vault-esxi)_
- **Changed**: Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025) _(nve-1, dpc, ddmc, dpa, ppdm-1, CR, CS)_
- **Changed**: Updated Windows Admin Center _(wac)_
- **Changed**: Updated the launchpad to Windows 2025 _(Launchpad)_
- **Changed**: Updated the Hyper-V nodes to Windows 2025 _(hv-node1/2)_
- **Removed**: Rancher
- **Removed**: vault-esxi local datastore _(vault-esxi)_
