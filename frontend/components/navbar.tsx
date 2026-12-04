import Link from "next/link";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="flex h-14 items-center gap-2 border-b px-4">
      <SidebarTrigger />
      <h1 className="font-semibold">Tableau de bord</h1>
      <div className="ml-auto">
        <Button asChild variant="outline" size="sm">
          <Link href="/login">Se connecter</Link>
        </Button>
      </div>
    </header>
  );
}