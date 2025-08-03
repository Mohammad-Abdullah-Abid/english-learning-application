# English Learning Pro

A comprehensive English learning application focused on teaching verb tenses through interactive lessons, 3D visualizations, and multiplayer games.

## 🚀 Features

- **Interactive Lessons**: Learn English tenses through engaging, interactive lessons
- **3D Tense Map**: Visualize all English tenses in an immersive 3D environment
- **Multiplayer Games**: Challenge friends in real-time multiplayer quiz games
- **Smart Notepad**: Save words, notes, and track your progress
- **Dictionary Integration**: Double-click any word for instant definitions
- **Progress Tracking**: Monitor your learning with detailed analytics
- **Role-based Access**: Support for Students, Teachers, and Admins

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **React Router** for navigation
- **React Three Fiber** for 3D visualizations
- **Zustand** for state management
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **Supabase** for database and authentication
- **JWT** for token-based authentication
- **Socket.IO** for real-time multiplayer features
- **Multer** for file uploads

### Database
- **Supabase** (PostgreSQL)
- **Supabase Auth** for user management
- **Supabase Storage** for file storage

## 📁 Project Structure

```
english-learning-app/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   ├── config/          # Configuration files
│   │   └── ...
│   ├── package.json
│   └── tailwind.config.js
├── backend/                  # Node.js backend API
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── config/          # Configuration files
│   │   └── ...
│   ├── package.json
│   └── env.example
├── requirement.md           # Detailed project requirements
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### 1. Clone the Repository

```bash
git clone <repository-url>
cd english-learning-app
```

### 2. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and API keys from the project settings
3. Set up the database tables (SQL scripts will be provided in the next step)

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Edit .env with your Supabase credentials
# SUPABASE_URL=your-project-url
# SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
# SUPABASE_ANON_KEY=your-anon-key
# JWT_SECRET=your-jwt-secret

# Start development server
npm run dev
```

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Edit .env with your Supabase credentials
# REACT_APP_SUPABASE_URL=your-project-url
# REACT_APP_SUPABASE_ANON_KEY=your-anon-key

# Start development server
npm start
```

### 5. Database Setup

Run the following SQL in your Supabase SQL editor:

```sql
-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK (role IN ('Admin', 'Teacher', 'Student')) DEFAULT 'Student',
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses table
CREATE TABLE public.courses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    explanation TEXT,
    image_url TEXT,
    course_item TEXT,
    is_visible BOOLEAN DEFAULT TRUE,
    tag TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Questions table
CREATE TABLE public.questions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer TEXT NOT NULL,
    explanation TEXT,
    difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) DEFAULT 'medium',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notes table
CREATE TABLE public.notes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    type TEXT CHECK (type IN ('word', 'course', 'quiz', 'custom')) NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    images TEXT[],
    submitted BOOLEAN DEFAULT FALSE,
    feedback TEXT,
    reviewed_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Word bank table
CREATE TABLE public.word_bank (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    word TEXT NOT NULL,
    definition TEXT,
    example TEXT,
    source_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quiz attempts table
CREATE TABLE public.quiz_attempts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    correct INTEGER DEFAULT 0,
    incorrect INTEGER DEFAULT 0,
    score INTEGER DEFAULT 0,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Games table
CREATE TABLE public.games (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    room_name TEXT NOT NULL,
    passcode TEXT,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    mode TEXT CHECK (mode IN ('speed', 'evaluation')) DEFAULT 'evaluation',
    question_count INTEGER DEFAULT 10,
    creator_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    status TEXT CHECK (status IN ('waiting', 'active', 'finished')) DEFAULT 'waiting',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Participants table
CREATE TABLE public.participants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    game_id UUID REFERENCES public.games(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    score INTEGER DEFAULT 0,
    rank INTEGER,
    UNIQUE(game_id, user_id)
);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.word_bank ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;

-- Add RLS policies here (to be implemented based on requirements)
```

## 🔧 Development

### Backend Development

```bash
cd backend
npm run dev  # Start with nodemon for auto-reload
```

### Frontend Development

```bash
cd frontend
npm start    # Start React development server
```

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests

**Frontend:**
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your-supabase-project-url
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_ANON_KEY=your-supabase-anon-key
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-jwt-key
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_SUPABASE_URL=your-supabase-project-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_WS_URL=ws://localhost:5000
```

## 🎯 Next Steps

1. **Authentication Flow**: Implement complete login/register functionality
2. **Course Management**: Build admin interface for course creation
3. **Quiz Engine**: Develop interactive quiz system
4. **3D Tense Map**: Create immersive 3D visualization
5. **Multiplayer Games**: Implement real-time multiplayer functionality
6. **Notepad System**: Build comprehensive note-taking features
7. **Dictionary Integration**: Add word lookup functionality
8. **Progress Tracking**: Implement analytics and reporting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions, please:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

---

**Happy Learning! 🎓** 