import type { ReactNode } from 'react';
import { exercises } from '@/i18n/ar';
import { isolateLtr } from '../shared/bidi';
import type { Block, Inline } from './markdown';
import styles from './MarkdownLive.module.css';

const t = exercises.markdown;

/**
 * Renders the parsed tree as React elements (never as HTML strings).
 * Direction: every block is `dir="auto"`, and Latin runs and code carry their
 * own `dir="ltr"`, so the browser takes the block's direction from its first
 * Arabic word: «README.md للناس» stays right-to-left, an English line is left-to-right.
 */
function renderInline(nodes: Inline[], keyPrefix: string): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (node.type) {
      case 'text':
        return <span key={key}>{isolateLtr(node.value)}</span>;
      case 'code':
        return (
          <code key={key} dir="ltr">
            {node.value}
          </code>
        );
      case 'strong':
        return <strong key={key}>{renderInline(node.children, key)}</strong>;
      case 'em':
        return <em key={key}>{renderInline(node.children, key)}</em>;
      case 'break':
        return <br key={key} />;
      case 'image':
        return (
          <span key={key} className={styles.image} data-md="image">
            [{t.image}: {isolateLtr(node.alt)}]
          </span>
        );
      case 'link':
        return (
          <a key={key} href={node.href} target="_blank" rel="noopener noreferrer">
            {renderInline(node.children, key)}
            <span className="visually-hidden"> ({t.newWindow})</span>
          </a>
        );
      default:
        return null;
    }
  });
}

function renderBlocks(blocks: Block[], keyPrefix: string, headingOffset: number, tight = false): ReactNode[] {
  return blocks.map((block, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (block.type) {
      case 'heading': {
        const level = Math.min(6, block.level + headingOffset);
        const Tag = `h${level}` as 'h3';
        return (
          <Tag key={key} dir="auto" className={styles.mdHeading} data-md-level={block.level}>
            {renderInline(block.children, key)}
          </Tag>
        );
      }
      case 'paragraph':
        return tight ? (
          <span key={key} className={styles.tightText}>
            {renderInline(block.children, key)}
          </span>
        ) : (
          <p key={key} dir="auto">
            {renderInline(block.children, key)}
          </p>
        );
      case 'code':
        return (
          <pre key={key} dir="ltr" className={styles.codeBlock} data-lang={block.lang || undefined}>
            <code dir="ltr">{block.value}</code>
          </pre>
        );
      case 'quote':
        return (
          <blockquote key={key} className={styles.quote}>
            {renderBlocks(block.children, key, headingOffset)}
          </blockquote>
        );
      case 'hr':
        return <hr key={key} className={styles.rule} />;
      case 'list': {
        const items = block.items.map((item, itemIndex) => (
          <li key={`${key}-${itemIndex}`} dir="auto" data-task={item.checked === null ? undefined : item.checked ? 'done' : 'todo'}>
            {item.checked === null ? null : (
              <>
                <span className={styles.taskBox} aria-hidden="true">
                  {item.checked ? '☑' : '☐'}
                </span>
                <span className="visually-hidden">{item.checked ? t.taskDone : t.taskOpen}: </span>
              </>
            )}
            {renderBlocks(item.children, `${key}-${itemIndex}`, headingOffset, block.tight)}
          </li>
        ));
        return block.ordered ? (
          <ol key={key} start={block.start === 1 ? undefined : block.start}>
            {items}
          </ol>
        ) : (
          <ul key={key}>{items}</ul>
        );
      }
      case 'table':
        return (
          <div key={key} className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  {block.header.map((cell, cellIndex) => (
                    <th key={cellIndex} dir="auto" scope="col">
                      {renderInline(cell, `${key}-h${cellIndex}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} dir="auto">
                        {renderInline(cell, `${key}-${rowIndex}-${cellIndex}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  });
}

export function MarkdownPreview({ blocks, headingOffset }: { blocks: Block[]; headingOffset: number }) {
  return <>{renderBlocks(blocks, 'md', headingOffset)}</>;
}
