// src/app/(marketing)/layout.tsx

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
