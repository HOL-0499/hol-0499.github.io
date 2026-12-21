---
title: "Nutanix / Prism Central: no web UI because the CVM doesn't start"
description: "After a non-graceful shutdown of the AOS node, the CVM doesn't start successfully, so ping or SSH to it isn't possible."
sidebar:
  order: 5
---

**Affected systems:** [ntnx-node1-cvm](/lab/systems/nutanix/#ntnx-node1-cvm), [NTNX-node1](/lab/systems/nutanix/#ntnx-node1), [ntnx-prismcentral](/lab/systems/nutanix/#ntnx-prismcentral), [nutanix](/lab/systems/nutanix/#nutanix)

After a non-graceful shutdown of the AOS node, the CVM doesn't start successfully, so ping or SSH to it isn't possible.

## Fix

1. Step 1: SSH into ntnx-node-CVM as user nutanix. This forces the CVM to accept and reuse all existing disks:

   ```bash
   disk_operator mark_disks_usable /dev/sd?
   ```

2. Step 2: SSH into ntnx-node as root and do a hard reset:

   ```bash
   echo b >/proc/sysrq-trigger
   ```

3. Wait 90 seconds and try to reach the CVM. Once SSH works, the Nutanix services take at least 5 minutes to start. Check on the CVM as nutanix:

   ```bash
   cluster status
   ```

4. Prism Central takes another 10 minutes to boot. Be patient.
