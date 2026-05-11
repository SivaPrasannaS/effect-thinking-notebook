import React from 'react';
import LifecycleNotebook from '../components/LifecycleNotebook';
import './NotebookPage.css';

function NotebookPage() {
  return (
    <main className="notebook-page">
      <section className="notebook-page__intro">
        <p className="notebook-page__eyebrow">Effect thinking notebook</p>
        <h1>Lifecycle thinking and class lifecycle mapping for modern React.</h1>
        <p>
          For a first-time React learner, this lesson keeps one simple goal in view: connect mount, update,
          and cleanup with the modern hook pattern that replaces each class lifecycle method.
        </p>
      </section>

      <LifecycleNotebook />
    </main>
  );
}

export default NotebookPage;
