export type AccessInput = {
  email: unknown;
};

export type AccessResult = {
  ok: boolean;
  error?: "invalid";
};

export type AccessMode = "test" | "kit";

export const ACCESS_MODE: AccessMode = "test";

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asEmail(value: unknown) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, 200).toLowerCase();
}

export async function submitAccess(input: AccessInput): Promise<AccessResult> {
  const email = asEmail(input.email);
  if (!EMAIL_OK.test(email)) {
    return { ok: false, error: "invalid" };
  }

  if (ACCESS_MODE === "test") {
    return { ok: true };
  }

  return connectAccess({ email });
}

async function connectAccess(input: { email: string }): Promise<AccessResult> {
  void input;
  return { ok: false, error: "invalid" };
}
