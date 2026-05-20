import type { ToolId } from "@app/types/toolId";

export const TEMPORARILY_UNAVAILABLE_TOOL_IDS = [
  "merge",
  "split",
  "compress",
  "rotate",
  "reorganizePages",
  "convert",
] as const satisfies readonly ToolId[];

const TEMPORARILY_UNAVAILABLE_TOOL_SET = new Set<ToolId>(
  TEMPORARILY_UNAVAILABLE_TOOL_IDS,
);

export const isTemporarilyUnavailableTool = (
  toolId: ToolId,
): boolean => TEMPORARILY_UNAVAILABLE_TOOL_SET.has(toolId);
