import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { exercises, formatAdvancedOn, formatPromptParts } from '@/i18n/ar';
import { copyText } from '@/lib/clipboard';
import { useHydrated } from '@/lib/hydration';
import { isolateLtr } from '../shared/bidi';
import { downloadText } from '../shared/download';
import { SourceLabel } from '../shared/SourceLabel';
import {
  FIELD_IDS,
  advancedFieldsFor,
  assemble,
  checkAdvanced,
  checkField,
  checklistFor,
  defaultTitle,
  familyOf,
  fileName,
  goalById,
  langOptions,
  studio,
  toMarkdown,
  type AdvancedField,
  type AdvancedValue,
  type Check,
  type FieldId,
  type Mode,
  type StudioValues,
} from './engine';
import styles from './PromptStudio.module.css';

export interface PromptStudioProps {
  /** Open with this goal chosen (a lesson or destination page entry). */
  initialGoal?: string;
  /** Tool facts bound from research/tools/tools.json at build time, e.g. {"claude-code.manual_mode": "claude --permission-mode default"}. */
  toolFacts?: Record<string, string>;
  /** Heading level of the studio's own headings. */
  headingLevel?: 2 | 3;
}

const t = exercises.studio;
const EMPTY_VALUES: StudioValues = { what: '', audience: '', style: '', must: '', avoid: '', advanced: {} };
const CHECK_DELAY_MS = 800;

/**
 * Example chips must not take focus on mousedown: the blur check of the field
 * being left would add a message above the chip and move it before mouseup,
 * so the click would be lost. Keyboard focus is unchanged.
 */
function keepFocus(event: { preventDefault: () => void }) {
  event.preventDefault();
}

/** Notes before pasting may hold [[tool:id.field]] placeholders; a missing fact drops the line (never guessed). */
function bindFacts(line: string, facts: Record<string, string>): string | null {
  let missing = false;
  const bound = line.replace(/\[\[tool:([\w.-]+)\]\]/g, (_, key: string) => {
    const value = facts[key];
    if (!value) missing = true;
    return value ?? '';
  });
  return missing ? null : bound;
}

function switchMessage(goalId: string, from: string, to: string): string {
  const messages = studio.switchMessages;
  const fromFamily = familyOf(from);
  const toFamily = familyOf(to);
  if (to === 'openai-codex' || (to === 'claude-code' && from === 'openai-codex')) return messages.toCodex ?? '';
  if (to === 'claude-code') {
    const agentTemplate = studio.templates[goalId]?.agent?.lines ?? [];
    return agentTemplate.includes('⟨report⟩') ? (messages.toClaudeCode ?? '') : '';
  }
  if (fromFamily === 'chat' && toFamily === 'chat') return messages.chatToChat ?? '';
  if (toFamily === 'image') return goalId === 'improve' ? (messages.imageDropped ?? '') : (messages.toImageTool ?? '');
  if (toFamily === 'chat' && goalId === 'website') return messages.websiteToChat ?? '';
  if (toFamily === 'chat' && goalId === 'image') return messages.imageToChat ?? '';
  return '';
}

/**
 * Prompt studio: choose a goal, answer five short questions, and get a
 * structured prompt assembled from local templates (no AI, no network).
 * Every important line explains itself («ليش؟»). Copy, edit, download.
 */
