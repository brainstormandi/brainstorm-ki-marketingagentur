"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import AmbrelScrollCanvas from './AmbrelScrollCanvas';

export default function GlobalAmbrelBackdrop() {
  const pathname = usePathname();
  if (pathname?.startsWith('/archiv-startseite')) {
    return null;
  }
  return <AmbrelScrollCanvas />;
}
