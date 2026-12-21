---
title: "Tools on the launchpad"
description: "Tools preinstalled on the lab launchpad."
sidebar:
  order: 2
---

| Tool | Purpose |
|---|---|
| XCA | Generates your own SSL certificates. The Democenter root CA is pushed via GPO, so Windows members of demo.local trust certificates you create; on Linux, add trust manually. |
| mRemoteNG | Preconfigured SSH and RDP sessions for almost all workloads and systems. |
| Browser | Microsoft Edge is the default. Firefox is installed but not supported everywhere; use it to double-check UI issues. |
| XLaunch (VcXsrv) | X11 server for remote X11 sessions from Linux systems. |
| ppdm-cli | CLI interface for PPDM with multiple launch options. |
| DbGate | UI for MariaDB, MySQL, PostgreSQL and MongoDB; all DB entries are already provided. |
| IBM Data Studio Client | Java UI for the DB2 single-node instance and the Oracle Data Guard cluster. |
| SAP HANA Studio | Java UI for the HANA HXE single-node instance. |
| 2FAGuard | TOTP tool for Windows to scan QR codes when activating 2FA. Don't use your own TOTP tool on your mobile. |
| WinSCP | File transfer to Linux systems; predefined sessions include S3 to nas.demo.local (local artifacts) and SCP to deft.dell.com (remote artifacts). |
| brows3 | Specialized, fast S3 browser. |
