import { useState, type CSSProperties, type ReactNode } from 'react'

type Fit = 'cover' | 'contain'

interface FramedImageProps {
  /** Image URL. If falsy, the fallback shows immediately (no broken-image flash). */
  src?: string
  alt?: string
  /**
   * How the image sits in its frame:
   * - `cover`  → fill the whole frame, crop the overflow (photos / avatars)
   * - `contain`→ show the whole image, letter-box the gaps (logos / wordmarks)
   */
  fit?: Fit
  /** Inset in px, so a `contain` logo doesn't touch the frame edge. */
  pad?: number
  /** Shown when `src` is missing or the image fails to load (initials, monogram…). */
  fallback?: ReactNode
}

/**
 * Fits any image — a portrait photo or a company logo — into whatever frame its
 * parent defines. The parent owns the frame (size, shape, overflow, background);
 * this component just fills it edge-to-edge with the right `object-fit` and falls
 * back gracefully instead of leaving a broken-image icon.
 */
export function FramedImage({
  src,
  alt = '',
  fit = 'cover',
  pad,
  fallback = null,
}: FramedImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) return <>{fallback}</>

  const style: CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: fit,
    padding: pad,
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={style}
      onError={() => setFailed(true)}
    />
  )
}
