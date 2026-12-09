import type { AnonymousTaskResponse } from "@/lib/adapters/ai-adapter";

export type StoredAgeGroup = "3-4" | "4-5" | "5-6" | "6-7";
export type StoredContext = "school" | "home" | "museum";

/**
 * 匿名演示会话数据结构（仅存当前浏览器临时会话，不含任何儿童可识别信息）。
 */
export interface AnonymousDemoSession {
  sessionId: string;
  conceptId: string;
  ageGroup: StoredAgeGroup;
  context: StoredContext;
  responses: AnonymousTaskResponse[];
  updatedAt: string;
}

const STORAGE_KEY = "pclip_anonymous_demo_session_v1";

let memoryFallback: AnonymousDemoSession | null = null;

export function createAnonymousSessionId(): string {
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  const timePart = Date.now().toString(36).slice(-2).toUpperCase();
  return `DEMO-SESSION-${timePart}${randomPart}`;
}

export function loadAnonymousSession(): AnonymousDemoSession | null {
  if (typeof window === "undefined") {
    return memoryFallback;
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryFallback;
    const parsed = JSON.parse(raw) as Partial<AnonymousDemoSession>;
    if (
      typeof parsed.sessionId !== "string" ||
      !parsed.sessionId.startsWith("DEMO-SESSION-") ||
      typeof parsed.conceptId !== "string" ||
      !Array.isArray(parsed.responses)
    ) {
      return null;
    }

    return {
      sessionId: parsed.sessionId,
      conceptId: parsed.conceptId,
      ageGroup: parsed.ageGroup ?? "4-5",
      context: parsed.context ?? "school",
      responses: parsed.responses,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return memoryFallback;
  }
}

export function saveAnonymousSession(session: AnonymousDemoSession): void {
  memoryFallback = session;
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // 若浏览器禁用 sessionStorage，则退回纯内存临时存储，不影响页面体验。
  }
}

export function clearAnonymousSession(): void {
  memoryFallback = null;
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // 忽略存储清理异常
  }
}
