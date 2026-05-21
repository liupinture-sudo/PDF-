import { describe, expect, test } from "vitest";
import {
  isTemporarilyUnavailableTool,
  TEMPORARILY_UNAVAILABLE_TOOL_IDS,
} from "@app/constants/temporarilyUnavailableTools";

describe("temporarily unavailable tools", () => {
  test("does not block validated MVP PDF tools", () => {
    expect(TEMPORARILY_UNAVAILABLE_TOOL_IDS).toEqual([]);
  });

  test("does not block unrelated tools", () => {
    expect(isTemporarilyUnavailableTool("merge")).toBe(false);
    expect(isTemporarilyUnavailableTool("split")).toBe(false);
    expect(isTemporarilyUnavailableTool("compress")).toBe(false);
    expect(isTemporarilyUnavailableTool("rotate")).toBe(false);
    expect(isTemporarilyUnavailableTool("reorganizePages")).toBe(false);
    expect(isTemporarilyUnavailableTool("convert")).toBe(false);
    expect(isTemporarilyUnavailableTool("crop")).toBe(false);
    expect(isTemporarilyUnavailableTool("read")).toBe(false);
  });
});
