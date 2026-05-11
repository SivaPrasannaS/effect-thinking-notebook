import React, { useCallback, useEffect, useRef, useState } from 'react';
import StatusStamp from './StatusStamp';
import './LifecycleNotebook.css';

const phaseGuide = {
  mounting: {
    title: 'First look at the component',
    legacy: 'componentDidMount',
    modern: 'useEffect(() => { subscribeToLesson(); }, [])',
    focus: 'Setup happens after the first paint, so render can stay simple for beginners.',
    note: 'The notebook opened and connected the first lesson after render.',
  },
  updating: {
    title: 'The same component learns something new',
    legacy: 'componentDidUpdate',
    modern: 'useEffect(() => { syncNotebook(topic); }, [topic])',
    focus: 'Updating means the same component reacts to changed values instead of mounting again.',
    note: null,
  },
  unmounting: {
    title: 'The lesson leaves the screen',
    legacy: 'componentWillUnmount',
    modern: 'return () => { unsubscribeFromLesson(); }',
    focus: 'Cleanup removes subscriptions and listeners before the component disappears.',
    note: 'The notebook closed and cleaned up its lesson subscription.',
  },
};

function NotebookPreview({ phase, topic, onNotebookEvent }) {
  const firstUpdateRef = useRef(true);

  useEffect(() => {
    onNotebookEvent(
      'mounting',
      phaseGuide.mounting.legacy,
      phaseGuide.mounting.modern,
      phaseGuide.mounting.note
    );

    return () => {
      onNotebookEvent(
        'unmounting',
        phaseGuide.unmounting.legacy,
        phaseGuide.unmounting.modern,
        phaseGuide.unmounting.note
      );
    };
  }, [onNotebookEvent]);

  useEffect(() => {
    if (firstUpdateRef.current) {
      firstUpdateRef.current = false;
      return;
    }

    onNotebookEvent(
      'updating',
      phaseGuide.updating.legacy,
      phaseGuide.updating.modern,
      `The notebook revised the topic to ${topic}.`
    );
  }, [onNotebookEvent, topic]);

  return (
    <article className="notebook-preview" aria-label="live notebook preview">
      <div className="notebook-preview__body">
        <p className="notebook-preview__eyebrow">Current lesson</p>
        <h2>{phaseGuide[phase].title}</h2>
        <p>{phaseGuide[phase].focus}</p>
      </div>

      <dl className="notebook-preview__facts">
        <div>
          <dt>Topic</dt>
          <dd>{topic}</dd>
        </div>
        <div>
          <dt>Legacy method</dt>
          <dd>{phaseGuide[phase].legacy}</dd>
        </div>
        <div>
          <dt>Modern practice</dt>
          <dd>{phaseGuide[phase].modern}</dd>
        </div>
      </dl>
    </article>
  );
}

function LifecycleNotebook() {
  const [isNotebookOpen, setIsNotebookOpen] = useState(true);
  const [topicIndex, setTopicIndex] = useState(0);
  const [currentPhase, setCurrentPhase] = useState('mounting');
  const [activeLegacy, setActiveLegacy] = useState(phaseGuide.mounting.legacy);
  const [activeModern, setActiveModern] = useState(phaseGuide.mounting.modern);
  const [activeFocus, setActiveFocus] = useState(phaseGuide.mounting.focus);
  const [visitCount, setVisitCount] = useState(0);
  const [revisionCount, setRevisionCount] = useState(0);
  const [cleanupCount, setCleanupCount] = useState(0);
  const [latestNote, setLatestNote] = useState(phaseGuide.mounting.note);
  const [notebookKey, setNotebookKey] = useState(0);
  const sequenceRef = useRef(0);
  const topics = ['Hooks primer', 'Dependency arrays'];

  const topic = topics[topicIndex];

  const recordNotebookEvent = useCallback((phase, legacy, modern, note) => {
    sequenceRef.current += 1;
    const entryId = sequenceRef.current;

    setCurrentPhase(phase);
    setActiveLegacy(legacy);
    setActiveModern(modern);
    setActiveFocus(phaseGuide[phase].focus);
    setLatestNote(note);

    if (phase === 'mounting') {
      setVisitCount((count) => count + 1);
    }

    if (phase === 'updating') {
      setRevisionCount((count) => count + 1);
    }

    if (phase === 'unmounting') {
      setCleanupCount((count) => count + 1);
    }
  }, []);

  function handleReviseTopic() {
    setTopicIndex((index) => (index + 1) % topics.length);
  }

  function handleToggleNotebook() {
    setIsNotebookOpen((open) => !open);
  }

  function handleResetNotebook() {
    setIsNotebookOpen(true);
    setTopicIndex(0);
    setCurrentPhase('mounting');
    setActiveLegacy(phaseGuide.mounting.legacy);
    setActiveModern(phaseGuide.mounting.modern);
    setActiveFocus(phaseGuide.mounting.focus);
    setLatestNote(phaseGuide.mounting.note);
    setNotebookKey((value) => value + 1);
  }

  return (
    <section className="notebook-shell">
      <article className="notebook-card notebook-card--lesson" aria-label="lesson board">
        <div className="notebook-card__heading">
          <p className="notebook-card__eyebrow">Lesson board</p>
          <h2>Three buttons, one idea</h2>
        </div>

        <p className="notebook-card__copy">
          Use one action at a time and notice how the matching modern React pattern changes.
        </p>

        <div className="notebook-controls" aria-label="notebook lesson controls">
          <button type="button" onClick={handleReviseTopic}>
            Revise topic
          </button>
          <button type="button" onClick={handleToggleNotebook}>
            {isNotebookOpen ? 'Close notebook' : 'Reopen notebook'}
          </button>
          <button type="button" className="button-ghost" onClick={handleResetNotebook}>
            Reset notebook
          </button>
        </div>

        <div className="mapping-pair" aria-label="active lifecycle mapping">
          <section>
            <span>Class lifecycle</span>
            <strong>{activeLegacy}</strong>
          </section>
          <section>
            <span>Modern practice</span>
            <strong>{activeModern}</strong>
          </section>
        </div>

        <blockquote className="focus-note">{activeFocus}</blockquote>
      </article>

      <article className="notebook-card notebook-card--studio" aria-label="notebook preview area">
        <div className="notebook-card__heading notebook-card__heading--spread">
          <div>
            <p className="notebook-card__eyebrow">Preview</p>
            <h3>Watch one small component move through the lifecycle</h3>
          </div>
          <p className={`status-chip status-chip--${currentPhase}`}>{currentPhase}</p>
        </div>

        {isNotebookOpen ? (
          <NotebookPreview
            key={notebookKey}
            phase={currentPhase}
            topic={topic}
            onNotebookEvent={recordNotebookEvent}
          />
        ) : (
          <article className="notebook-archive" aria-label="archived notebook note">
            <p className="notebook-archive__eyebrow">Notebook archived</p>
            <h2>The live lesson has been packed away.</h2>
            <p>The cleanup mapping stays visible so students can connect closing the notebook to effect cleanup.</p>
          </article>
        )}

        <article className="note-strip" aria-label="current lifecycle note">
          <span>Current note</span>
          <p>{latestNote}</p>
        </article>
      </article>

      <section className="status-grid" aria-label="lifecycle notebook metrics">
        <StatusStamp label="Visits" value={visitCount} tone="mounting" />
        <StatusStamp label="Revisions" value={revisionCount} tone="updating" />
        <StatusStamp label="Cleanups" value={cleanupCount} tone="unmounting" />
      </section>
    </section>
  );
}

export default LifecycleNotebook;