export default function PromptStudio({ initialGoal, toolFacts = {}, headingLevel = 2 }: PromptStudioProps) {
  const ready = useHydrated();
  const baseId = useId();
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  const SubHeading = headingLevel === 3 ? 'h4' : 'h3';

  const startGoal = goalById(initialGoal);
  const [goalId, setGoalId] = useState<string | null>(startGoal?.id ?? null);
  const [targetId, setTargetId] = useState<string>(startGoal?.defaultTarget ?? '');
  const [mode, setMode] = useState<Mode>('basic');
  const [values, setValues] = useState<StudioValues>(EMPTY_VALUES);
  const [checks, setChecks] = useState<Record<string, Check | null>>({});
  const [misses, setMisses] = useState<Record<string, number>>({});
  const [openNote, setOpenNote] = useState<number | null>(null);
  const [edited, setEdited] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [detachedWarning, setDetachedWarning] = useState(false);
  const [status, setStatus] = useState('');
  const [modeStatus, setModeStatus] = useState('');
  const [copiedOnce, setCopiedOnce] = useState(false);
  const [highlight, setHighlight] = useState<string | null>(null);
  const timers = useRef<Record<string, number>>({});
  const fieldRefs = useRef<Record<string, HTMLTextAreaElement | HTMLInputElement | null>>({});
  const noteButtons = useRef<Record<number, HTMLButtonElement | null>>({});
  const editRef = useRef<HTMLTextAreaElement | null>(null);

  const pointerDown = useRef(false);

  useEffect(() => {
    const pending = timers.current;
    const down = () => {
      pointerDown.current = true;
    };
    const up = () => {
      pointerDown.current = false;
    };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointerup', up, true);
    document.addEventListener('pointercancel', up, true);
    return () => {
      for (const timer of Object.values(pending)) window.clearTimeout(timer);
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', up, true);
      document.removeEventListener('pointercancel', up, true);
    };
  }, []);

  /**
   * Checks that run when a field loses focus may add a line of text and move the
   * controls below. If a pointer is pressed (the learner is clicking something),
   * wait until the click has finished, so the control does not move under it.
   */
  function afterClick(run: () => void) {
    if (!pointerDown.current) {
      run();
      return;
    }
    window.addEventListener('pointerup', () => window.setTimeout(run, 0), { once: true, capture: true });
  }

  const goal = goalById(goalId);
  const assembly = useMemo(() => (goal ? assemble(goal.id, targetId, mode, values) : null), [goal, targetId, mode, values]);
  const advancedFields = useMemo(() => (goal ? advancedFieldsFor(goal.id, targetId) : []), [goal, targetId]);
  const filled = FIELD_IDS.filter((field) => values[field].trim()).length;
  const text = edited ?? assembly?.text ?? '';
  const target = studio.targets[targetId];

  function chooseGoal(nextId: string) {
    const next = goalById(nextId);
    if (!next || next.id === goalId) return;
    const hadAnswers = FIELD_IDS.some((field) => values[field].trim());
    setGoalId(next.id);
    setTargetId(next.targets.includes(targetId) ? targetId : next.defaultTarget);
    setOpenNote(null);
    setChecks({});
    setStatus(hadAnswers ? t.goalChanged : '');
    if (edited !== null) setDetachedWarning(true);
  }

  function chooseTarget(nextId: string) {
    if (!goal || nextId === targetId) return;
    setStatus(switchMessage(goal.id, targetId, nextId));
    setTargetId(nextId);
    setOpenNote(null);
    if (edited !== null) setDetachedWarning(true);
  }

  function chooseMode(next: Mode) {
    if (next === mode) return;
    setMode(next);
    setOpenNote(null);
    setModeStatus(next === 'advanced' ? formatAdvancedOn(advancedFields.length) : t.advancedOff);
    if (edited !== null) setDetachedWarning(true);
  }

  function runCheck(field: FieldId, raw: string, left: boolean) {
    if (!goal) return;
    const result = checkField(field, raw, goal.id, targetId, left);
    setChecks((current) => ({ ...current, [field]: result }));
    if (left && result?.kind === 'nudge') setMisses((current) => ({ ...current, [field]: (current[field] ?? 0) + 1 }));
  }

  function runAdvancedCheck(id: string, raw: AdvancedValue) {
    if (!goal) return;
    setChecks((current) => ({ ...current, [id]: checkAdvanced(id, raw, goal.id, targetId) }));
  }

  function setBasic(field: FieldId, raw: string, options: { focus?: boolean } = {}) {
    setValues((current) => ({ ...current, [field]: raw }));
    if (edited !== null) setDetachedWarning(true);
    window.clearTimeout(timers.current[field]);
    timers.current[field] = window.setTimeout(() => runCheck(field, raw, false), CHECK_DELAY_MS);
    if (options.focus) {
      const element = fieldRefs.current[field];
      if (element) {
        element.focus();
        element.setSelectionRange(raw.length, raw.length);
      }
    }
  }

  function setAdvanced(id: string, raw: AdvancedValue) {
    setValues((current) => ({ ...current, advanced: { ...current.advanced, [id]: raw } }));
    if (edited !== null) setDetachedWarning(true);
    window.clearTimeout(timers.current[id]);
    if (typeof raw === 'string') timers.current[id] = window.setTimeout(() => runAdvancedCheck(id, raw), CHECK_DELAY_MS);
    else runAdvancedCheck(id, raw);
  }

  function toggleNote(index: number, field?: string) {
    const opening = openNote !== index;
    setOpenNote(opening ? index : null);
    setHighlight(opening ? (field ?? null) : null);
  }

  function closeNoteOnEscape(event: KeyboardEvent, index: number) {
    if (event.key !== 'Escape' || openNote !== index) return;
    event.preventDefault();
    setOpenNote(null);
    setHighlight(null);
    noteButtons.current[index]?.focus();
  }

  async function copyPrompt() {
    if (!goal || !text) return;
    const ok = await copyText(text);
    if (ok) {
      const reviewChat = goal.id === 'review' && familyOf(targetId) === 'chat';
      setStatus(`${reviewChat ? studio.copiedReviewChat : (target?.copied ?? '')}${copiedOnce ? '' : ` ${t.privacyCopy}`}`);
      setCopiedOnce(true);
      return;
    }
    setEditing(true);
    setStatus(t.copyFailed);
    window.setTimeout(() => editRef.current?.select(), 0);
  }

  function download(kind: 'txt' | 'md') {
    if (!goal || !text) return;
    const name = fileName(goal.id, targetId, kind);
    const body =
      kind === 'txt'
        ? text
        : toMarkdown({
            title: defaultTitle(values.what) || goal.title,
            text,
            goalTitle: goal.title,
            targetName: target?.name ?? targetId,
            checklist: checklistFor(values, mode),
            labels: { label: edited !== null ? t.editedLabel : exercises.source.template, ...t.md, checklist: t.checklist },
          });
    setStatus(downloadText(name, body, kind === 'md' ? 'text/markdown' : 'text/plain') ? t.downloaded : t.downloadFailed);
  }

  function reassemble() {
    setEdited(null);
    setEditing(false);
    setDetachedWarning(false);
  }

  const checklist = goal ? checklistFor(values, mode) : [];
  const ratio = goal ? studio.ratio[goal.id] : undefined;
  const pasteNotes = (target?.notes ?? []).map((line) => bindFacts(line, toolFacts)).filter((line): line is string => Boolean(line));

  function renderCheck(id: string, describedId: string) {
    const check = checks[id];
    const helpTwo = (misses[id] ?? 0) >= 2 && check?.kind === 'nudge' && (FIELD_IDS as readonly string[]).includes(id);
    return (
      <div id={describedId} className={styles.check} role="status" data-kind={check?.kind ?? 'none'} data-rule={check?.id}>
        {check ? (
          <>
            <span className={styles.checkLabel}>{exercises.source.autoCheck}</span>
            <span>{isolateLtr(check.text)}</span>
            {check.switchGoal ? (
              <button type="button" className={styles.inlineAction} onClick={() => chooseGoal(check.switchGoal ?? '')}>
                {t.changeGoal}
              </button>
            ) : null}
            {helpTwo && goal ? (
              <>
                <span>{studio.messages['HELP-2']}</span>
                <button
                  type="button"
                  className={styles.inlineAction}
                  onClick={() => setBasic(id as FieldId, studio.examples[goal.id]?.[id as FieldId]?.[0] ?? '', { focus: true })}
                >
                  {t.showExample}
                </button>
              </>
            ) : null}
          </>
        ) : null}
      </div>
    );
  }

  function renderAdvanced(field: AdvancedField) {
    const id = `${baseId}-adv-${field.id}`;
    const helpId = `${id}-help`;
    const checkId = `${id}-check`;
    const raw = values.advanced[field.id] ?? field.default;
    const described = [field.helper ? helpId : null, checkId].filter(Boolean).join(' ');
    let control;
    if (field.kind === 'choice') {
      const options = field.id === 'lang' && goal ? langOptions(goal.id, targetId) : (field.options ?? []);
      control = (
        <select id={id} className={styles.select} value={typeof raw === 'string' ? raw : ''} aria-describedby={described} onChange={(event) => setAdvanced(field.id, event.currentTarget.value)}>
          {field.default === '' ? <option value="">{t.none}</option> : null}
          {options.map((option) => (
            <option key={option.value} value={option.value} lang={/^[A-Za-z]/.test(option.label) ? 'en' : undefined}>
              {option.label}
            </option>
          ))}
        </select>
      );
    } else if (field.kind === 'multi') {
      const chosen = Array.isArray(raw) ? raw : [];
      return (
        <fieldset key={field.id} className={styles.advField} data-field={field.id}>
          <legend className={styles.fieldLabel}>{field.label}</legend>
          <div className={styles.options}>
            {(field.options ?? []).map((option) => {
              const optionId = `${id}-${option.value}`;
              return (
                <div key={option.value} className={styles.option}>
                  <input
                    id={optionId}
                    type="checkbox"
                    className={styles.checkbox}
                    checked={chosen.includes(option.value)}
                    aria-describedby={checkId}
                    onChange={(event) =>
                      setAdvanced(field.id, event.currentTarget.checked ? [...chosen, option.value] : chosen.filter((item) => item !== option.value))
                    }
                  />
                  <label htmlFor={optionId}>{option.label}</label>
                </div>
              );
            })}
          </div>
          {renderCheck(field.id, checkId)}
        </fieldset>
      );
    } else if (field.kind === 'toggle') {
      return (
        <div key={field.id} className={`${styles.advField} ${styles.option}`} data-field={field.id}>
          <input id={id} type="checkbox" className={styles.checkbox} checked={raw === true} onChange={(event) => setAdvanced(field.id, event.currentTarget.checked)} />
          <label htmlFor={id}>{field.label}</label>
        </div>
      );
    } else if (field.kind === 'number') {
      control = (
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={field.min}
          max={field.max}
          className={styles.input}
          value={typeof raw === 'string' ? raw : ''}
          aria-describedby={described}
          onChange={(event) => setAdvanced(field.id, event.currentTarget.value)}
          onBlur={(event) => {
            const value = event.currentTarget.value;
            afterClick(() => runAdvancedCheck(field.id, value));
          }}
        />
      );
    } else if (field.kind === 'list') {
      control = (
        <textarea
          id={id}
          className={styles.textarea}
          rows={3}
          dir="auto"
          value={typeof raw === 'string' ? raw : ''}
          aria-describedby={described}
          onChange={(event) => setAdvanced(field.id, event.currentTarget.value)}
          onBlur={(event) => {
            const value = event.currentTarget.value;
            afterClick(() => runAdvancedCheck(field.id, value));
          }}
        />
      );
    } else {
      control = (
        <input
          id={id}
          type="text"
          className={styles.input}
          dir={field.ltr ? 'ltr' : 'auto'}
          value={typeof raw === 'string' ? raw : ''}
          aria-describedby={described}
          onChange={(event) => setAdvanced(field.id, event.currentTarget.value)}
          onBlur={(event) => {
            const value = event.currentTarget.value;
            afterClick(() => runAdvancedCheck(field.id, value));
          }}
        />
      );
    }
    return (
      <div key={field.id} className={styles.advField} data-field={field.id} data-highlight={highlight === field.id ? 'true' : undefined}>
        <label htmlFor={id} className={styles.fieldLabel}>
          {field.label}
        </label>
        {field.helper ? (
          <p id={helpId} className={styles.helper}>
            {field.helper}
          </p>
        ) : null}
        {field.examples && field.kind !== 'number' ? (
          <div className={styles.examples} role="group" aria-label={`${t.examples}: ${field.label}`}>
            {field.trainingData ? <span className={styles.tag}>{exercises.source.trainingData}</span> : null}
            {field.examples.map((example) => (
              <button
                key={example}
                type="button"
                className={styles.chip}
                onMouseDown={keepFocus}
                onClick={() => setAdvanced(field.id, example.replace(/`/g, field.ltr ? '' : '`'))}
              >
                {isolateLtr(example)}
              </button>
            ))}
          </div>
        ) : null}
        {control}
        {renderCheck(field.id, checkId)}
      </div>
    );
  }

  const groups = goal
    ? advancedFields.reduce<Array<{ title: string; fields: AdvancedField[] }>>((list, field) => {
        const title = studio.advancedGroups[field.group === 'agent' ? 'limits' : field.group] ?? '';
        const existing = list.find((group) => group.title === title);
        if (existing) existing.fields.push(field);
        else list.push({ title, fields: [field] });
        return list;
      }, [])
    : [];

  return (
    <div
      className={styles.root}
      data-exercise="prompt-studio"
      data-ready={ready ? 'true' : 'false'}
      data-goal={goal?.id}
      data-target={goal ? targetId : undefined}
      data-mode={mode}
    >
      <div className={styles.interactive}>
        <fieldset className={styles.goals} disabled={!ready}>
          <legend className={styles.legend}>
            <Heading className={styles.heading}>{t.goalHeading}</Heading>
          </legend>
          <p className={styles.sub}>
            {t.goalSub} <span className={styles.muted}>{t.estimate}</span>
          </p>
          {studio.groups.map((group) => (
            <div key={group.id} className={styles.goalGroup}>
              <p className={styles.groupLabel} id={`${baseId}-group-${group.id}`}>
                {group.label}
              </p>
              <div className={styles.goalGrid} role="group" aria-labelledby={`${baseId}-group-${group.id}`}>
                {studio.goals
                  .filter((item) => item.group === group.id)
                  .map((item) => {
                    const inputId = `${baseId}-goal-${item.id}`;
                    return (
                      <div key={item.id} className={styles.goalCard} data-goal={item.id} data-checked={item.id === goalId ? 'true' : 'false'}>
                        <input
                          id={inputId}
                          className={styles.goalInput}
                          type="radio"
                          name={`${baseId}-goal`}
                          value={item.id}
                          checked={item.id === goalId}
                          onChange={() => chooseGoal(item.id)}
                        />
                        <label htmlFor={inputId} className={styles.goalLabel}>
                          <span className={styles.goalTitle}>{item.title}</span>
                          <span className={styles.goalPromise}>{item.promise}</span>
                          {item.level > 1 ? <span className={styles.level}>{studio.levelLabel}</span> : null}
                        </label>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </fieldset>

        {goal ? (
          <div className={styles.layout}>
            <div className={styles.fields}>
              <div className={styles.mode} role="radiogroup" aria-label={t.modeLabel}>
                {(['basic', 'advanced'] as const).map((item) => (
                  <label key={item} className={styles.modeOption} data-checked={mode === item ? 'true' : 'false'}>
                    <input type="radio" name={`${baseId}-mode`} value={item} checked={mode === item} onChange={() => chooseMode(item)} />
                    <span>{item === 'basic' ? t.basic : t.advanced}</span>
                  </label>
                ))}
              </div>
              <p className={styles.status} role="status">
                {modeStatus}
              </p>
              <p className={styles.privacy}>
                {t.privacy} {t.noPersonal}
              </p>

              {studio.fields.map((field, index) => {
                const id = `${baseId}-field-${field.id}`;
                const helpId = `${id}-help`;
                const checkId = `${id}-check`;
                const helper = studio.helpers[goal.id]?.[field.id] ?? field.helper;
                const examples = studio.examples[goal.id]?.[field.id] ?? [];
                return (
                  <div key={field.id} className={styles.field} data-field={field.id} data-highlight={highlight === field.id ? 'true' : undefined}>
                    <label htmlFor={id} className={styles.fieldLabel}>
                      <span className={styles.fieldNumber}>{index + 1}</span> {field.label}
                    </label>
                    <p id={helpId} className={styles.helper}>
                      {helper}
                    </p>
                    {field.id === 'must' && ratio ? (
                      <fieldset className={styles.ratio}>
                        <legend className={styles.smallLegend}>{goal.id === 'image' ? t.ratioImage : t.ratioVideo}</legend>
                        <div className={styles.options}>
                          {ratio.options.map((option) => {
                            const optionId = `${id}-ratio-${option.id}`;
                            return (
                              <div key={option.id} className={styles.option}>
                                <input
                                  id={optionId}
                                  type="radio"
                                  name={`${baseId}-ratio`}
                                  checked={(values.ratio ?? ratio.default) === option.id}
                                  onChange={() => setValues((current) => ({ ...current, ratio: option.id ?? ratio.default }))}
                                />
                                <label htmlFor={optionId}>{option.label}</label>
                              </div>
                            );
                          })}
                        </div>
                      </fieldset>
                    ) : null}
                    <div className={styles.examples} role="group" aria-label={`${t.examples}: ${field.label}`}>
                      {examples.map((example) => (
                        <button key={example} type="button" className={styles.chip} onMouseDown={keepFocus} onClick={() => setBasic(field.id, example, { focus: true })}>
                          {example}
                        </button>
                      ))}
                    </div>
                    <textarea
                      id={id}
                      ref={(element) => {
                        fieldRefs.current[field.id] = element;
                      }}
                      className={styles.textarea}
                      rows={field.list ? 3 : 2}
                      dir="auto"
                      value={values[field.id]}
                      aria-describedby={`${helpId} ${checkId}`}
                      aria-required={field.id === 'what' ? true : undefined}
                      onChange={(event) => setBasic(field.id, event.currentTarget.value)}
                      onBlur={(event) => {
                        window.clearTimeout(timers.current[field.id]);
                        const value = event.currentTarget.value;
                        afterClick(() => runCheck(field.id, value, true));
                      }}
                    />
                    {renderCheck(field.id, checkId)}
                  </div>
                );
              })}

              {mode === 'advanced' ? (
                <div className={styles.advanced} data-advanced="true">
                  <p className={styles.helper}>{t.advancedHint}</p>
                  {groups.map((group) => (
                    <fieldset key={group.title} className={styles.advGroup}>
                      <legend className={styles.legend}>
                        <SubHeading className={styles.groupHeading}>{group.title}</SubHeading>
                      </legend>
                      {group.fields.map((field) => renderAdvanced(field))}
                    </fieldset>
                  ))}
                </div>
              ) : null}
            </div>

            <section className={styles.preview} aria-labelledby={`${baseId}-prompt-heading`}>
              <Heading id={`${baseId}-prompt-heading`} className={styles.heading}>
                {t.promptHeading}
              </Heading>
              <p className={styles.sub}>{t.promptSub}</p>

              <fieldset className={styles.targets}>
                <legend className={styles.smallLegend}>{t.targetLabel}</legend>
                <div className={styles.options}>
                  {goal.targets.map((id) => {
                    const optionId = `${baseId}-target-${id}`;
                    return (
                      <div key={id} className={styles.chipOption} data-checked={id === targetId ? 'true' : 'false'}>
                        <input id={optionId} type="radio" name={`${baseId}-target`} checked={id === targetId} onChange={() => chooseTarget(id)} />
                        <label htmlFor={optionId} lang="en" dir="ltr">
                          {studio.targets[id]?.name ?? id}
                        </label>
                      </div>
                    );
                  })}
                </div>
                {target ? <p className={styles.helper}>{target.sheet}</p> : null}
              </fieldset>

              <SourceLabel source={{ kind: 'template' }} kindText={edited !== null ? t.editedLabel : undefined} />
              <p className={styles.progress} data-filled={filled}>
                {formatPromptParts(filled)}
              </p>

              {detachedWarning && edited !== null ? (
                <div className={styles.warning}>
                  <p>{t.detached}</p>
                  <div className={styles.actions}>
                    <Button variant="secondary" onClick={() => setDetachedWarning(false)}>
                      {t.keepEdit}
                    </Button>
                    <Button variant="secondary" onClick={reassemble}>
                      {t.reassemble}
                    </Button>
                  </div>
                </div>
              ) : null}

              {!assembly || (assembly.empty && edited === null) ? (
                <div className={styles.empty}>
                  <p>{t.empty}</p>
                  <p className={styles.muted}>{t.emptyWhat}</p>
                </div>
              ) : editing ? (
                <div className={styles.editBox}>
                  <label htmlFor={`${baseId}-edit`} className="visually-hidden">
                    {t.editField}
                  </label>
                  <textarea
                    id={`${baseId}-edit`}
                    ref={editRef}
                    className={styles.editArea}
                    dir="rtl"
                    lang="ar"
                    rows={Math.min(18, Math.max(6, text.split('\n').length + 1))}
                    value={text}
                    onChange={(event) => setEdited(event.currentTarget.value)}
                  />
                </div>
              ) : edited !== null ? (
                <div className={styles.editedText} dir="rtl" lang="ar" data-prompt-text="true">
                  {isolateLtr(edited)}
                </div>
              ) : (
                <ol className={styles.lines} dir="rtl" lang="ar" data-prompt-text="true">
                  {assembly.lines.map((line, index) => {
                    const noteId = `${baseId}-note-${index}`;
                    const lineId = `${baseId}-line-${index}`;
                    const fieldLabel =
                      studio.fields.find((field) => field.id === line.field)?.label ?? studio.advanced.find((field) => field.id === line.field)?.label;
                    return (
                      <li key={`${index}-${line.text}`} className={styles.line} data-advanced={line.advanced ? 'true' : undefined} data-note={line.note}>
                        <div className={styles.lineRow}>
                          {line.note ? (
                            <button
                              type="button"
                              className={styles.why}
                              aria-expanded={openNote === index}
                              aria-controls={noteId}
                              aria-describedby={lineId}
                              ref={(element) => {
                                noteButtons.current[index] = element;
                              }}
                              onClick={() => toggleNote(index, line.field)}
                              onKeyDown={(event) => closeNoteOnEscape(event, index)}
                            >
                              {t.why}
                            </button>
                          ) : (
                            <span className={styles.whySpacer} aria-hidden="true" />
                          )}
                          <span id={lineId} className={styles.lineText}>
                            {line.advanced && mode === 'advanced' ? <span className={styles.advMark}>+<span className="visually-hidden">{t.advancedLine}: </span></span> : null}
                            {isolateLtr(line.text)}
                          </span>
                        </div>
                        {line.note && openNote === index ? (
                          <div id={noteId} className={styles.note}>
                            <p className={styles.noteTitle}>
                              {studio.whyTitle}
                              {fieldLabel ? (
                                <span className={styles.muted}>
                                  {' '}
                                  ({t.whyFrom}: {fieldLabel})
                                </span>
                              ) : null}
                            </p>
                            <p>{isolateLtr(studio.why[line.note] ?? '')}</p>
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              )}

              {assembly?.askAdded && edited === null ? (
                <p className={styles.helper}>{studio.messages[familyOf(targetId) === 'image' ? 'ASK-ADDED-IMG' : 'ASK-ADDED']}</p>
              ) : null}

              <div className={styles.actions}>
                <Button onClick={copyPrompt} disabled={!ready || !text}>
                  {t.copy}
                </Button>
                <Button
                  variant="secondary"
                  aria-pressed={editing}
                  disabled={!ready || !text}
                  onClick={() => {
                    if (!editing && edited === null) setEdited(text);
                    setEditing(!editing);
                  }}
                >
                  {t.edit}
                </Button>
                {edited !== null ? (
                  <Button variant="secondary" onClick={reassemble}>
                    {t.reassemble}
                  </Button>
                ) : null}
                <Button variant="secondary" onClick={() => download('txt')} disabled={!ready || !text} data-download="txt">
                  {t.download} <bdi dir="ltr">(.txt)</bdi>
                </Button>
                <Button variant="secondary" onClick={() => download('md')} disabled={!ready || !text} data-download="md">
                  {t.download} <bdi dir="ltr">(.md)</bdi>
                </Button>
              </div>
              <p className={styles.status} role="status">
                {status}
              </p>

              {copiedOnce && checklist.length > 0 ? (
                <fieldset className={styles.checklist}>
                  <legend className={styles.smallLegend}>{t.checklist}</legend>
                  {checklist.map((item, index) => {
                    const itemId = `${baseId}-check-${index}`;
                    return (
                      <div key={item} className={styles.option}>
                        <input id={itemId} type="checkbox" className={styles.checkbox} />
                        <label htmlFor={itemId}>{item}</label>
                      </div>
                    );
                  })}
                  <p className={styles.nextStep}>
                    <strong>{t.nextStepTitle}:</strong> {t.nextStepBody}
                  </p>
                </fieldset>
              ) : null}

              {pasteNotes.length > 0 ? (
                <div className={styles.pasteNotes}>
                  <p className={styles.smallLegend}>{t.beforePaste}</p>
                  <ul>
                    {pasteNotes.map((line) => (
                      <li key={line}>{isolateLtr(line)}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          </div>
        ) : null}
      </div>

      <div className={styles.noScript}>
        <p>{t.noScript}</p>
        {studio.goals.map((item) => {
          const placeholders: StudioValues = {
            what: `[${studio.fields[0]?.label ?? ''}]`,
            audience: `[${studio.fields[1]?.label ?? ''}]`,
            style: `[${studio.fields[2]?.label ?? ''}]`,
            must: `[${studio.fields[3]?.label ?? ''}]`,
            avoid: `[${studio.fields[4]?.label ?? ''}]`,
            advanced: {},
          };
          return (
            <details key={item.id} className={styles.staticTemplate}>
              <summary>
                {item.title} <span className={styles.muted}>({studio.targets[item.defaultTarget]?.name})</span>
              </summary>
              <div className={styles.editedText} dir="rtl" lang="ar">
                {isolateLtr(assemble(item.id, item.defaultTarget, 'basic', placeholders).text)}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
