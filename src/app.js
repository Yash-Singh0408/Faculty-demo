const express = require("express");
const session = require("express-session");
const { createNotebook } = require("./notebook");


const app = express();
const notebook = createNotebook();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'default-secret-for-dev-only',
  resave: false,
  saveUninitialized: false
}));

app.get("/notes", (_request, response) => response.json(notebook.list()));
app.post("/notes", (request, response) => {
  const note = notebook.add(request.body?.title);
  if (!note) return response.status(400).json({ error: "Enter a note title." });
  request.session.lastNoteId = note.id;
  return response.status(201).json(note);
});

module.exports = app;
