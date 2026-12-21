---
title: "OpenShift: onboard / discover Kubernetes in PPDM"
description: "Onboard and discover K8s, then patch and approve the install plan."
sidebar:
  order: 2
---

**Affected systems:** [ocp-node1/2/3](/lab/systems/openshift/#ocp-node123), [ppdm-1](/lab/systems/broadcom/#ppdm-1), [ansible](/lab/systems/dapp/#ansible)

Onboard and discover K8s, then patch and approve the install plan.

## Fix

1. On the ansible host, onboard into PPDM (envrc exports PPDM_RBAC_SOURCE):

   ```bash
   cd ~/workspace/0499/lab3
   ansible-playbook ~/workspace/ansible_ppdm/130.1_playbook_rbac_add_k8s_to_ppdm.yaml
   ```
