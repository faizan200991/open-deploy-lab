# Architecture

```mermaid
flowchart LR
  A[Community JSON and recipe files] --> B[Schema and path validation]
  B --> C[Node static build]
  C --> D[HTML pages and ZIP archives]
  C --> E[Versioned JSON catalog]
  E --> F[Browser wizard and filters]
  A --> G[Local CLI]
```

The static build is intentionally dependency-free. HTML is rendered before browser JavaScript; a small module provides interactive features. Content and code are separated so contributors can update independent records. The CLI never executes recipe code. The build packages only manifest-listed files and the MIT license. No cloud keys or service accounts are required.

Runtime verification is independent of content validation. The catalog validator checks the structure of evidence, not its truth; maintainers must review original logs and references. A successful local test is not a cloud deployment.
