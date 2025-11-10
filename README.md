# 🎯 BidBoard - Landing Page

A waitlist landing page for BidBoard, an RFP discovery platform for software companies.

## 🚀 Live Demo

- **Live Site:** [Add your deployed URL here]
- **Preview:** See `index.html` for standalone version

## 📁 Project Structure

```
bidboard/
├── src/
│   └── BidBoardLanding.jsx    # React component for landing page
├── docs/
│   ├── Business Plan.pdf      # Full business plan
│   └── LANDING_PAGE_COPY.txt  # All marketing copy
├── index.html                 # Standalone HTML version
└── README.md                  # This file
```

## 🛠️ Technologies

- **React** - JSX component
- **Pure HTML/CSS** - Standalone version
- **FormSpree** - Email collection
- **Create.app** - Deployment platform

## ✨ Features

- ✅ Email validation with typo detection
- ✅ FormSpree integration for notifications
- ✅ Responsive design (mobile-friendly)
- ✅ Error handling with visual feedback
- ✅ Loading states
- ✅ Success messages

## 🚀 Quick Start

### Option 1: Deploy JSX (React)

1. Copy `src/BidBoardLanding.jsx`
2. Paste into Create.app or similar platform
3. Deploy!

### Option 2: Deploy HTML

1. Open `index.html`
2. Drag & drop to Netlify/Vercel
3. Done!

## 📧 Email Setup

The landing page uses FormSpree for email notifications.

**Current endpoint:** `https://formspree.io/f/mblqrnjl`

To change:
1. Sign up at https://formspree.io
2. Get your form ID
3. Update line 17 in `BidBoardLanding.jsx`

## 🎨 Customization

### Change Colors

In `BidBoardLanding.jsx`, find the `styles` object:

```javascript
eyebrow: {
  color: '#ff6b35',  // Orange accent
},
ctaButton: {
  background: 'linear-gradient(135deg, #ff6b35 0%, #ff4757 100%)',
},
```

### Change Copy

All text is in the JSX - just search and replace!

## 📊 Validation

Email validation includes:
- ✅ Format checking
- ✅ Typo detection (gmial.com → gmail.com)
- ✅ Fake email blocking (test@test.com)
- ✅ Whitespace trimming

## 🎯 Business Model

**Target:** Software companies (10-500 employees)

**Pricing:**
- Starter: $49/month
- Pro: $99/month
- Enterprise: Custom

## 📈 Success Metrics

Track these to validate the idea:
- 50+ signups in 2 weeks = Good signal
- 10+ interviews scheduled = Great validation
- 5+ willing to pay = Start building!

## 🤝 Contributing

This is a validation project. If you're interested in BidBoard:
1. Sign up on the waitlist
2. Share feedback via email
3. Schedule an interview

## 📄 License

Private project - All rights reserved

## 🔗 Links

- **GitHub:** https://github.com/kaloyan-drinchev/bidboard
- **Live Site:** [Add URL after deployment]

---

**Built with ❤️ for software companies tired of missing RFP opportunities**

