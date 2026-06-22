'use client';

import { useState } from 'react';

/**
 * Renders an image by convention path. If the file is missing (404) it falls
 * back to the emoji on a gradient — so cards never show a broken-image icon.
 * Drop a file at the `src` path (e.g. public/images/templates/<slug>.jpg) and
 * it appears automatically; no code change needed.
 */
export function CardImage({
  src,
  emoji,
  className = '',
  emojiClassName = 'text-4xl',
}: {
  src: string;
  emoji?: string;
  className?: string;
  emojiClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br from-brand-light to-surface ${emojiClassName} ${className}`}
    >
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {failed && <span>{emoji}</span>}
    </div>
  );
}
