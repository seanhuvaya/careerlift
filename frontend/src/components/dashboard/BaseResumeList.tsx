"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useApi } from "@/hooks/use-api";
import type { BaseResume } from "@/lib/api-types";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, FileText, Star } from "lucide-react";
import { getPrimaryResumeId } from "@/components/profile/BaseResumeSelector";

export function BaseResumeList() {
  const api = useApi();
  const { toast } = useToast();
  const [resumes, setResumes] = useState<BaseResume[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchResumes = () => {
    api
      .listBaseResumes()
      .then(setResumes)
      .catch((e) => {
        toast({
          title: "Error",
          description: e instanceof Error ? e.message : "Failed to load",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchResumes();
  }, [api]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this base resume?")) return;
    try {
      await api.deleteBaseResume(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
      toast({ title: "Deleted", description: "Base resume removed." });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to delete",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 rounded-lg bg-slate-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (resumes.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center">
        <FileText className="mx-auto h-10 w-10 text-slate-400" />
        <p className="mt-2 font-medium text-slate-700">No base resumes yet</p>
        <p className="text-sm text-slate-500">Upload your first resume to start tailoring.</p>
        <Button asChild className="mt-4">
          <Link href="/builder/new">
            <Plus className="mr-2 h-4 w-4" />
            New Resume
          </Link>
        </Button>
      </div>
    );
  }

  const primaryId = typeof window !== "undefined" ? getPrimaryResumeId() : null;

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button asChild size="sm">
          <Link href="/builder/new">
            <Plus className="mr-2 h-4 w-4" />
            New resume
          </Link>
        </Button>
      </div>
      <ul className="space-y-2">
        {resumes.map((br, i) => (
          <motion.li
            key={br.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="transition-shadow hover:shadow-sm">
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium text-slate-900">
                    {br.label}
                    {primaryId === br.id && (
                      <Star className="ml-1.5 inline h-4 w-4 fill-amber-400 text-amber-500" aria-label="Primary" />
                    )}
                  </p>
                  <p className="text-xs text-slate-500">
                    Updated {new Date(br.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/builder/edit/${br.id}`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(br.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
