#!/bin/sh
# Build the site here and publish it on the strawpoll VM (pm2 app "Docs",
# `serve` on :3006, docs.coodo.xyz through the Cloudflare tunnel).
# The build runs here, not on the VM: 2 GB of RAM there, shared with the bot.
# On the agent machine, wrap it: heavy-run sh deploy.sh
set -e
cd "$(dirname "$0")"
git pull --ff-only
npm ci --no-audit --no-fund
ASTRO_TELEMETRY_DISABLED=1 npm run build
# serve reads the files on each request: no pm2 reload (it cut the site
# for ~2 s with 502s)
rsync -a --delete -e "ssh -i $HOME/.ssh/strawpoll_vps" dist/ strawpoll@192.168.1.60:Docs/dist/
