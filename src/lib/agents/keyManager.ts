import { env } from "@/lib/env";

let serperKeyIndex = 0;

const fallbackSerperKeys = [
  "7e1bc4c209c2b980597e5b5e3be408d07082c609",
  "3caee5f52382792cb8501f149a698ace9989feff",
  "7bf18ae35cdd9d966ccc2253089961547063277d"
];

let allSerperKeys: string[] = [];

function initSerperKeys() {
  if (allSerperKeys.length > 0) return;
  const envKeys = (env.SERPER_API_KEYS && env.SERPER_API_KEYS.length > 0) 
    ? env.SERPER_API_KEYS.filter(k => k && k.trim() !== "") 
    : [];
  allSerperKeys = [...envKeys, ...fallbackSerperKeys];
}

export function getSerperKeysCount() {
  initSerperKeys();
  return allSerperKeys.length;
}

export function getNextSerperKey() {
  initSerperKeys();
  const key = allSerperKeys[serperKeyIndex % allSerperKeys.length];
  serperKeyIndex++;
  return key;
}
