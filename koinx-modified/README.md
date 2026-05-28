# KoinX - Tax Loss Harvesting Tool

A responsive React + TypeScript application for tax loss harvesting, built for the KoinX Frontend Intern assignment.

## Features
- Pre Harvesting Card — current STCG & LTCG: profits, losses, net, realised gains
- After Harvesting Card — updates in real-time as you select holdings; shows savings
- Holdings Table — all crypto assets with gains, selectable via checkboxes
- Select All / Deselect All with indeterminate state
- View All — toggle to see all holdings beyond preview
- Savings Banner — shows "You're going to save X" when harvesting reduces liability
- Skeleton loaders for both API calls
- Error handling if API fails
- Mobile responsive

## Tech Stack
- React 18 + TypeScript
- Tailwind CSS v3
- Context API (useContext) for state management
- Mock APIs via Promises with simulated delay
- Lucide React for icons

## Folder Structure
```
src/
├── api/mockApi.ts              # Mock Holdings & Capital Gains APIs
├── components/
│   ├── CapitalGainsCard.tsx    # Pre/After harvesting cards
│   └── HoldingsTable.tsx       # Holdings table with checkboxes
├── context/AppContext.tsx      # Global state management
├── types/index.ts              # TypeScript interfaces
├── App.tsx
└── index.css
```

## Setup
```bash
npm install
npm start       # dev server at localhost:3000
npm run build   # production build
```

## Deployment
Deploy the `build/` folder to Vercel or Netlify.

## Assumptions
1. Mock API simulates 600-800ms delay to mimic real network calls
2. Amount to Sell is populated with totalHoldings on row selection
3. savings = preRealisedGains - postRealisedGains (shown only when positive)
4. stcg.gain > 0 added to profits; < 0 absolute value added to losses
5. All amounts in INR
# TaxLossProject
