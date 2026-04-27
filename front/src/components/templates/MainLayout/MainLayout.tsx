interface MainLayoutProps {
  header: React.ReactNode
  children: React.ReactNode
}

export function MainLayout({ header, children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-brown-dark text-white">
      {header}
      <main className="max-w-lg mx-auto px-4 py-5 pb-10">
        {children}
      </main>
    </div>
  )
}
