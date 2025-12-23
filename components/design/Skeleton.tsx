'use client';

import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
}

export default function Skeleton({ className = '', width, height }: SkeletonProps) {
  return (
    <div
      className={`bg-ios-gray-200 animate-pulse rounded ${className}`}
      style={{ width, height }}
    />
  );
}

