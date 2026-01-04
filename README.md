# WavePlan 🎵

A web-based management system specifically designed for music producers to replace messy spreadsheets. WavePlan helps producers manage the complete lifecycle of a song from composition to mastering.

## ✨ Features

- **Project Management**: Track songs with metadata (BPM, key, genre, deadlines)
- **Channel Workflow**: Visual progress tracking for each instrument/track
- **Progress Visualization**: Production pipeline with automatic progress calculation
- **Studio-Themed UI**: Dark mode interface inspired by modern DAWs
- **Mobile-Friendly**: Check your to-do list while in the recording booth
- **Reference Links**: Store Spotify, YouTube, and SoundCloud URLs

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom studio theme
- **UI Components**: Shadcn/UI (Dark Mode default)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Supabase Auth
- **State Management**: TanStack Query + Zustand
- **Icons**: Lucide React

### Core Entities

#### Project (Song)
- Metadata: Title, Artist, BPM, Key, Genre tags
- Status: Pre-Production → Recording → Mixing → Mastering → Done
- Reference URLs for streaming platforms
- Target deadlines and progress tracking

#### Channels (Tracks/Instruments)
- Standard instruments: Drums, Bass, Vocals, Guitars, Keys, Synths
- Custom instrument support
- Workflow states: Idea → Writing → Recorded → Edited → Mix Ready
- Progress visualization and notes

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Supabase account (for auth and hosting)

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd WavePlan
   npm install
   ```

2. **Database setup**
   ```bash
   # Copy environment variables
   cp .env.example .env
   
   # Edit .env with your database credentials
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   ```

3. **Configure Supabase**
   - Create a new Supabase project
   - Add your Supabase URL and keys to `.env`
   - Run the SQL schema in Supabase SQL editor

4. **Start development server**
   ```bash
   npm run dev
   ```

## 📊 Database Schema

### Tables
- `users`: User accounts and authentication
- `projects`: Song/track projects with metadata
- `channels`: Individual instrument tracks per project  
- `standard_instruments`: Predefined instrument categories

### Key Relationships
- Users → Projects (1:Many)
- Projects → Channels (1:Many)
- Automatic progress calculation via SQL views

## 🎨 UI Components

### ChannelRow Component
```tsx
<ChannelRow 
  id="channel_001"
  name="Lead Vocal"
  instrumentType="Lead Vocal" 
  workflowState="Recorded"
  notes="Verse 1 & 2 completed"
  onStateChange={(id, state) => updateChannel(id, state)}
/>
```

### Features:
- ✅ Multi-state progress toggle (5 workflow states)
- ✅ Instrument-specific icons
- ✅ Visual progress bar
- ✅ State color coding
- ✅ Click-to-advance functionality

## 📱 User Experience

### Dashboard
- **Grid View**: Project cards with progress indicators
- **Quick Access**: BPM, key, and status editing
- **Visual Progress**: Production pipeline overview

### Project Detail Page
- **Header Controls**: Quick-edit project metadata
- **Tracking Matrix**: All channels with state toggles
- **Progress Pipeline**: Visual workflow representation
- **Mobile Optimized**: Touch-friendly controls

## 🛠️ Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript validation
npm run db:studio    # Open Prisma Studio
npm run db:migrate   # Run database migrations
```

### Project Structure
```
WavePlan/
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # React components
│   ├── lib/             # Utility functions
│   ├── types/           # TypeScript definitions
│   └── hooks/           # Custom React hooks
├── prisma/
│   └── schema.prisma    # Database schema
├── public/              # Static assets
└── styles/              # Global CSS
```

## 🎯 Roadmap

### Phase 1 (Current)
- [x] Database schema design
- [x] Core UI components
- [x] Project setup and configuration
- [ ] Authentication implementation
- [ ] Basic CRUD operations

### Phase 2
- [ ] Dashboard with project cards
- [ ] Project detail page
- [ ] Channel management
- [ ] Progress tracking

### Phase 3  
- [ ] Mobile responsive design
- [ ] Export functionality
- [ ] Collaboration features
- [ ] Analytics and reporting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`) 
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎵 Built for Producers, by Producers

WavePlan understands the creative workflow of music production. From the initial spark of an idea to the final master, track every step of your musical journey with precision and style.