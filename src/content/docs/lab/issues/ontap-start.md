---
title: "ONTAP cluster doesn't start"
description: "After a non-graceful shutdown, the node shows \"Internal error: Cannot open corrupt replicated database.\""
sidebar:
  order: 6
---

**Affected systems:** [ontap-cluster](/lab/systems/broadcom/#ontap-cluster)

After a non-graceful shutdown, the node shows "Internal error: Cannot open corrupt replicated database."

## Fix

1. SSH into both ONTAP nodes via mRemoteNG, then answer Y:

   ```text
   set diag
   ```

2. Then run, answering Y:

   ```text
   system configuration recovery node mroot-state clear -recovery-state all
   ```

3. Wait 60 seconds and try the ontap-cluster web UI. If it still isn't reachable, restart the guest OS of both nodes from the vCenter web UI.
