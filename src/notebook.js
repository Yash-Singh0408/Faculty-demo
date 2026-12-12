function createNotebook() {
  const notes = [];
  return {
    list: () => [...notes],
    add(title) {
      if (typeof title !== "string" || !title.trim()) return null;
      const note = { id: notes.length + 1, title: title.trim() };
      notes.push(note);
      return note;
    }
  };
}

module.exports = { createNotebook };
