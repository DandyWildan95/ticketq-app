'use client';

import Image from 'next/image';

interface DashboardHeaderProps {
  title?: string;
}

export default function DashboardHeader({ title = "TiketQ" }: DashboardHeaderProps) {
  return (
    <header className="bg-primary-blue h-16 flex items-center px-6">
      <div className="flex items-center">
        {/* TiketQ Logo */}
        <div className="flex items-center">
          <Image
            src="/assets/tiketq_logo.webp"
            alt="TiketQ Logo"
            width={120}
            height={36}
            className="h-9 w-auto"
            priority
          />
        </div>
      </div>
    </header>
  );
}
