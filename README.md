# 🧠 SENTISWAP

> **The World's First Marketplace for Trading Emotional States**

SENTISWAP is a revolutionary platform where users can record, verify, and trade their emotional states using blockchain technology. Built with Next.js 14, TypeScript, and Solana integration.

![SENTISWAP Banner](https://img.shields.io/badge/SENTISWAP-Emotion%20Marketplace-5b76f2?style=for-the-badge)

## 🌟 Features

### Core Functionality

- **Emotion Recording** - Capture and record your emotional states in real-time
- **Biometric Verification** - Connect wearables for verified emotional data
- **Marketplace** - Buy and sell emotional states with SOL
- **Analytics Dashboard** - Track your emotional patterns and earnings
- **Wallet Integration** - Solana-based transactions with low fees

### Supported Emotions

| Emotion | Description |
|---------|-------------|
| 🧘 Calm | Deep relaxation and tranquility |
| 😊 Happy | Joy and positive emotions |
| 🎯 Focus | Mental clarity and concentration |
| ⚡ Energy | Vitality and motivation |
| 💕 Love | Connection and warmth |
| ☮️ Peace | Inner harmony and balance |
| 🎨 Creative | Inspiration and imagination |
| 💪 Confident | Self-assurance and strength |

### Wearable Support

- Apple Watch
- Oura Ring
- Fitbit
- Garmin
- WHOOP

## 🏗️ Architecture

```
src/
├── app/                    # Next.js 14 App Router
│   ├── api/               # API Routes
│   │   ├── emotions/      # Emotion CRUD operations
│   │   ├── user/          # User management
│   │   └── analytics/     # Analytics endpoints
│   ├── marketplace/       # Marketplace page
│   ├── record/           # Emotion recording
│   ├── dashboard/        # User dashboard
│   ├── profile/          # User profile
│   ├── wallet/           # Wallet management
│   └── devices/          # Wearable connections
├── components/
│   ├── ui/               # Reusable UI components
│   ├── emotion/          # Emotion-specific components
│   ├── layout/           # Layout components
│   ├── marketplace/      # Marketplace components
│   └── wearable/         # Wearable integration
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and constants
├── store/                # Zustand state management
├── types/                # TypeScript types
└── data/                 # Mock data
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Solana wallet (Phantom, Solflare, etc.)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/sentiswap.git

# Navigate to project
cd sentiswap

# Install dependencies
npm install

# Run development server
npm run dev
```

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_RPC_ENDPOINT=https://api.devnet.solana.com
```

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand |
| Animation | Framer Motion |
| Blockchain | Solana Web3.js |
| Icons | Lucide React |
| Charts | Recharts |

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero and features |
| `/marketplace` | Browse and purchase emotions |
| `/record` | Record new emotional states |
| `/dashboard` | View analytics and statistics |
| `/profile` | User profile and listings |
| `/wallet` | Manage SOL and transactions |
| `/devices` | Connect wearable devices |

## 🎨 Design System

SENTISWAP uses a Korean-minimalist design philosophy:

- **Colors**: Soft, sophisticated palette with emotion-specific gradients
- **Typography**: Clean, readable with Pretendard font family
- **Components**: Rounded corners, subtle shadows, glass effects
- **Animations**: Smooth, purposeful micro-interactions

## 💰 Business Model

- **Platform Fee**: 15% per transaction
- **Verification Tiers**: Basic → Biometric → Neural → Premium
- **Premium Features**: Auto-listing, advanced analytics

## 🔒 Security

- Wallet signature verification
- Biometric data encryption
- Transaction verification on-chain
- Privacy-preserving emotion data

## 📊 API Reference

### Emotions API

```typescript
// GET /api/emotions - List all emotions
// POST /api/emotions - Create new listing
// GET /api/emotions/[id] - Get single listing
// PATCH /api/emotions/[id] - Update listing
// DELETE /api/emotions/[id] - Delete listing
// POST /api/emotions/[id]/purchase - Purchase emotion
```

### User API

```typescript
// GET /api/user - Get current user
// POST /api/user - Create/authenticate user
// PATCH /api/user - Update profile
```

### Analytics API

```typescript
// GET /api/analytics - Get user analytics
// POST /api/analytics/record - Record emotion event
```

## 🗺️ Roadmap

- [x] MVP with core marketplace
- [x] Wearable integration (mock)
- [x] Analytics dashboard
- [ ] Real Solana transactions
- [ ] Live biometric streaming
- [ ] Mobile app (React Native)
- [ ] AI emotion prediction
- [ ] AR emotion visualization

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Solana Foundation for blockchain infrastructure
- Open source community for amazing tools
- Early adopters and testers

---

<p align="center">
  <strong>Built with ❤️ for emotional wellness</strong>
</p>

<p align="center">
  <a href="https://sentiswap.io">Website</a> •
  <a href="https://twitter.com/sentiswap">Twitter</a> •
  <a href="https://discord.gg/sentiswap">Discord</a>
</p>
