"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useApi } from "@/hooks/use-api";
import type { BaseResume } from "@/lib/api-types";
import { useToast } from "@/hooks/use-toast";
import { Plus, FileText, Pencil, Trash2 } from "lucide-react";
import { OnboardingModal } from "@/components/builder/onboarding-modal";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function BuilderPage() {
  const [baseResumes, setBaseResumes] = useState<BaseResume[]>([]);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { toast } = useToast();
  const api = useApi();

  const fetchResumes = async () => {
    try {
      const data = await api.listBaseResumes();
      setBaseResumes(data);
      if (data.length === 0) setShowOnboarding(true);
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to load base resumes",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this base resume?")) return;
    try {
      await api.deleteBaseResume(id);
      setBaseResumes((prev) => prev.filter((r) => r.id !== id));
      toast({ title: "Deleted", description: "Base resume removed." });
      if (baseResumes.length <= 1) setShowOnboarding(true);
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to delete",
        variant: "destructive",
      });
    }
  };

  return (
    <ProtectedRoute>
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Base resumes</h1>
              <p className="text-muted-foreground">
                Create and manage base resumes. Use one per tailoring session.
              </p>
            </div>
            <Button asChild>
              <Link href="/builder/new">
                <Plus className="mr-2 h-4 w-4" />
                Create base resume
              </Link>
            </Button>
          </div>

          {loading ? (
            <p className="mt-6 text-muted-foreground">Loading…</p>
          ) : baseResumes.length === 0 ? (
            <Card className="mt-6">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 font-medium">No base resumes yet</p>
                <p className="text-sm text-muted-foreground">
                  Create one to start tailoring for jobs.
                </p>
                <Button asChild className="mt-4">
                  <Link href="/builder/new">Create your first base resume</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="mt-6 space-y-3">
              {baseResumes.map((br) => (
                <Card key={br.id}>
                  <CardContent className="flex items-center justify-between py-4">
                    <div>
                      <p className="font-medium">{br.label}</p>
                      <p className="text-sm text-muted-foreground">
                        Updated {new Date(br.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/builder/edit/${br.id}`}>
                          <Pencil className="mr-1 h-4 w-4" />
                          Edit
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(br.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      {showOnboarding && baseResumes.length === 0 && (
        <OnboardingModal
          open={showOnboarding}
          onOpenChange={setShowOnboarding}
        />
      )}
    </div>
    </ProtectedRoute>
  );
}
