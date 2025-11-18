"use client";

export function PageContainer({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="flex flex-col min-h-screen items-center justify-center font-sans bg-default-50 text-default-900">
      {children}
    </section>
  );
}

export default function App() {
  return (
    <section className="flex flex-col min-h-screen items-center justify-center font-sans bg-default-50 text-default-900">
      This is the home content
    </section>
  );
}
