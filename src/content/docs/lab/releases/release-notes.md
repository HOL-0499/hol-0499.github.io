---
title: "Release notes v3.1 to v4.3"
description: "What changed in each lab release."
sidebar:
  order: 1
---

The v4.4 manual has no separate notes for v4.4; it describes the current state of the lab.

## v4.3

* **Software update**: PowerProtect Data Manager 20.3.0.10-11 (SP1) in Prod and Vault *(ppdm-1, vault-ppdm)*
* **Software update**: OpenShift cluster bumped to 4.22 *(ocp-node1/2/3)*
* **Software update**: ppdm-cli 20.3 *(Launchpad)*

## v4.2

* **Software update**: PowerStore OS v5.0.0.2 *(powerstore-1+2)*
* **New**: Extra ESXi server ps-esxi running two separate PowerStore VSA appliances; PowerStore OS 5.x with PPDM 20.3 brings Metro volume support. Power on ps-esxi first. *(ps-esxi, powerstore-1+2, ppdm-1)*
* **Changed**: PowerStore appliances are now two-node systems *(powerstore-1+2)*
* **Removed**: DPC (Data Protection Central) *(dpc)*

## v4.1

* **Software update**: Dell PowerProtect Data Manager 20.3 *(ppdm-1)*
* **Software update**: Dell PowerProtect Cyber Recovery 20.3 *(CR)*
* **Software update**: Dell CyberSense 20.3 *(CS)*
* **Software update**: Dell PowerProtect DD 8.9 *(ddve-01, ddve-02)*
* **Software update**: Dell PowerProtect Multisystem Reporting (MSR) 20.3 *(msr)*
* **Software update**: Dell PowerProtect DD Management Center (DDMC) 8.9 *(ddmc)*
* **New**: Desktop shortcut "personalize my desktop" to add a unique string to the desktop status message *(Launchpad)*
* **New**: Proxmox reintroduced: two-node cluster, PBS, PDM, NFS shared storage from nas.demo.local, no local storage on the nodes *(Proxmox1/2, PBS, PDM, nas)*
* **Changed**: Replaced MinIO with VersityGW
* **Changed**: Updated the PowerScale cluster to OneFS 9.13 LTS *(powerscale)*
* **Changed**: Replaced Hyper-V S2D storage with iSCSI LUNs from nas.demo.local; no local storage on the Hyper-V nodes *(hv-node1/2, nas)*
* **Changed**: Relocated Ansible to DAP and enabled automatic startup *(ansible)*
* **Changed**: Updated OpenShift Container Platform to 4.21 *(ocp-node1/2/3)*
* **Changed**: Added an OpenShift secondary network (ClusterUserDefinedNetwork) *(ocp-node1/2/3)*
* **Changed**: Added the Kubernetes NMState Operator for a physical bridge network for VMs *(ocp-node1/2/3)*
* **Changed**: Added a ready-to-run DDVE test template on OpenShift *(ocp-node1/2/3)*

## v4.0

* **New**: Self-service VM control: power VMs on and off and connect to the console of a running VM (three-dot menu, lower left → Explore)
* **Changed**: Not all VMs on VCD Democenter level run by default. Start Nutanix, OpenShift, Hyper-V and the CR vault ESXi manually with self-service VM control *(NTNX-node1, ocp-node1/2/3, hv-node1/2, vault-esxi)*

## v3.7

* **New**: nas extended with simultaneous SMB / HTTP / S3 access *(nas)*
* **Changed**: Hotfix for PPDM 20.1 *(ppdm-1)*
* **Changed**: Restructured the Edge browser shortcuts, grouped by topic *(Launchpad)*

## v3.6

* **New**: Dell Automation Platform with a single edge node. Resource limits mean DAP orchestration runs as a VMware VM; the NativeEdge node runs on Democenter level at the same speed as the other hypervisors *(DAP, edge-node)*
* **Changed**: Updated SRP components to the latest releases
* **Changed**: Restructured the Edge browser shortcuts, grouped by topic *(Launchpad)*
* **Removed**: Proxmox PVE and PBS *(Proxmox1/2, PBS)*

