# Security policy

The initial release candidate is under review. Report suspected vulnerabilities privately using GitHub's Security tab / Report a vulnerability once the maintainer enables private reporting. Do not disclose secrets, exploit details or private logs in public issues. If private reporting is not enabled, contact the maintainer via their published GitHub profile and request a private channel without sharing exploit details publicly.

Include affected commit/version, impact, minimal reproduction and suggested mitigation. Never test another person's infrastructure without permission.

The main application has no external runtime dependencies, authentication or tracking. Recipe projects have their own dependencies and risk profiles; review advisory results before using them. Do not execute unfamiliar contributor code on a machine containing production credentials.
