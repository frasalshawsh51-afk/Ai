import { useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { exercises } from '@/i18n/ar';
import { useHydrated } from '@/lib/hydration';
import { isolateLtr } from '../shared/bidi';
import { myPageProject, type TreeFile, type TreeFolder, type TreeNode } from './projects';
import styles from './FileTree.module.css';

export interface FileTreeProps {
  /** The project folder to explore. Default: «معرض الأفكار» (training data). */
  project?: TreeFolder;
  /** Heading level of the file panel (lesson content sits under the stepper's h2). */
  headingLevel?: 3 | 4;
}

interface Visible {
  path: string;
  node: TreeNode;
  level: number;
  parent: string | null;
}

const t = exercises.fileTree;

function initialExpanded(node: TreeNode, path: string, set: Set<string>): Set<string> {
  if (node.kind === 'folder') {
    if (node.expanded) set.add(path);
    for (const child of node.children) initialExpanded(child, `${path}/${child.name}`, set);
  }
  return set;
}

function flatten(node: TreeNode, path: string, level: number, parent: string | null, expanded: Set<string>, out: Visible[]): Visible[] {
  out.push({ path, node, level, parent });
  if (node.kind === 'folder' && expanded.has(path)) {
    for (const child of node.children) flatten(child, `${path}/${child.name}`, level + 1, path, expanded, out);
  }
  return out;
}

function findFile(node: TreeNode, path: string, target: string): TreeFile | null {
  if (path === target) return node.kind === 'file' ? node : null;
  if (node.kind === 'folder') {
    for (const child of node.children) {
      const found = findFile(child, `${path}/${child.name}`, target);
      if (found) return found;
    }
  }
  return null;
}

function allFiles(node: TreeNode, path: string, out: Array<{ path: string; file: TreeFile }> = []) {
  if (node.kind === 'file') out.push({ path, file: node });
  else for (const child of node.children) allFiles(child, `${path}/${child.name}`, out);
  return out;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={open ? styles.chevron : `${styles.chevron} ${styles.mirror}`} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d={open ? 'M6 9l6 6 6-6' : 'M9 6l6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Glyph({ folder }: { folder: boolean }) {
  return (
    <svg className={styles.glyph} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d={folder ? 'M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z' : 'M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v4h4'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Project folder explorer (WAI-ARIA tree view). Arrow keys move and open
 * folders (mirrored for right-to-left: ← opens, → closes), Home/End jump,
 * Enter or Space opens a file. The panel shows the file, one line on its job,
 * and which tools read it automatically (research/tools/INSTRUCTION_FILES.md).
 */
export default function FileTree({ project = myPageProject, headingLevel = 3 }: FileTreeProps) {
  const ready = useHydrated();
  const baseId = useId();
  const rootPath = project.name;
  const [expanded, setExpanded] = useState<Set<string>>(() => initialExpanded(project, rootPath, new Set()));
  const [focused, setFocused] = useState(rootPath);
  const [selected, setSelected] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const items = useRef<Record<string, HTMLDivElement | null>>({});
  const tree = useRef<HTMLUListElement | null>(null);
  const Heading = headingLevel === 4 ? 'h4' : 'h3';

  const visible = useMemo(() => flatten(project, rootPath, 1, null, expanded, []), [project, rootPath, expanded]);
  const file = selected ? findFile(project, rootPath, selected) : null;

  function focusItem(path: string) {
    setFocused(path);
    items.current[path]?.focus();
  }

  function toggle(path: string, open?: boolean) {
    setExpanded((current) => {
      const next = new Set(current);
      const shouldOpen = open ?? !next.has(path);
      if (shouldOpen) next.add(path);
      else next.delete(path);
      return next;
    });
  }

  function open(path: string) {
    const item = visible.find((entry) => entry.path === path);
    if (!item) return;
    if (item.node.kind === 'folder') {
      toggle(path);
      return;
    }
    setSelected(path);
    setAnnouncement(`${t.opened} ${item.node.name}`);
  }

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const index = visible.findIndex((entry) => entry.path === focused);
    const current = visible[index];
    if (!current) return;
    const rtl = tree.current ? getComputedStyle(tree.current).direction === 'rtl' : true;
    const inward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const outward = rtl ? 'ArrowRight' : 'ArrowLeft';
    let handled = true;

    switch (event.key) {
      case 'ArrowDown':
        if (visible[index + 1]) focusItem(visible[index + 1]?.path ?? focused);
        break;
      case 'ArrowUp':
        if (visible[index - 1]) focusItem(visible[index - 1]?.path ?? focused);
        break;
      case 'Home':
        focusItem(visible[0]?.path ?? focused);
        break;
      case 'End':
        focusItem(visible[visible.length - 1]?.path ?? focused);
        break;
      case inward:
        if (current.node.kind === 'folder') {
          if (!expanded.has(current.path)) toggle(current.path, true);
          else if (visible[index + 1]?.parent === current.path) focusItem(visible[index + 1]?.path ?? focused);
        }
        break;
      case outward:
        if (current.node.kind === 'folder' && expanded.has(current.path)) toggle(current.path, false);
        else if (current.parent) focusItem(current.parent);
        break;
      case 'Enter':
      case ' ':
        open(current.path);
        break;
      default:
        handled = false;
    }
    if (handled) event.preventDefault();
  }

  function onClick(event: MouseEvent<HTMLUListElement>) {
    const item = (event.target as HTMLElement).closest<HTMLElement>('[data-path]');
    const path = item?.dataset.path;
    if (!path) return;
    setFocused(path);
    open(path);
  }

  /**
   * APG navigation-tree structure: the row itself is the treeitem (so its name is
   * exactly its visible text), and an open folder owns its group with aria-owns.
   */
  function renderNode(node: TreeNode, path: string, level: number) {
    const groupId = `${baseId}-group-${path.replace(/[^\w-]/g, '_')}`;
    const isFolder = node.kind === 'folder';
    const isOpen = isFolder && expanded.has(path);
    return (
      <li key={path} role="none" className={styles.node}>
        <div
          ref={(element) => {
            items.current[path] = element;
          }}
          role="treeitem"
          className={styles.row}
          data-path={path}
          data-kind={node.kind}
          aria-level={level}
          aria-expanded={isFolder ? isOpen : undefined}
          aria-selected={isFolder ? undefined : selected === path}
          aria-owns={isOpen ? groupId : undefined}
          tabIndex={ready ? (focused === path ? 0 : -1) : undefined}
          onFocus={() => setFocused(path)}
        >
          {isFolder ? <Chevron open={isOpen} /> : <span className={styles.chevronSpace} />}
          <Glyph folder={isFolder} />
          <bdi dir="ltr" className={styles.name}>
            {node.name}
            {isFolder ? '/' : ''}
          </bdi>
        </div>
        {isFolder && isOpen ? (
          <ul role="group" id={groupId} className={styles.group}>
            {node.children.map((child) => renderNode(child, `${path}/${child.name}`, level + 1))}
          </ul>
        ) : null}
      </li>
    );
  }

  return (
    <div className={styles.root} data-exercise="file-tree" data-ready={ready ? 'true' : 'false'} data-selected={selected ?? undefined}>
      <p className={styles.training}>
        <span className={styles.tag}>{exercises.source.trainingData}</span> {exercises.markdown.trainingNote}
      </p>
      <div className={styles.layout}>
        <div className={styles.treePane}>
          <p className={styles.hint} id={`${baseId}-hint`}>
            {t.keys}
          </p>
          {/* The tree is a composite widget: keys and clicks are handled once, on the tree. */}
          <ul
            ref={tree}
            role="tree"
            className={styles.tree}
            aria-label={t.treeLabel}
            aria-describedby={`${baseId}-hint`}
            onKeyDown={onKeyDown}
            onClick={onClick}
          >
            {renderNode(project, rootPath, 1)}
          </ul>
        </div>

        <section className={styles.panel} aria-labelledby={`${baseId}-panel-heading`} data-panel="file">
          {file && selected ? (
            <>
              <Heading id={`${baseId}-panel-heading`} className={styles.panelHeading}>
                <bdi dir="ltr">{selected.split('/').slice(1).join('/')}</bdi>
              </Heading>
              <p className={styles.explanation}>{isolateLtr(file.explanation)}</p>
              <p className={styles.smallHeading}>{t.readers}</p>
              <dl className={styles.readers}>
                {file.readers.map((reader) => (
                  <div key={reader.tool} className={styles.reader} data-status={reader.status}>
                    <dt lang="en" dir="ltr">
                      {reader.tool}
                    </dt>
                    <dd>
                      <span className={styles.status}>{t.status[reader.status]}</span> {isolateLtr(reader.text)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={styles.source}>{t.source}</p>
              <p className={styles.smallHeading}>{t.content}</p>
              {file.format === 'code' ? (
                <pre className={styles.code} dir="ltr">
                  <code dir="ltr">{file.content}</code>
                </pre>
              ) : (
                <div className={styles.markdown} dir="auto" data-format="markdown">
                  {isolateLtr(file.content)}
                </div>
              )}
            </>
          ) : (
            <>
              <Heading id={`${baseId}-panel-heading`} className={styles.panelHeading}>
                <bdi dir="ltr">{rootPath}/</bdi>
              </Heading>
              <p className={styles.explanation}>{t.pick}</p>
            </>
          )}
        </section>
      </div>
      <p className="visually-hidden" role="status">
        {announcement}
      </p>

      <div className={styles.noScript}>
        <p>{t.noScript}</p>
        <ul>
          {allFiles(project, rootPath).map(({ path, file: entry }) => (
            <li key={path}>
              <bdi dir="ltr">{path.split('/').slice(1).join('/')}</bdi>: {isolateLtr(entry.explanation)}{' '}
              {entry.readers
                .filter((reader) => reader.status === 'auto' || reader.status === 'import')
                .map((reader) => `${reader.tool}: ${t.status[reader.status]}`)
                .join('، ')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
