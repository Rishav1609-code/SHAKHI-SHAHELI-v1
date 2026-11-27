import React, { useState } from 'react';
import { SakhiEmblem } from './CraftMotifs';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Sakhi Saheli heirloom visual'}
        className={`flex flex-col items-center justify-center bg-[#EFEAE2] dark:bg-[#221E1B] text-[#6B645C] dark:text-[#B3AAA0] p-6 text-center ${className}`}
      >
        <SakhiEmblem className="w-8 h-8 text-[#C59B27] mb-3" />
        <span className="font-display text-lg text-[#1A1816] dark:text-[#FAF8F5]">
          {fallbackTitle || alt || 'Sakhi Saheli'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
