import Sidebar from "@/src/components/Sidebar";


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="min-h-screen w-screen flex bg-background">
        <Sidebar/>

          <main className="mx-auto w-full flex-1 px-4 py-6">
            <div className="rounded-2xl border border-border/60 bg-background/70 p-4 shadow-sm backdrop-blur md:p-6">
              {children}
            </div>
          </main>
    </div>
  );
}
