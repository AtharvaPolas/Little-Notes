# Little Notes

Little Notes is a personal note-taking app for capturing and organizing thoughts, plans, and reminders. It supports creating, editing, searching, and deleting notes in a simple writing workspace.

## Features

- Create notes with a title and content
- Browse notes with a content preview and date
- Edit and delete notes (deletion asks for confirmation)
- Search notes by title or content
- See word and character counts while writing
- View note counts, loading and empty states, save feedback, and error messages
- Responsive layout for desktop and smaller screens

## Screenshots

### Editing a note

![Little Notes showing a saved note in the editor](docs/screenshots/Screenshot%202026-12-20%20at%202.41.35%E2%80%AFPM.png)

### Starting a new note

![Little Notes showing the new note editor](docs/screenshots/Screenshot%202026-12-20%20at%202.41.48%E2%80%AFPM.png)

### Delete confirmation

![Little Notes delete confirmation dialog](docs/screenshots/Screenshot%202026-12-20%20at%202.42.04%E2%80%AFPM.png)

## Tech stack

- **Frontend:** React, React DOM, Vite, Lucide React, CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Other:** dotenv, Nodemon, Google Fonts (DM Sans, DM Mono, Playfair Display)

## Project structure

```text
.
├── .gitignore
├── README.md
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── config/db.js
│       ├── controllers/notesControllers.js
│       ├── models/Note.js
│       ├── routes/notesRoutes.js
│       └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        └── styles.css
```

## Getting started

### Prerequisites

- Node.js and npm
- A MongoDB database, either local or hosted (for example, MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/AtharvaPolas/Little-Notes.git
cd Little-Notes
```

### 2. Configure and start the backend

Create `backend/.env` with your MongoDB connection string and desired port:

```env
PORT=8080
MONGO_URL=mongodb://127.0.0.1:27017/little-notes
```

For MongoDB Atlas, use your Atlas connection string as the value of `MONGO_URL`.

Then install dependencies and start the backend:

```bash
cd backend
npm install
npm run dev
```

The backend listens on the port specified by `PORT`.

### 3. Start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite. In development, Vite proxies `/notes` requests to `http://localhost:8080`, so the backend should be running on port 8080.

## 🧪 Testing

-  Create a new note and verify that it is saved.
-  Retrieve all notes from the database.
-  Open and edit an existing note.
-  Delete a note and verify its removal.
-  Search notes using titles and content.
-  Verify word and character counts.
-  Test invalid note inputs.
-  Test behavior when the backend or database is unavailable.
-  Check the responsive layout on different screen sizes.

**Testing tools:** Postman, browser-based testing.

## 🤖 AI-Assisted Development – Code0

Code0 VS Code Extension was selected as the AI development assistant for this project.

### Prompt 1 – React components

"Analyze my React application and explain how the main components are structured. Suggest improvements to component organization, state management, and code reusability. Do not modify anything without explaining the changes."

### Prompt 2 – Mongoose schema

"Analyze my Mongoose Note model. Explain each schema field, its data type, validation rules, and how it interacts with the Express controllers. Identify any potential improvements."

### Prompt 3 – Code review

"Review my Little Notes frontend and backend code. Identify potential bugs, unnecessary code, error-handling issues, and maintainability improvements. Explain each finding and suggest fixes without changing unrelated functionality."

Code0 Marketplace: https://marketplace.visualstudio.com/items?itemName=frigga.code0


## API

The Express API is mounted at `/notes`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/notes` | Return all notes, newest first |
| `GET` | `/notes/:id` | Return a note by its MongoDB ID |
| `POST` | `/notes` | Create a note |
| `PUT` | `/notes/:id` | Update a note's title and content |
| `DELETE` | `/notes/:id` | Delete a note by ID |

Create and update requests use JSON with `title` and `content` fields:

```json
{
  "title": "My first note",
  "content": "An idea I want to remember."
}
```

## Limitations and future work

The current app has no authentication or user accounts; notes are not separated by user. It is not deployed as a public service. Potential future improvements include accounts, tags, pinning and archiving, rich-text editing, and deployment.

## Author

Atharva Polas
