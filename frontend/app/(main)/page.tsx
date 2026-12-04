import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Bienvenue</h2>
        <p className="text-muted-foreground">
          Application de gestion avec agent IA.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {["Clients", "Documents", "Réunions"].map((title) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>Section à venir</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">0</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}