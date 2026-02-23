import { Nav } from "@/components/layout/nav";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <ProtectedRoute>
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-2xl px-4">
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="mt-1 text-muted-foreground">
            Configure tailoring goals and defaults.
          </p>
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Tailoring defaults</CardTitle>
              <CardDescription>
                Optional: set default tone and focus keywords for tailored resumes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tone">Default tone</Label>
                <Input
                  id="tone"
                  placeholder="e.g. formal, concise"
                  defaultValue=""
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords">Focus keywords (comma-separated)</Label>
                <Input
                  id="keywords"
                  placeholder="e.g. Python, AWS, distributed systems"
                  defaultValue=""
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  );
}
