import React from "react";

export interface GoogleMapEmbedProps {
  src: string;
  title: string;
  className?: string;
}

export function GoogleMapEmbed({ src, title, className }: GoogleMapEmbedProps) {
  return (
    <iframe
      src={src}
      title={title}
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      className={className}
    />
  );
}
