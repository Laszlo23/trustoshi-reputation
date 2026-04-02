"use client";

import { useEffect, useState } from "react";
import {
  PROFILE_SAMPLE_CHANGED_EVENT,
  profileUseSampleData,
  readProfileSampleEffective,
} from "@/lib/profile/sample-command-center";

/** Syncs profile sample overlay with env + localStorage (sidebar toggle). */
export function useProfileSampleEffective(): boolean {
  const envDefault = profileUseSampleData();
  const [on, setOn] = useState(envDefault);
  useEffect(() => {
    const sync = () => setOn(readProfileSampleEffective());
    sync();
    window.addEventListener(PROFILE_SAMPLE_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROFILE_SAMPLE_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return on;
}
