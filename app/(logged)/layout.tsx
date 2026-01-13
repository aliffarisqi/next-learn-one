export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <header>Dashboard Layout Navbar</header>
      {children}
    </main>
  );
}
