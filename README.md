# Day 8 — Hook-Powered Utility App

A small productivity panel with a counter, a note that stays after refreshing, and a help panel I can show or hide.

## Run the app

```bash
npm install
npm run dev
```

Open the localhost link printed in the terminal. Use `npm run build` for a production build.

## Features

- Show and hide instructions with `useToggle`.
- Count completed actions, undo one, and reset with `useCounter`.
- Save a note in localStorage with `useLocalStorage`.
- Recover from invalid saved data and show a message if browser storage is blocked.
- Separate components for the header, counter, saved note, and help panel.

Only the note is saved. The counter and help panel reset when the app reloads. The note uses the fixed storage key `day8-mini-note`.

## Project structure

```text
src/
  App.jsx
  main.jsx
  index.css
  components/
    Header.jsx
    TogglePanel.jsx
    CounterCard.jsx
    SavedNote.jsx
  hooks/
    useToggle.js
    useCounter.js
    useLocalStorage.js
```

## Reflection

1. **What is a custom hook?** It's a function that uses React hooks to keep reusable logic in one place. Its name starts with `use`, like `useCounter`.

2. **How is a custom hook different from a component?** A component returns the JSX that shows up on the page. A custom hook returns values and functions a component can use. Calling the same hook in two components gives each one its own state.

3. **When should you create a custom hook?** When I want to reuse stateful logic or keep a component easier to read. I wouldn't make one for every little function, but saving data or managing a counter makes sense.

4. **Which hook did you build that felt most useful?** `useLocalStorage` is the most useful to me because I can type a note, refresh, and still have it there. I could use the same idea for saved settings in another project.

5. **How did custom hooks improve your code?** Each component can focus on what it shows and what its buttons do. The counter logic stays in `useCounter`, and the storage code stays in `useLocalStorage`, so `App.jsx` is just the main layout.
