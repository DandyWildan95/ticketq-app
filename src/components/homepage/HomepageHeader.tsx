'use client';

interface HomepageHeaderProps {
  title?: string;
}

export default function HomepageHeader({ title = "TiketQ" }: HomepageHeaderProps) {
  return (
    <header className="bg-primary-blue h-16 flex items-center px-6">
      <div className="flex items-center">
        {/* TiketQ Logo */}
        <div className="text-white text-2xl font-bold flex items-center">
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            className="mr-2"
          >
            {/* Simple airplane icon */}
            <path 
              d="M21 16V8C21 6.9 20.1 6 19 6H17L12 1L10 3L14 8H7L5 6H3L4 8L2 10L4 12L3 14H5L7 12H14L10 17L12 19L17 14H19C20.1 14 21 13.1 21 12V16Z" 
              fill="currentColor"
            />
          </svg>
          {title}
        </div>
      </div>
    </header>
  );
}
