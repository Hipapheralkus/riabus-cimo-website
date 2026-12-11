import { useState, type ComponentPropsWithoutRef, type SyntheticEvent } from 'react';

interface OptimizedImageProps extends ComponentPropsWithoutRef<'img'> {
  src: string;
  alt: string;
  placeholderSrc?: string;
}

// Component that handles missing images gracefully
const OptimizedImage = ({
  src,
  alt,
  width = 120,
  height = 120,
  className = '',
  placeholderSrc = '/images/missing-image.webp', // Path to your missing image placeholder
  ...props
}: OptimizedImageProps) => {
  const [error, setError] = useState(false);
  
  // Only log the error once, not continuously
  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!error) {
      console.log(`Image not found: ${src} - using placeholder instead`);
      setError(true);
      
      // Use the placeholder image
      e.currentTarget.src = placeholderSrc;
      
      // Remove the onerror handler to prevent infinite loops if placeholder also fails
      e.currentTarget.onerror = null;
    }
  };
  
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      {...props}
    />
  );
};

interface EmailImageProps extends ComponentPropsWithoutRef<'img'> {
  email: string;
}

// Email Image component with improved error handling
const EmailImage = ({ email, width = 200, height = 30, className = '', ...props }: EmailImageProps) => {
  const [error, setError] = useState(false);
  
  // Get the username part for the image name
  const username = email.split('@')[0];
  
  // Path to the email image
  const imagePath = `/images/emails/email-protected-${username}.webp`;
  
  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!error) {
      console.log(`Email image not found: ${imagePath} - using placeholder`);
      setError(true);
      e.currentTarget.src = `/api/placeholder/${width}/${height}`;
      e.currentTarget.onerror = null;
    }
  };
  
  return (
    <img
      src={imagePath}
      alt="E-mail contact"
      width={width}
      height={height}
      className={className}
      title="Contact email (image to prevent spam)"
      onError={handleError}
      {...props}
    />
  );
};

export { OptimizedImage, EmailImage };