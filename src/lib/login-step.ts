export type LoginStep = "identifier" | "password" | "success";

// Success is entered only after the existing authentication call succeeds.
export function loginStepAction(step: LoginStep) {
  if (step === "identifier") return "continue" as const;
  if (step === "password") return "authenticate" as const;
  return "open-workspace" as const;
}