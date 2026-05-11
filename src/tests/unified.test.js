import fs from 'fs';
import path from 'path';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

const stripCssComments = (cssText) => cssText.replace(/\/\*[\s\S]*?\*\//g, '');
const SRC_ROOT = path.resolve(__dirname, '..');

function readTextFile(relativePath, transform = (value) => value) {
  try {
    const resolvedPath = path.resolve(SRC_ROOT, relativePath);
    return {
      exists: true,
      content: transform(fs.readFileSync(resolvedPath, 'utf8')),
    };
  } catch (error) {
    return {
      exists: false,
      content: '',
      error,
    };
  }
}

function expectFileContent(relativePath, transform) {
  const file = readTextFile(relativePath, transform);
  expect(file.exists).toBe(true);
  return file.content;
}

function getStatusStamp(stats, label) {
  return within(stats).getByText(new RegExp(`^${label}$`, 'i')).closest('.status-stamp');
}

describe('effect_thinking_notebook_contract', () => {
  function renderApp() {
    return render(<App />);
  }

  describe('structure_based_cases', () => {
    test('renders_the_notebook_heading', () => {
      renderApp();

      expect(
        screen.getByRole('heading', {
          name: /lifecycle thinking and class lifecycle mapping for modern react/i,
        })
      ).toBeInTheDocument();
    });

    test('renders_the_short_intro_copy', () => {
      renderApp();

      expect(screen.getByText(/for a first-time react learner/i)).toBeInTheDocument();
    });

    test('renders_the_lesson_board_and_mapping_area', () => {
      renderApp();

      expect(screen.getByLabelText(/lesson board/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/active lifecycle mapping/i)).toBeInTheDocument();
    });

    test('renders_the_preview_area_and_current_note', () => {
      renderApp();

      expect(screen.getByLabelText(/notebook preview area/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/current lifecycle note/i)).toBeInTheDocument();
    });

    test('keeps_only_components_pages_and_tests_as_src_folders', () => {
      const srcEntries = fs.readdirSync(SRC_ROOT, { withFileTypes: true });
      const folderNames = srcEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();

      expect(folderNames).toEqual(['components', 'pages', 'tests']);
    });

    test('keeps_app_page_and_component_import_responsibilities_clear', () => {
      const appSource = expectFileContent('App.js');
      const indexSource = expectFileContent('index.js');
      const pageSource = expectFileContent('pages/NotebookPage.jsx');
      const notebookSource = expectFileContent('components/LifecycleNotebook.jsx');

      expect(appSource).toContain("import NotebookPage from './pages/NotebookPage';");
      expect(indexSource).toContain("import './index.css';");
      expect(pageSource).toContain("import LifecycleNotebook from '../components/LifecycleNotebook';");
      expect(pageSource).not.toContain('ReflectionTile');
      expect(notebookSource).toContain('function NotebookPreview');
      expect(notebookSource).toContain('const recordNotebookEvent = useCallback');
      expect(notebookSource).not.toContain('LifecycleLedger');
    });

    test('renders_the_three_button_beginner_flow_copy', () => {
      renderApp();
      const starterPanel = screen.getByLabelText(/lesson board/i);

      expect(within(starterPanel).getByText(/three buttons, one idea/i)).toBeInTheDocument();
      expect(within(starterPanel).getByText(/use one action at a time and notice how the matching modern react pattern changes/i)).toBeInTheDocument();
    });
  });

  describe('css_based_cases', () => {
    test('defines_the_notebook_color_tokens_in_index_css', () => {
      const indexCss = expectFileContent('index.css', stripCssComments);

      expect(indexCss).toContain('--cream: #f6f0e3;');
      expect(indexCss).toContain('--fern: #2f5c4c;');
    });

    test('keeps_the_global_box_sizing_reset', () => {
      const indexCss = expectFileContent('index.css', stripCssComments);

      expect(indexCss).toContain('*::before');
      expect(indexCss).toContain('box-sizing: border-box;');
    });

    test('styles_the_page_masthead_with_a_two_column_layout', () => {
      const pageCss = expectFileContent('pages/NotebookPage.css', stripCssComments);

      expect(pageCss).toContain('width: min(900px, calc(100% - 1.25rem));');
      expect(pageCss).toContain('.notebook-page__intro {');
    });

    test('styles_the_intro_card', () => {
      const pageCss = expectFileContent('pages/NotebookPage.css', stripCssComments);

      expect(pageCss).toContain('.notebook-page__intro::after {');
      expect(pageCss).toContain('font-size: clamp(2.2rem, 4.6vw, 3.8rem);');
    });

    test('styles_the_notebook_shell_layout', () => {
      const notebookCss = expectFileContent('components/LifecycleNotebook.css', stripCssComments);

      expect(notebookCss).toContain('.notebook-shell {');
      expect(notebookCss).toContain('gap: 16px;');
    });

    test('styles_the_mapping_pair_and_focus_note', () => {
      const notebookCss = expectFileContent('components/LifecycleNotebook.css', stripCssComments);

      expect(notebookCss).toContain('.mapping-pair {');
      expect(notebookCss).toContain('.focus-note {');
      expect(notebookCss).toContain('border-left: 4px solid var(--gold);');
    });

    test('styles_the_status_grid_and_ledger_items', () => {
      const notebookCss = expectFileContent('components/LifecycleNotebook.css', stripCssComments);

      expect(notebookCss).toContain('.status-grid {');
      expect(notebookCss).toContain('grid-template-columns: repeat(3, minmax(0, 1fr));');
      expect(notebookCss).toContain('.status-stamp {');
      expect(notebookCss).toContain('.note-strip {');
      expect(notebookCss).toContain('.note-strip p {');
    });
  });

  describe('functionality_based_cases', () => {
    test('starts_with_the_mount_mapping_and_one_visit', async () => {
      renderApp();
      const stats = screen.getByLabelText(/lifecycle notebook metrics/i);
      const visitsCard = getStatusStamp(stats, 'Visits');
      const mappingShelf = screen.getByLabelText(/active lifecycle mapping/i);

      expect(await within(mappingShelf).findByText(/componentdidmount/i)).toBeInTheDocument();
      expect(within(visitsCard).getByText('1', { selector: 'strong' })).toBeInTheDocument();
    });

    test('revise_topic_moves_to_the_update_mapping_and_changes_topic', async () => {
      renderApp();
      const mappingShelf = screen.getByLabelText(/active lifecycle mapping/i);
      const preview = screen.getByLabelText(/live notebook preview/i);

      await userEvent.click(screen.getByRole('button', { name: /revise topic/i }));

      expect(within(mappingShelf).getByText(/componentdidupdate/i)).toBeInTheDocument();
      expect(within(preview).getByText(/dependency arrays/i)).toBeInTheDocument();
      expect(within(preview).getByText(/the same component learns something new/i)).toBeInTheDocument();
    });

    test('revise_topic_updates_the_revision_count_and_ledger', async () => {
      renderApp();
      const stats = screen.getByLabelText(/lifecycle notebook metrics/i);
      const revisionsCard = getStatusStamp(stats, 'Revisions');
      const noteStrip = screen.getByLabelText(/current lifecycle note/i);

      await userEvent.click(screen.getByRole('button', { name: /revise topic/i }));

      expect(within(revisionsCard).getByText('1', { selector: 'strong' })).toBeInTheDocument();
      expect(within(noteStrip).getByText(/the notebook revised the topic to dependency arrays/i)).toBeInTheDocument();
    });

    test('close_notebook_unmounts_the_live_preview_and_shows_archive_note', async () => {
      renderApp();
      const mappingShelf = screen.getByLabelText(/active lifecycle mapping/i);

      await userEvent.click(screen.getByRole('button', { name: /close notebook/i }));

      expect(screen.queryByLabelText(/live notebook preview/i)).not.toBeInTheDocument();
      expect(screen.getByLabelText(/archived notebook note/i)).toBeInTheDocument();
      expect(within(mappingShelf).getByText(/componentwillunmount/i)).toBeInTheDocument();
    });

    test('reopen_notebook_brings_back_the_live_preview_and_increments_visits', async () => {
      renderApp();
      const stats = screen.getByLabelText(/lifecycle notebook metrics/i);
      const visitsCard = getStatusStamp(stats, 'Visits');

      await userEvent.click(screen.getByRole('button', { name: /close notebook/i }));
      await userEvent.click(screen.getByRole('button', { name: /reopen notebook/i }));

      expect(await screen.findByLabelText(/live notebook preview/i)).toBeInTheDocument();
      expect(within(visitsCard).getByText('2', { selector: 'strong' })).toBeInTheDocument();
    });

    test('reset_notebook_restores_the_first_topic_and_mount_mapping', async () => {
      renderApp();
      const mappingShelf = screen.getByLabelText(/active lifecycle mapping/i);

      await userEvent.click(screen.getByRole('button', { name: /revise topic/i }));
      await userEvent.click(screen.getByRole('button', { name: /reset notebook/i }));

      await waitFor(() => {
        expect(screen.getAllByText(/hooks primer/i).length).toBeGreaterThanOrEqual(1);
      });
      expect(within(mappingShelf).getByText(/componentdidmount/i)).toBeInTheDocument();
      expect(within(screen.getByLabelText(/live notebook preview/i)).getByText(/first look at the component/i)).toBeInTheDocument();
    });
  });
});