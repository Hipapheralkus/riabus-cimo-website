import { useState, type ComponentPropsWithoutRef } from 'react';

/** Shown instead of an image that is missing or fails to load. */
const PLACEHOLDER_SRC = '/images/missing-image.svg';

interface OptimizedImageProps extends ComponentPropsWithoutRef<'img'> {
  /** Without a source the placeholder is shown straight away. */
  src: string | undefined;
  alt: string;
  placeholderSrc?: string;
}

/** <img> that switches to a placeholder once if its source fails to load. */
const OptimizedImage = ({
  src,
  alt,
  width = 120,
  height = 120,
  className = '',
  placeholderSrc = PLACEHOLDER_SRC,
  ...props
}: OptimizedImageProps) => {
  // Remembers which source failed, so a new `src` gets its own attempt.
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const showPlaceholder = src === undefined || failedSrc === src;

  return (
    <img
      {...props}
      src={showPlaceholder ? placeholderSrc : src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      // No handler on the placeholder, so a missing placeholder cannot loop.
      onError={showPlaceholder ? undefined : () => setFailedSrc(src)}
    />
  );
};

interface EmailImageProps extends Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'> {
  email: string;
}

/** E-mail address drawn as an image (public/images/emails), so scrapers cannot read it. */
const EmailImage = ({ email, width = 200, height = 30, ...props }: EmailImageProps) => {
  const username = email.split('@')[0] ?? email;

  return (
    <OptimizedImage
      title="E-mailová adresa je obrázok kvôli ochrane pred spamom"
      {...props}
      src={`/images/emails/email-protected-${username}.webp`}
      alt="E-mailový kontakt"
      width={width}
      height={height}
    />
  );
};

export { OptimizedImage, EmailImage };
