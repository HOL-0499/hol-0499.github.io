---
title: "PowerStore node goes offline"
description: "The VSA is sensitive about the shared simulated NVRAM (a VMDK). Sometimes it isn't fast enough and the node does a rescue reboot. The PowerStore UI sh"
sidebar:
  order: 1
---

**Affected systems:** [powerstore-1+2](/lab/systems/broadcom/#powerstore-12), [ps-esxi](/lab/systems/broadcom/#ps-esxi)

The VSA is sensitive about the shared simulated NVRAM (a VMDK). Sometimes it isn't fast enough and the node does a rescue reboot. The PowerStore UI shows "NODE A or B entered service mode". One running node is enough to serve all PowerStore services.

## Fix

1. SSH into the affected node via mRemoteNG, then run:

   ```bash
   svc_rescue_state clear
   ```

2. Wait 5–10 seconds, then run:

   ```bash
   svc_node reboot local -f
   ```

3. Wait 5–10 minutes; the error in the PowerStore UI should disappear.
