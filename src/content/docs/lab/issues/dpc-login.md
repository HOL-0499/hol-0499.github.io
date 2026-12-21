---
title: "DPC: UI login not possible"
description: ""
sidebar:
  order: 3
---

**Affected systems:** [dpc](/lab/systems/broadcom/#dpc)



## Fix

1. SSH into DPC via mRemoteNG and start the services:

   ```bash
   sudo /usr/local/dpc/bin/dpc start
   ```

2. Check that all services are active (except FIPS):

   ```bash
   sudo /usr/local/dpc/bin/dpc status
   ```

3. Wait 1–2 minutes and try the UI again.
