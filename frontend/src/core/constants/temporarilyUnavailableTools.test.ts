import { describe, expect, test } from "vitest";
import {
  isTemporarilyUnavailableTool,
  TEMPORARILY_UNAVAILABLE_TOOL_IDS,
} from "@app/constants/temporarilyUnavailableTools";

describe("temporarily unavailable tools", () => {
  test("marks the MVP PDF tools as visible but not openable", () => {
    expect(TEMPORARILY_UNAVAILABLE_TOOL_IDS).toEqual([
      "merge",
      "split",
      "compress",
      "rotate",
      "reorganizePages",
      "convert",
    ]);
  });

  test("does not block unrelated tools", () => {
    expect(isTemporarilyUnavailableTool("crop")).toBe(false);
    expect(isTemporarilyUnavailableTool("read")).toBe(false);
  });
});
