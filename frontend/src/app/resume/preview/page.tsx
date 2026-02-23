"use client";

import ResumePreview from "@/components/resume/ResumePreview";
import { useApi } from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";
import { BaseResume } from "@/lib/api-types";
import { useSearchParams } from "next/navigation";
import {useEffect, useState} from "react";

export default function PreviewPage() {
    const searchParams = useSearchParams();
    const resumeId = searchParams.get("resumeId");
    const [baseResume, setBaseResume] = useState<BaseResume | null>(null);
    const [loading, setLoading] = useState(true);
    const api = useApi();
    useEffect(() => {
        if (resumeId) {
            api.getBaseResume(resumeId).then(setBaseResume).catch((e) => {
               console.error(e);
            }).finally(() => setLoading(false));
        }
    }, [api, resumeId]);

    if (!baseResume) return null;

    return <ResumePreview resume={baseResume.resume}/>;
}
