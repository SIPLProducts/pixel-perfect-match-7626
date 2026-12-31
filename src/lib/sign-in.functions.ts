import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getRequestHeader } from "@tanstack/react-start/server";
import { parseSignInIdentifier } from "./sign-in-identifier";

export const signInWithUsername = createServerFn({ method: "POST" })
  .inputValidator((d: { username: string; password: string }) => z.object({ username: z.string().trim().min(3).max(30), password: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const parsed = parseSignInIdentifier(data.username);
    if (parsed?.kind !== "username") return { ok: false as const };
    const { signInByUsername } = await import("./sign-in.server");
    const session = await signInByUsername(parsed.username, data.password);
    return session ? { ok: true as const, ...session } : { ok: false as const };
  });


export const requestPasswordRecovery = createServerFn({ method: "POST" })
  .inputValidator((d: { identifier: string }) => z.object({ identifier: z.string().trim().min(1).max(255) }).parse(d))
  .handler(async ({ data }) => {
    const { requestPasswordReset } = await import("./sign-in.server");
    await requestPasswordReset(data.identifier, getRequestHeader("origin"));
    return { ok: true as const };
  });
