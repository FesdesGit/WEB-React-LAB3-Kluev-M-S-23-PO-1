export type ActionResult =
  | { ok: true }
  | { ok: false; kind: 'validation'; fieldErrors: Record<string, string[]> }
  | { ok: false; kind: 'auth' | 'forbidden'; message: string };