---
title: "CR: UI login not possible"
description: "The web UI isn't responsive. Option 1: if the CR VM console shows only a blinking cursor, reset or power off/on the VM until the login prompt appears."
sidebar:
  order: 4
---

**Affected systems:** [CR](/lab/systems/vault/#cr)

The web UI isn't responsive. Option 1: if the CR VM console shows only a blinking cursor, reset or power off/on the VM until the login prompt appears. Option 2 follows.

## Fix

1. SSH into CR via mRemoteNG and check how many containers are running:

   ```bash
   sudo docker ps
   ```

2. If only 2 are running, run (use the default lab password (see lab manual)):

   ```bash
   sudo /opt/dellemc/cr/bin/crsetup.sh --verifypassword
   ```

3. Then run:

   ```bash
   sudo /opt/dellemc/cr/bin/crsetup.sh --address
   ```

4. Wait 1–2 minutes and try the UI again.