## v3.5

* **New**: hana01 + hana02 with SLES15 SP7 and HANA 2.0 SPS08 *(hana01, hana02)*
* **Changed**: Updated SRP components to the latest releases

## v3.4

* **New**: 2FAGuard tool for scanning TOTP tokens *(Launchpad)*
* **Changed**: Moved some workloads from Nutanix to Proxmox (check the overview) *(Proxmox1/2, nutanix)*
* **Changed**: Updated SRP components to the latest releases

## v3.3

* **New**: Nutanix Prism Central v7.3 runs by default on the Nutanix cluster (repeated from v3.2 in the manual) *(ntnx-prismcentral)*
* **New**: MSR preinstalled, runs on Nutanix (repeated from v3.2) *(msr)*
* **New**: Proxmox PVE v9.0 installed (repeated from v3.2) *(Proxmox1/2)*
* **New**: Proxmox PBS v4.0 installed (repeated from v3.2) *(PBS)*
* **New**: Syslog server (Graylog) *(syslog)*
* **Changed**: Updated OpenShift to 4.20.3 *(ocp-node1/2/3)*
* **Changed**: Updated DDVE / DDMC to 8.6 *(ddve-01, ddve-02, ddmc)*
* **Changed**: Updated PPDM and CRS to 19.22 *(ppdm-1, CR)*
* **Changed**: Updated CyberSense *(CS)*

## v3.2

* **New**: Nutanix Prism Central v7.3 now runs by default on the Nutanix cluster *(ntnx-prismcentral)*
* **New**: MSR is now preinstalled and runs on Nutanix *(msr)*
* **New**: Proxmox PVE v9.0 installed *(Proxmox1/2)*
* **New**: Proxmox PBS v4.0 installed *(PBS)*
* **Changed**: Nutanix AHV updated to AOS 7.0 *(nutanix, NTNX-node1)*
* **Changed**: HYCU R-Cloud and HYCU updated to v5.2 *(hycu1)*
* **Changed**: Nutanix Move updated to 5.6.0 *(nutanix-move)*
* **Changed**: Moved DPA from VMware to Nutanix *(dpa)*
* **Changed**: Moved DDMC from VMware to Nutanix *(ddmc)*
* **Removed**: ESXi node3 *(esxi01/02)*

## v3.1

* **New**: Nutanix AHV one-node cluster *(nutanix, NTNX-node1)*
* **New**: HYCU R-Cloud *(hycu1)*
* **New**: MariaDB *(mariadb-1)*
* **New**: PostgreSQL *(postgresql)*
* **New**: MongoDB *(mongodb-1)*
* **New**: DbGate, a UI for the databases *(Launchpad)*
* **New**: Rocky 9 / CentOS 9 / SLES15 / Win2025 templates
* **New**: ONTAP 9.15 simulator, two-node cluster *(ontap-cluster)*
* **New**: OpenShift Virtualization *(ocp-node1/2/3)*
* **New**: OpenShift Ansible Automation Platform *(Ansible automation platform)*
* **Changed**: Moved all Hyper-V VMs from SMB to a CSV datastore *(hv-node1/2, hv-cluster)*
* **Changed**: Moved all vault-esxi VMs from the local datastore to the NFS datastore *(vault-esxi)*
* **Changed**: Updated NW / DPC / DDMC / DPA / PPDM / CR / CS to the latest version (March 2025) *(nve-1, dpc, ddmc, dpa, ppdm-1, CR, CS)*
* **Changed**: Updated Windows Admin Center *(wac)*
* **Changed**: Updated the launchpad to Windows 2025 *(Launchpad)*
* **Changed**: Updated the Hyper-V nodes to Windows 2025 *(hv-node1/2)*
* **Removed**: Rancher
* **Removed**: vault-esxi local datastore *(vault-esxi)*

