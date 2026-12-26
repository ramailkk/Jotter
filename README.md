# Jotter

Jotter is a simple, distraction-free place to write and organise your notes in the browser. Built for the 10Pearls internship.

**Live:** https://jotter-io.vercel.app

## What you can do

### Write
A full rich-text editor, so your notes look the way you want:

- **Bold**, *italic*, underline and strikethrough
- 13 fonts and custom font sizes
- Text and highlight colours
- Numbered and bulleted lists, indentation
- Left, centre, right and justified alignment
- Quotes, code blocks and right-to-left text
- Links and images
- Undo and redo

Click a note's title to rename it in place.

### Save
- **Save** whenever you like, or turn on **AutoSave** and every change is saved as you type.
- **Export** any note as a **PDF**, **Word document (.docx)** or **plain text** file from the editor menu.

### Find
- **Home dashboard:** all your notes as cards with a preview of their content. Search by title *or* text inside the note, sort by date or title, and page through them.
- **Notes view:** a side panel listing every note with how long ago it was edited. Filter by title, and click the sort button to switch between newest, oldest, A–Z and Z–A.

### Your account
- Sign up with your email and confirm it from the link we send you.
- Your notes are private to your account.

## Running it yourself

The app is a React frontend with a Node/Express API and a PostgreSQL database. To run it locally:

1. Create a Postgres database and load `postgres-db.sql`.
2. Copy `.env.example` to `backend/.env` and fill in the values.
3. Create `frontend/.env.local` containing `REACT_APP_API_BASE_URL=http://localhost:5000`.
4. Run `npm install` in `backend/` and `frontend/`, then start them with `node index.js` and `npm start`.
