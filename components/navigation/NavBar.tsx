'use client';

import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { Region } from '@/types';

interface NavBarProps {
  title: string;
  region?: Region;
  onRegionChange?: (region: Region) => void;
  showNotifications?: boolean;
  rightAction?: React.ReactNode;
}

export default function NavBar({
  title,
  region,
  onRegionChange,
  showNotifications = false,
  rightAction,
}: NavBarProps) {
  const regions: Region[] = ['US', 'Global', 'JP', 'EU', 'KR'];

  return (
    <div className="bg-white border-b border-ios-gray-200 safe-top sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center flex-1 min-w-0">
          {region && onRegionChange ? (
            <button
              onClick={() => {
                const currentIndex = regions.indexOf(region);
                const nextIndex = (currentIndex + 1) % regions.length;
                onRegionChange(regions[nextIndex]);
              }}
              className="flex items-center gap-1 text-ios-blue text-sm font-medium active:opacity-70"
            >
              {region}
              <ChevronDown size={16} />
            </button>
          ) : (
            <div className="flex-1" />
          )}
          <h1 className="text-lg font-semibold absolute left-1/2 transform -translate-x-1/2">
            {title}
          </h1>
        </div>
        <div className="flex items-center gap-4 flex-1 justify-end">
          {showNotifications && (
            <button className="active:opacity-70">
              <Bell size={22} className="text-ios-gray-900" />
            </button>
          )}
          {rightAction}
        </div>
      </div>
    </div>
  );
}

