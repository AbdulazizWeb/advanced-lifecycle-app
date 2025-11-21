import { AppSidebar } from "@/components/ui/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full h-[93%] p-3 overflow-auto flex">
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}
