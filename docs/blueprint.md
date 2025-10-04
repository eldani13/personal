# **App Name**: Mi Vida Pro 2.0

## Core Features:

- Daily Agenda: Display a view of the day, week, and month with drag-and-drop functionality for tasks and events, and daily reminders, syncing with other modules.
- Task Management: Enable users to create, edit, delete, and mark tasks as complete, with priorities, tags, reminders, filtering, integrated Pomodoro timer, and productivity statistics.
- Personal Finance Tracker: Allow users to record income, expenses, savings goals, and budgets with automatic categorization, visualizations, payment reminders, and JSON export/import.
- Habit Tracker: Create and track daily or weekly habits with visual streaks, rewards, automatic reminders, and gamification.
- Health and Wellness Log: Track sleep, water intake, meals, and exercise with a weekly wellness chart and animated guided breathing or meditation.
- Learning and Knowledge Repository: Register study topics/courses, track progress, jot down ideas, and manage a reading list.
- AI-Powered Daily Reflection Tool: Generate tailored questions to help users reflect and review journal entries for patterns of emotion and generate possible explanations as well as summarize journal entries with AI to help users understand how events are affecting them. The LLM will act as a tool to surface patterns of emotion and explanations.
- Interconnected Modules: All modules interconnect through a shared Zustand store, so progress or events in one module are reflected in others.
- Personal Settings: A section where users can change themes, customize dashboard widgets, backup/export/import data, and set daily goals or focus words.
- Automatic Data Persistence: Persist all data automatically in localStorage or IndexedDB, with an initialization step that loads all saved user data on startup and syncs the global state.
- Mood Tracker: A widget to track the user's mood and display it visually.
- Motivation of the Day: A widget that changes daily with animations or inspiring messages to motivate the user.

## Style Guidelines:

- Primary color: Soft purple (#A899DD) to evoke calm and reflection.
- Background color: Light grey (#F5F3F7), a desaturated version of the primary, for a clean and modern feel.
- Accent color: Pale lavender (#D0BCD5), an analogous color to the primary, offering a gentle contrast.
- Body font: 'Inter', a sans-serif font with a modern look. Headline font: 'Belleza', a sans-serif font with personality.
- Lucide-react icons: Clean, modern icons to represent different modules and actions.
- Dashboard layout with sidebar and topbar: Minimalist design inspired by Notion/Linear/Apple, with soft shadows, rounded borders (2xl), and smooth transitions.
- Framer Motion animations: Subtle animations for transitions and interactions.