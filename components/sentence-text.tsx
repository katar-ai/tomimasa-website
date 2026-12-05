import { Fragment } from 'react';

// Break between sentences only; words and predicates wrap naturally.
export function SentenceText({ text }: { text: string }) {
  const sentences = text.match(/[^。]*。|[^。]+$/g) ?? [];
  return sentences.map((sentence, index) => <Fragment key={index}>
    {sentence}
    {index < sentences.length - 1 && <br className="sentence-break" />}
  </Fragment>);
}
