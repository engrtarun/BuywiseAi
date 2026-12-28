import { env } from "@/lib/env";

let serperKeyIndex = 0;
let allSerperKeys: string[] = [];

function initSerperKeys() {
  if (allSerperKeys.length > 0) return;
  allSerperKeys = (env.SERPER_API_KEYS ?? []).filter((key) => key && key.trim() !== "");
}

export function getSerperKeysCount(): number {
  initSerperKeys();
  return allSerperKeys.length;
}

export function getNextSerperKey(): string {
  initSerperKeys();
  if (allSerperKeys.length === 0) return "";
  const key = allSerperKeys[serperKeyIndex % allSerperKeys.length];
  serperKeyIndex++;
  return key;
}
