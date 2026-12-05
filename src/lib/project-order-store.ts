import { Redis } from "@upstash/redis";
import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { INITIAL_PROJECTS } from "@/data/projects";
import defaultProjectOrder from "@/data/project-order.json";

const PROJECT_ORDER_REDIS_KEY = "mellow:project:order";
const LOCAL_PROJECT_ORDER_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "project-order.json"
);

const ProjectOrderSchema = z.array(z.string().min(1));

const DEFAULT_IDS = INITIAL_PROJECTS.map((p) => p.id);
const VALID_PROJECT_IDS = new Set(DEFAULT_IDS);

/**
 * Ensures the returned order contains every valid project ID from INITIAL_PROJECTS
 * exactly once: keeps the manual order for known IDs, drops removed ones, and
 * appends any newly synced projects at the end.
 */
export function sanitizeProjectOrder(ids: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const id of ids) {
    if (VALID_PROJECT_IDS.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }

  for (const id of DEFAULT_IDS) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }

  return result;
}

function getDefaultProjectOrder(): string[] {
  const parsed = ProjectOrderSchema.safeParse(defaultProjectOrder);
  if (parsed.success) {
    return sanitizeProjectOrder(parsed.data);
  }
  return [...DEFAULT_IDS];
}

function createRedisClient(): Redis | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return null;
  }

  return new Redis({ url, token });
}

let _redis: Redis | null | undefined;
function getRedis(): Redis | null {
  if (_redis === undefined) {
    _redis = createRedisClient();
  }
  return _redis;
}

/**
 * Reads the full ordered list of project IDs.
 * Uses Upstash Redis in production when configured, falling back to local project-order.json in development.
 */
export async function getProjectOrder(): Promise<string[]> {
  const redis = getRedis();

  if (redis) {
    try {
      const stored = await redis.get<unknown>(PROJECT_ORDER_REDIS_KEY);
      const parsed = ProjectOrderSchema.safeParse(stored);
      if (parsed.success) {
        return sanitizeProjectOrder(parsed.data);
      }
      const defaults = getDefaultProjectOrder();
      await redis.set(PROJECT_ORDER_REDIS_KEY, defaults);
      return defaults;
    } catch (error) {
      console.error("[project-order-store] Redis read failed, using defaults:", error);
      return getDefaultProjectOrder();
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_PROJECT_ORDER_PATH, "utf-8");
    const parsed = ProjectOrderSchema.safeParse(JSON.parse(raw));
    if (parsed.success) {
      return sanitizeProjectOrder(parsed.data);
    }
  } catch {
    // Ignore read errors and fall back to bundled defaults
  }

  return getDefaultProjectOrder();
}

/**
 * Persists the full ordered list of project IDs.
 */
export async function saveProjectOrder(ids: string[]): Promise<string[]> {
  const cleanIds = sanitizeProjectOrder(ids);
  const redis = getRedis();

  if (redis) {
    await redis.set(PROJECT_ORDER_REDIS_KEY, cleanIds);
    return cleanIds;
  }

  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    throw new Error(
      "Upstash Redis is not configured. Connect Upstash Redis (UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN) to persist project order changes in production."
    );
  }

  await fs.writeFile(
    LOCAL_PROJECT_ORDER_PATH,
    `${JSON.stringify(cleanIds, null, 2)}\n`,
    "utf-8"
  );
  return cleanIds;
}
