import { Participation } from "@/payload-types";

export function getProgress(p: Participation | null | undefined): number {
  return typeof p?.progress === "number" ? p.progress : 0;
}