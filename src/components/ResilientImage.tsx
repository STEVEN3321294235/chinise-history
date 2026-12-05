import { useState } from 'react';
import { ScrollText } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-100 text-zinc-500 p-6 text-center border border-zinc-200 ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <ScrollText className="w-7 h-7 mb-2 text-zinc-400" strokeWidth={1.5} />
        <span className="font-serif text-sm text-zinc-700">{caption || alt}</span>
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
    />
  );
}
