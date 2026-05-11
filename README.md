# Effect Thinking Notebook

Effect Thinking Notebook is a React practice app for understanding effect-driven UI behavior. It organizes the experience around a notebook page, a lifecycle-focused notebook component, and status stamps that help surface changes over time.

## Tech Stack

- React
- React DOM
- Create React App / react-scripts
- React Testing Library
- Jest DOM

## Folder Structure

```text
effect-thinking-notebook/
|-- public/
|   `-- index.html
|-- src/
|   |-- App.js
|   |-- index.css
|   |-- index.js
|   |-- setupTests.js
|   |-- components/
|   |   |-- LifecycleNotebook.jsx
|   |   `-- StatusStamp.jsx
|   |-- pages/
|   |   `-- NotebookPage.jsx
|   `-- tests/
|-- package.json
`-- README.md
```

## Setup

1. Install Node.js 18 or later.
2. Open a terminal in this project folder.
3. Install dependencies:

```bash
npm install
```

## Run Locally

Start the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

Run tests:

```bash
npm test
```