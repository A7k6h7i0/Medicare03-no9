"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** Verified fallback — always returns 200 from Unsplash */
export const IMAGE_FALLBACK =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80&auto=format&fit=crop";

type Props = Omit<ImageProps, "src" | "onError"> & {
  src: string;
};

export function SafeImage({ src, alt, ...props }: Props) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (imgSrc !== IMAGE_FALLBACK) setImgSrc(IMAGE_FALLBACK);
      }}
    />
  );
}
