# English Tense Learning App - Requirements Document

## 1. Overview

This application helps users (Students, Teachers, Admins, and Guests) learn English verb tenses through structured lessons, interactive quizzes, 3D visualizations, and multiplayer games.

### Tech Stack:

* **Frontend**: React.js, TailwindCSS, React Router, React Context API (or Zustand)
* **Backend**: Node.js, Express.js, JWT Auth
* **Database**: Supabase (PostgreSQL + Auth + Storage)
* **Authentication**: Supabase Auth + JWT + Refresh Tokens
* **Real-time Multiplayer**: Colyseus or Socket.IO
* **3D Visualizations**: React Three Fiber + Drei
* **External APIs**: DictionaryAPI.dev (for double-click word definitions)

---

## 2. User Roles & Permissions

### Admin

* Manage all courses and quizzes
* View and manage all users
* Access platform-wide statistics and usage reports
* View and manage multiplayer game stats
* Moderate submitted notes and feedback

### Teacher

* Review and evaluate student-submitted notes
* Provide written feedback and comments
* Cannot add or modify courses or questions
* View student progress on submitted notes and quizzes

### Student

* Register/login to access full features
* View and interact with all courses and lessons
* Take quizzes and view performance reports
* Use notepad: write notes, upload images, save words
* Submit notes to teachers and view evaluations
* Participate in multiplayer quiz games

### Guest

* No registration required
* View limited course content (read-only)
* Use notepad and word lookup (session only)
* Take quizzes and play multiplayer games
* Cannot persist any data or submit for evaluation

---

## 3. Authentication Flow

### Registration:

1. User enters Name + Email.
2. Supabase sends a verification email with magic link.
3. After clicking, user lands on password setup page.
4. Upon setting password, redirected to Login screen.

### Login:

* Email + Password fields
* On success, receive JWT and refresh token
* Tokens stored in secure HTTPOnly cookies

### Session Management:

* Automatic session restoration on refresh using refresh token
* Logout clears all local/session data and tokens

### Role Handling:

* Role stored in `users` table
* Middleware validates JWT and role on every protected route

---

## 4. Core Modules

### 4.1 Home Page

* Header with nav: Home, About, Login/Register
* Main: Introduction, Features, 3D tense map preview
* Footer: Contact, Terms, Privacy

### 4.2 User Dashboard

* Dynamic content based on role:

  * Admin: Course manager, stats, user control
  * Teacher: Notes awaiting review, review history
  * Student: Enrolled courses, notepad, quizzes, reports, multiplayer
  * Guest: Notes and quizzes (session only)

### 4.3 Course Management (Admin)

* Create/Edit/Delete courses
* Fields:

  * Title
  * Short title (course item)
  * Course explanation (Markdown or rich text)
  * Upload image
  * Visibility flag (true/false)
  * Tag (e.g., "Tense", "Grammar")

### 4.4 Question Management (Admin)

* Add MCQs to specific courses
* Fields:

  * Course ID (linked)
  * Question text
  * Option A, B, C, D
  * Correct Option
  * Explanation (optional)
  * Difficulty level (easy/medium/hard)

---

## 5. Course Viewing (Student/Guest)

* View course title, explanation, image
* View admin examples (text + image)
* Student options:

  * Add their own sentence (text or upload image)
  * Save to course-specific notes section
  * Submit for teacher feedback (student only)

---

## 6. Quiz Module

### Quiz Setup (Student):

* Choose course
* Choose number of questions
* Set time limit per question (optional)

### Quiz Execution:

* Questions fetched from database
* Timer shown (if applicable)
* Options clickable
* Save progress locally during session

### Quiz Results:

* Total score
* Number of correct/incorrect answers
* Display correct answers
* Save result to Notepad > Reports (only for logged-in users)

---

## 7. Notepad System

### Sections:

* **Word Bank** (from double-click dictionary lookups)
* **Course Notes** (user-created per course)
* **Quiz Reports** (historical performance)
* **Custom Notes** (free-form notes with rich text and images)

### Features:

