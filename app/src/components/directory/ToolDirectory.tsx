import { useEffect, useId, useMemo, useState } from 'react';
import { useHydrated } from '@/lib/hydration';
import type { ToolCardData } from './card-data';
import { directoryCopy as t, statusCopy } from './copy';
import { countLabel, matchesQuery } from './format';
import { TASKS, isTaskId, type Task, type TaskId } from './tasks';

export interface ToolDirectoryProps {
  tools: ToolCardData[];
  /** Where the tools come from (kept for the static-site test). */
  source: string;
}

type TaskFilter = TaskId | 'all';

interface Filters {
  task: TaskFilter;
  query: string;
  noAccount: boolean;
  free: boolean;
}

const EMPTY: Filters = { task: 'all', query: '', noAccount: false, free: false };

function readUrl(): Filters {
  const params = new URLSearchParams(window.location.search);
  const task = params.get('task');
  return {
    task: isTaskId(task) ? task : 'all',
    query: params.get('q') ?? '',
    noAccount: params.get('account') === 'none',
    free: params.get('cost') === 'free',
  };
}

function writeUrl(filters: Filters) {
  const params = new URLSearchParams(window.location.search);
  const set = (key: string, value: string | null) => (value ? params.set(key, value) : params.delete(key));
  set('task', filters.task === 'all' ? null : filters.task);
  set('q', filters.query.trim() || null);
  set('account', filters.noAccount ? 'none' : null);
  set('cost', filters.free ? 'free' : null);
  const search = params.toString();
  window.history.replaceState(window.history.state, '', `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`);
}

function passes(tool: ToolCardData, filters: Filters): boolean {
  if (filters.noAccount && !tool.noAccount) return false;
  if (filters.free && !tool.freeToStart) return false;
  return matchesQuery(tool.search, filters.query);
}

function ToolCard({ tool, headingLevel }: { tool: ToolCardData; headingLevel: 'h3' }) {
  const Heading = headingLevel;
  const headingId = `tool-${tool.id}`;
  return (
    <article className="pf-card" data-tool-id={tool.id} data-tasks={tool.tasks.join(' ')} aria-labelledby={headingId}>
      <div className="pf-card__head">
        {tool.kind ? <p className="pf-card__kind">{tool.kind}</p> : null}
        <Heading id={headingId} className="pf-card__name">
          <a href={tool.href} className="pf-card__link">
            <bdi lang="en" dir="ltr">
              {tool.name}
            </bdi>
          </a>
        </Heading>
        <p className="pf-card__vendor">
          <bdi lang="en" dir="ltr">
            {tool.vendor}
          </bdi>
        </p>
      </div>
      <p className="pf-card__what">{tool.what}</p>
      <dl className="pf-card__facts">
        <div>
          <dt>{t.when}</dt>
          <dd>{tool.when}</dd>
        </div>
        <div>
          <dt>{t.who}</dt>
          <dd>{tool.who}</dd>
        </div>
        <div>
          <dt>{t.account}</dt>
          <dd>
            {tool.account.text ?? statusCopy.hidden}
            {tool.account.status !== 'verified' ? (
              <span className="pf-pending">
                {statusCopy.pending}
                <span className="visually-hidden">: {tool.account.text ? statusCopy.partialNote : statusCopy.hidden}</span>
              </span>
            ) : null}
          </dd>
        </div>
      </dl>
      {tool.noAccount || tool.freeToStart ? (
        <ul className="pf-tags pf-card__flags">
          {tool.noAccount ? <li className="pf-tag pf-tag--quiet">{t.noAccount}</li> : null}
          {tool.freeToStart ? <li className="pf-tag pf-tag--quiet">{t.freeToStart}</li> : null}
        </ul>
      ) : null}
      <div className="pf-card__foot">
        <p>
          {t.checkedOn} <time dateTime={tool.checkedIso}>{tool.checked}</time>
        </p>
        <a href={tool.sourcesHref} className="pf-card__sources">
          {t.sources}: {tool.sourceCount}
          <span className="visually-hidden">
            {' '}
            (<bdi>{tool.name}</bdi>)
          </span>
        </a>
      </div>
    </article>
  );
}

/**
 * The tool directory: organised by what the learner wants to make, with
 * filters («بدون حساب», «مجاني للبدء», verified facts only) and search.
 * Static HTML shows every tool grouped by task; filters work after hydration.
 * The filters live in the address (?task=websites&q=…) so a lesson can link to a view.
 */
