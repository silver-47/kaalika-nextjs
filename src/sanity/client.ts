import { createClient } from "next-sanity";
export const client = createClient({
  projectId: "5hf4jmwr",
  dataset: "production",
  apiVersion: "2026-05-15",
  useCdn: false,
});