* Add, edit, delete notes
* Upload and embed images
* Markdown/HTML support
* Save word definitions from dictionary API
* Submit notes for teacher review
* View teacher feedback inline
* Guests: sessionStorage only, no evaluations allowed

---

## 8. Dictionary Integration

### Functionality:

* On any text (course, example, etc.), double-click a word
* Fetch data from: `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
* Show:

  * Part of speech
  * Definition
  * Example usage
* Option to: "Save to Word Bank"

---

## 9. Multiplayer Quiz Game

### Game Creation:

* Room Name (string)
* Room Passcode (string)
* Course selection
* Max players (default: 2–6)
* Number of questions
* Mode:

  * Speed Duel (timed)
  * Evaluation (no time limit)

### Game Lobby:

* Shows all joined players
* Displays room creator and settings
* Auto-start when all players join or allow manual start

### Game Play:

* Real-time question display (WebSocket)
* Timer per question (speed duel)
* Immediate result shown after each question (optional)

### Post-Game:

* Leaderboard: names, scores, ranks
* Show correct answers
* Save game stats to DB for logged-in users

---

## 10. 3D Tense Map

### Axes:

* **X (Time):** Past → Present → Future
* **Y (Aspect):** Simple → Continuous → Perfect → Perfect Continuous
* **Z (Voice):** Active → Passive

### Features:

* Cube per tense
* Clickable block = navigate to lesson
* Tooltip on hover = show structure (e.g., "have been doing")
* Color coding:

  * Time: red, green, blue
  * Aspect: shade variation
  * Voice: Active = front, Passive = back

### Data Model:

```ts
interface TenseNode {
  id: string;
  name: string;
  structure: string;
  time: 'Past' | 'Present' | 'Future';
  aspect: 'Simple' | 'Continuous' | 'Perfect' | 'Perfect Continuous';
  voice: 'Active' | 'Passive';
  position: [number, number, number];
  lessonId: string;
}
```

---

## 11. Supabase Database Tables

### users

* id (UUID)
* name
* email
* password\_hash (handled by Supabase Auth)
* role (Admin, Teacher, Student)
* is\_verified
* created\_at

### courses

* id
* title
* explanation
* image\_url
* course\_item
* is\_visible
* tag

### questions

* id
* course\_id
* question
* option\_a
* option\_b
* option\_c
* option\_d
* correct\_answer
* explanation
* difficulty

### notes

* id
* user\_id
* type (word, course, quiz, custom)
* title
* content (text or HTML)
* images\[]
* submitted
* feedback
* reviewed\_by
* created\_at

### word\_bank

* id
* user\_id
* word
* definition
* example
* source\_url
* created\_at

### quiz\_attempts

* id
* user\_id
* course\_id
* correct
* incorrect
* score
* date

### games

* id
* room\_name
* passcode
* course\_id
* mode
* question\_count
* creator\_id
* status (waiting, active, finished)
* created\_at

### participants

* id
* game\_id
* user\_id
* score
* rank

---

## 12. Future Enhancements

* AI-powered feedback on notes
* Spaced repetition and flashcards
* Audio pronunciation for word bank
* Dark/light mode switch
* Public profile with progress sharing

---

## 13. Environment Variables

```env
REACT_APP_SUPABASE_URL=your-project-url
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

---

## 14. Tasks To Build

1. User Auth Flow with email verification
2. Role-based dashboard routing
3. Admin: Course + Question Management
4. Student: Course Viewer + Custom Notes
5. Quiz Engine: Question picker, Timer, Result
6. Teacher: Note Evaluation and Feedback
7. Multiplayer Engine: Game creation, join, lobby, game loop
8. 3D Tense Map: Navigation + Tooltip + Design
9. Word Lookup: Double click → fetch → save
10. Notepad: Word Bank, Custom Notes, Reports
11. Guest: local/sessionStorage-only mode
12. Admin Panel: User, course, quiz, and game stats

---

## 15. Deployment

* **Frontend**: Vercel or Netlify
* **Backend**: Render, Railway, or Vercel Functions
* **Database & Auth**: Supabase (managed PostgreSQL)
* **Storage**: Supabase Storage for image uploads
* **Domain**: Custom domain with HTTPS and CORS config

---