export default function ToolDirectory({ tools, source }: ToolDirectoryProps) {
  const ready = useHydrated();
  const baseId = useId();
  const [filters, setFilters] = useState<Filters>(EMPTY);

  useEffect(() => {
    setFilters(readUrl());
  }, []);

  function update(next: Partial<Filters>) {
    setFilters((current) => {
      const merged = { ...current, ...next };
      writeUrl(merged);
      return merged;
    });
  }

  const visible = useMemo(() => tools.filter((tool) => passes(tool, filters)), [tools, filters]);
  const visibleIds = new Set(visible.map((tool) => tool.id));
  const filtered = filters.task !== 'all' || filters.query.trim() !== '' || filters.noAccount || filters.free;

  const sections: Array<{ task: Task; primary: ToolCardData[]; also: ToolCardData[] }> = TASKS.map((task) => {
    if (filters.task !== 'all' && filters.task !== task.id) return { task, primary: [], also: [] };
    const primary = visible.filter((tool) => tool.tasks[0] === task.id);
    const also = visible.filter((tool) => tool.tasks.indexOf(task.id) > 0);
    // A chosen task shows every tool that helps with it, as full cards.
    return filters.task === task.id ? { task, primary: [...primary, ...also], also: [] } : { task, primary, also };
  }).filter((section) => section.primary.length > 0);

  const count = visibleIds.size;
  const countText = filtered ? `${t.showing}: ${countLabel(count, t.count)} ${t.of} ${tools.length}` : countLabel(tools.length, t.count);

  return (
    <div className="pf-dir" data-ready={ready ? 'true' : 'false'} data-tools-source={source} data-task={filters.task}>
      <form className="pf-filters pf-panel" role="search" aria-label={t.searchLabel} onSubmit={(event) => event.preventDefault()}>
        <div className="pf-field pf-filters__search">
          <label htmlFor={`${baseId}-q`}>{t.searchLabel}</label>
          <input
            id={`${baseId}-q`}
            className="pf-input"
            type="search"
            dir="auto"
            autoComplete="off"
            enterKeyHint="search"
            value={filters.query}
            disabled={!ready}
            aria-describedby={`${baseId}-q-hint`}
            onChange={(event) => update({ query: event.currentTarget.value })}
          />
          <p id={`${baseId}-q-hint`} className="pf-hint">
            {t.searchHint}
          </p>
        </div>
        <div className="pf-filters__group" role="group" aria-labelledby={`${baseId}-task`}>
          <p id={`${baseId}-task`} className="pf-filters__label">
            {t.filterLegend}
          </p>
          <ul className="pf-chips">
            {[{ id: 'all' as const, label: t.all }, ...TASKS].map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  className="pf-chip"
                  aria-pressed={filters.task === task.id}
                  disabled={!ready}
                  data-task-filter={task.id}
                  onClick={() => update({ task: task.id })}
                >
                  {task.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="pf-filters__group" role="group" aria-labelledby={`${baseId}-flags`}>
          <p id={`${baseId}-flags`} className="pf-filters__label">
            {t.flagsLegend}
          </p>
          <ul className="pf-chips">
            <li>
              <button type="button" className="pf-chip" aria-pressed={filters.noAccount} disabled={!ready} data-flag="no-account" onClick={() => update({ noAccount: !filters.noAccount })}>
                {t.noAccount}
              </button>
            </li>
            <li>
              <button type="button" className="pf-chip" aria-pressed={filters.free} disabled={!ready} data-flag="free" onClick={() => update({ free: !filters.free })}>
                {t.freeToStart}
              </button>
            </li>
          </ul>
          <p className="pf-hint">{t.flagsNote}</p>
        </div>
      </form>

      <div className="pf-dir__bar">
        <p className="pf-dir__count" role="status" data-count={count}>
          {countText}
        </p>
        {filtered ? (
          <button type="button" className="pf-btn pf-btn--small" onClick={() => update(EMPTY)}>
            {t.clearFilters}
          </button>
        ) : null}
      </div>

      {sections.length === 0 ? (
        <div className="pf-empty" data-empty="true">
          <p>{t.empty}</p>
          <button type="button" className="pf-btn" onClick={() => update(EMPTY)}>
            {t.clearFilters}
          </button>
        </div>
      ) : (
        sections.map(({ task, primary, also }) => (
          <section key={task.id} className="pf-dir__section" aria-labelledby={`${baseId}-${task.id}`} data-section={task.id}>
            <h2 id={`${baseId}-${task.id}`}>{task.label}</h2>
            <p className="pf-section-line">{task.line}</p>
            <div className="pf-grid">
              {primary.map((tool) => (
                <ToolCard key={tool.id} tool={tool} headingLevel="h3" />
              ))}
            </div>
            {also.length > 0 ? (
              <p className="pf-dir__also">
                {t.alsoHere}:{' '}
                {also.map((tool, index) => (
                  <span key={tool.id}>
                    {index > 0 ? '، ' : ''}
                    <a href={tool.href}>
                      <bdi lang="en" dir="ltr">
                        {tool.name}
                      </bdi>
                    </a>
                  </span>
                ))}
              </p>
            ) : null}
          </section>
        ))
      )}
    </div>
  );
}
