import { Fragment } from 'react';

// Splits text into masked words. Use "|" for a line break.
export function Words({ text }) {
  return text.split('|').map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {line.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="mask">
            <span className="mask__in">{w}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Fragment>
  ));
}

// Infinite CSS marquee
export function Marquee({ items, reverse = false, className = '' }) {
  const list = [...items, ...items];
  const row = (k) => (
    <div className="marquee__row" aria-hidden={k > 0 ? 'true' : undefined}>
      {list.map((t, i) => (
        <span key={i}>
          {t}
          <b>—</b>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? 'is-rev' : ''} ${className}`}>
      <div className="marquee__track">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
