import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface TexProps {
  /** Static LaTeX expression to render with KaTeX. */
  tex: string;
  /** Render in centered block display mode when true. */
  display?: boolean;
  className?: string;
}

export const Tex: React.FC<TexProps> = ({ tex, display = false, className = '' }) => {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      }),
    [tex, display]
  );

  if (display) {
    return (
      <div
        className={`sit-tex-display overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`sit-tex-inline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
