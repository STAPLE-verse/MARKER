import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

import { sendEmail } from "./mailer";

const msg = { from: "a@example.com", to: "b@example.com", subject: "Hi", html: "<p>Hi</p>" };
const limited = { error: { name: "rate_limit_exceeded", message: "Too many requests" } };

describe("sendEmail", () => {
  beforeEach(() => {
    send.mockReset();
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("retries a rate-limited send", async () => {
    send.mockResolvedValueOnce(limited).mockResolvedValue({ error: null });

    const result = sendEmail(msg);
    await vi.runAllTimersAsync();

    expect(await result).toEqual({ success: true });
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("gives up after five attempts", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockResolvedValue(limited);

    const result = sendEmail(msg);
    await vi.runAllTimersAsync();

    expect((await result).success).toBe(false);
    expect(send).toHaveBeenCalledTimes(5);
  });
});
