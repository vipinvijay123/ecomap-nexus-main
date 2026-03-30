# EcoMap Nexus

EcoMap Nexus is a waste management dashboard application built with React, Vite, Tailwind CSS, shadcn/ui, Supabase, and Leaflet maps. Features citizen reporting, admin analytics, worker tasks.

## Local Development

```bash
npm install
npm run dev  # http://localhost:8080
```

## Build & Preview

```bash
npm run build  # outputs to dist/
npm run preview  # http://localhost:4173
```

## Deployment to Vercel or Netlify

### Prerequisites
- Supabase project with anon key.
- Set environment variables:
  - `VITE_SUPABASE_URL`: your-project.supabase.co
  - `VITE_SUPABASE_PUBLISHABLE_KEY`: your anon public key

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. `vercel --prod`
3. Or connect GitHub repo on vercel.com (auto-detects Vite, build: `npm run build`, output: `dist`)

### Netlify
1. `npm run build`
2. Drag `dist/` to netlify.com/drop or connect Git repo.
3. Build command: `npm run build`
4. Publish dir: `dist/`

### Config Files Added
- `vercel.json`: SPA routing rewrites.
- `netlify.toml`: SPA redirects.

## Testing
```bash
npm run test
```

## Structure
- `src/pages/`: Routes (React Router)
- `src/components/dashboard/`: Core UI
- Supabase types: `src/integrations/supabase/`

