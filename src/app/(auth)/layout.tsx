export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#120632] px-5 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(126,78,172,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(226,168,254,0.12),transparent_32%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(226,168,254,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(226,168,254,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center">
        {children}
      </div>
    </main>
  );
}
