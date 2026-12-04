<p align="center"><img src="assets/icon.png" width="96" alt="HydraDB" /></p>

# n8n-nodes-hydradb

> Unified support is an unpublished rollout preview, not enabled in production.
> Do not publish, import, or deploy it yet. See [rollout contract and offline tests](UNIFIED_ROLLOUT.md).

An [n8n](https://n8n.io) community node for [HydraDB](https://hydradb.com):
ingest knowledge and recall context from your workflows. The node is
dependency-free and uses n8n's built-in HTTP helper.

## Operations

| Operation | What it does |
|-----------|--------------|
| Ingest    | Store a note as knowledge (`text` + optional `title`). |
| Query     | Recall relevant context for a query; returns one item per chunk, with the stored text, score, title, and id. **Kind = Knowledge** reads what Ingest writes. **Kind = Memory** reads memories that other HydraDB tools write (Ingest never writes memories), and needs version 0.2.0 or later. |

## Credentials

The `HydraDB API` credential holds:

- **API Key** (required) - sent as a Bearer token.
- **Database** (required) - the database (tenant) to read and write.
- **Collection** (optional) - a sub-tenant scope.
- **Base URL** (optional) - defaults to `https://api.hydradb.com`.

The connection is verified against `GET /databases`.

## Install

### Self-hosted n8n: Community Nodes

1. In n8n, open **Settings > Community Nodes**.
2. Select **Install a community node**. Enter `n8n-nodes-hydradb`, accept the
   risk note, and select **Install**.
3. Add the **HydraDB** node from the node panel.

n8n 3.x installs only the community nodes that n8n has verified, unless the
instance allows unverified packages. This node is not verified yet. If the
install fails with `Package n8n-nodes-hydradb is not vetted for installation`,
set `N8N_UNVERIFIED_PACKAGES_ENABLED=true` in the n8n environment, restart n8n,
and install again. (Tested with n8n 3.4.2.)

n8n Cloud installs only verified community nodes, so this node is not
available there yet.

### Build from source (contributors)

```bash
npm install
npm run build        # outputs dist/
```

Link the package into n8n's custom directory and restart:

```bash
mkdir -p ~/.n8n/custom
ln -s "$(pwd)" ~/.n8n/custom/n8n-nodes-hydradb
```

The HydraDB node then appears in the node panel.

## Usage

Add the node, pick an operation, and select your HydraDB credential. Ingest
writes a note; Query returns matching context that downstream nodes can read.
