# BuilderOS — Deployment Guide

## Stack
- **Frontend**: React (Vite) → Vercel
- **Backend**: Node.js/Express → Render or Railway
- **Database**: MongoDB Atlas

---

## 1. MongoDB Atlas

1. Create free M0 cluster at https://cloud.mongodb.com
2. Add a database user (username + password)
3. Whitelist `0.0.0.0/0` for cloud access
4. Copy the connection string → use as `MONGODB_URI`

---

## 2. Backend → Render

1. Push code to GitHub
2. Create new **Web Service** on https://render.com
3. Connect your repo, set root to `builderios-backend/`
4. **Build command**: `npm install`
5. **Start command**: `node src/server.js`
6. **Environment variables** (from `.env.example`):
   ```
   NODE_ENV=production
   PORT=5000
   CLIENT_URL=https://your-app.vercel.app
   MONGODB_URI=<atlas connection string>
   JWT_SECRET=<64-char random hex>
   JWT_REFRESH_SECRET=<64-char random hex>
   AI_PROVIDER=mock
   ```
7. Note your service URL: `https://builderios-api.onrender.com`

### Railway (alternative)
1. `railway login && railway init`
2. Set env vars: `railway variables set KEY=VALUE ...`
3. Deploy: `railway up`

---

## 3. Frontend → Vercel

1. Push code to GitHub
2. Import project at https://vercel.com/new
3. Set **Root Directory** to `builderios-frontend/`
4. **Framework**: Vite (auto-detected)
5. **Environment variables**:
   ```
   VITE_API_URL=https://builderios-api.onrender.com/api
   ```
6. Deploy — `vercel.json` handles SPA routing automatically

---

## 4. Generate JWT secrets

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
# Run twice — one for JWT_SECRET, one for JWT_REFRESH_SECRET
```

---

## 5. Demo data (optional)

```bash
cd builderios-backend
MONGODB_URI=<your-atlas-uri> node src/seed/demo.js
# Creates: demo@builderios.com / Demo1234
```

---

## 6. Plug in real AI (optional)

In backend env vars, change:
```
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
```
No other code changes needed — `ai.service.js` handles the swap.

---

## Cost at launch (~$0–5/mo)

| Service        | Free tier    | Paid trigger      |
|----------------|-------------|-------------------|
| Vercel         | Free         | >100GB bandwidth  |
| Render         | Free (sleeps)| $7/mo for always-on |
| MongoDB Atlas  | M0 512MB     | M10 $57/mo at scale |
| Railway        | $5/mo        | Usage-based       |
