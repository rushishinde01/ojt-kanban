# Kanban Task Board

A Trello-style task management board with three columns: To Do,
In Progress, and Done. Cards can be created, edited, moved between
columns via HTML5 Drag and Drop, and deleted. The full board state
persists in localStorage. Built with vanilla HTML, CSS, and JavaScript.

## Features
- Create cards with a title and optional description
- Edit card content inline
- Drag and drop cards between To Do, In Progress, and Done columns
- Delete cards with confirmation
- Entire board state serialised to localStorage — survives page reload
- Fully responsive from 320px mobile to desktop

## Project Structure

```
ojt-kanban/

├── index.html

├── style.css

├── README.md

└── js/

├── main.js       # Entry point — initialises board and binds events

├── state.js      # Board state: columns and cards array

├── render.js     # Renders columns, cards, and drag-over highlights

├── storage.js    # Saves and loads full board state via localStorage

└── dragdrop.js   # All HTML5 Drag and Drop API event handlers
```
