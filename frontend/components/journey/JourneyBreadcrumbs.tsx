'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface JourneyBreadcrumbsProps {
  clientName?: string;
  clientId?: string;
  stage: string;
}

export function JourneyBreadcrumbs({ clientName, clientId, stage }: JourneyBreadcrumbsProps) {
  const pathname = usePathname();

  // Extract sub-page from pathname (e.g., /journey/discover/profile -> "profile")
  const pathSegments = pathname.split('/').filter(Boolean);
  const subPage = pathSegments.length > 2 ? pathSegments[2] : null;

  const clientQuery = clientId ? `?client=${clientId}` : '';

  return (
    <nav className="mb-4 flex items-center text-sm text-gray-600">
      <Link href="/" className="hover:text-blue-600 transition-colors">
        Home
      </Link>

      <span className="mx-2">›</span>

      {clientName ? (
        <>
          <Link href={`/journey${clientQuery}`} className="hover:text-blue-600 transition-colors">
            Journey
          </Link>
          <span className="mx-2">›</span>
          <span className="font-medium text-gray-900">{clientName}</span>
          <span className="mx-2">›</span>
          <span className="font-medium text-blue-600">{stage}</span>
          {subPage && (
            <>
              <span className="mx-2">›</span>
              <span className="text-gray-500 capitalize">{subPage}</span>
            </>
          )}
        </>
      ) : (
        <>
          <span className="font-medium text-blue-600">Journey</span>
          <span className="mx-2">›</span>
          <span className="text-gray-900">{stage}</span>
          {subPage && (
            <>
              <span className="mx-2">›</span>
              <span className="text-gray-500 capitalize">{subPage}</span>
            </>
          )}
        </>
      )}
    </nav>
  );
}
