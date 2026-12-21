---
title: "Red Hat OpenShift cluster"
description: "Systems in segment: Red Hat OpenShift cluster."
sidebar:
  order: 4
---

## openshift console

| | |
|---|---|
| IP | `192.168.1.224` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

Part of the three-node OpenShift cluster with virtualization (see ocp nodes).

## Ansible automation platform

| | |
|---|---|
| IP | `192.168.1.224` |
| Account | `–` |
| Workload | – |
| Runs on | – |
| Default state | not stated |

**Release history**

- v3.1 (New): OpenShift Ansible Automation Platform

## ocp-node1/2/3

| | |
|---|---|
| IP | `192.168.1.121/122/123` |
| Account | `kubeadmin` |
| Workload | OpenShift cluster |
| Runs on | democenter level |
| Default state | OFF |

_Host system._

OpenShift cluster. Kubernetes + virtualization from Red Hat.

Three-node OpenShift cluster with virtualization, intended for demonstrating the Kubernetes and VM workloads in PPDM.

A preconfigured CLI environment is on the ansible host (~/workspace/0499/lab3). A guide for onboarding OpenShift into PPDM is in onboard_openshift_roadmap.md in the repo.

:::caution[Known issues]
- [OpenShift: onboard / discover Kubernetes in PPDM](/lab/issues/openshift-onboard/)
:::

**Release history**

- v3.1 (New): OpenShift Virtualization
- v3.3 (Changed): Updated OpenShift to 4.20.3
- v4.0 (Changed): Not all VMs on VCD Democenter level run by default. Start Nutanix, OpenShift, Hyper-V and the CR vault ESXi manually with self-service VM control
- v4.1 (Changed): Updated OpenShift Container Platform to 4.21
- v4.1 (Changed): Added an OpenShift secondary network (ClusterUserDefinedNetwork)
- v4.1 (Changed): Added the Kubernetes NMState Operator for a physical bridge network for VMs
- v4.1 (Changed): Added a ready-to-run DDVE test template on OpenShift
- v4.3 (Software update): OpenShift cluster bumped to 4.22
