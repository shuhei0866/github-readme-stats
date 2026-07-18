import { describe, expect, it, jest } from "@jest/globals";
import wakatime from "../api/wakatime.js";

describe("Test /api/wakatime", () => {
  it("should return 410 because the endpoint is disabled", async () => {
    const req = {
      query: {
        username: "anuraghazra",
        api_domain: "169.254.169.254",
      },
    };
    const res = {
      statusCode: 200,
      setHeader: jest.fn(),
      end: jest.fn(),
    };

    await wakatime(req, res);

    expect(res.statusCode).toBe(410);
    expect(res.setHeader.mock.calls).toEqual([
      ["Content-Type", "text/plain; charset=utf-8"],
    ]);
    expect(res.end).toHaveBeenCalledTimes(1);
    expect(res.end).toHaveBeenCalledWith("Endpoint disabled by operator");
  });
});
