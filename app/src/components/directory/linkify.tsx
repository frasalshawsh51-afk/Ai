import type { ReactNode } from 'react';
import { shortAddress } from './tool-model';

const URL_PATTERN = /(https?:\/\/[^\s)»]+)/g;

/** English note text from tools.json with its addresses as links. */
export function linkify(text: string): ReactNode[] {
  return text.split(URL_PATTERN).flatMap((part, index) => {
    if (index % 2 === 0) return [part];
    const clean = part.replace(/[.,;:]+$/, '');
    const tail = part.slice(clean.length);
    return [
      <a key={index} href={clean} rel="noopener noreferrer">
        {shortAddress(clean)}
      </a>,
      tail,
    ];
  });
}
