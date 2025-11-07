# WarpKids Mint (Next.js)

This is a ready-to-deploy Next.js repository for **WarpKids** mint website.
Design inspired by world-computer-club-mint — adapted to your WarpKids contract.

## What it does
- Display main WarpKids image
- Connect MetaMask (Base network)
- Mint by calling `contract.mint()` with **0.00015 ETH** value
- Prevent double-mint check via `hasMinted()` read from contract (client-side)

## How to deploy (Import Git Repository to Vercel)

1. Create a new GitHub repository (e.g. `warpkids-mint`) and push the contents of this project.
2. Go to [Vercel → New Project → Import Git Repository] and pick the repo.
3. In Vercel, set the following Environment Variables (Project Settings → Environment Variables):
   - `NEXT_PUBLIC_BASE_RPC` — e.g. `https://base-mainnet.g.alchemy.com/v2/<ALCHEMY_KEY>`
   - `NEXT_PUBLIC_CONTRACT_ADDRESS` — e.g. `0x104D5224d121323f0E8B9512941b568504155B47`
4. Deploy. After build completes, your site will be live on Vercel.

**Important security note:** Do NOT commit any private API keys. Put any secret (Neynar API key, Alchemy private key) as Vercel environment variables only.

## Local dev (optional)
```bash
npm install
npm run dev
# open http://localhost:3000
```

