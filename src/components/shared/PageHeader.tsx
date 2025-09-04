interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actionButton?: React.ReactNode;
}

/**
 * Reusable page header component with title, subtitle, and optional action button
 * Used across different pages for consistent header styling
 */
export default function PageHeader({ title, subtitle, actionButton }: PageHeaderProps) {
  return (
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {subtitle && (
            <p className="text-gray-600 mt-1">{subtitle}</p>
          )}
        </div>
        {actionButton && (
          <div className="flex items-center space-x-2">
            {actionButton}
          </div>
        )}
      </div>
    </div>
  );
}
