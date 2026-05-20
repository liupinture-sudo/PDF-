import { Tooltip, ActionIcon } from "@mantine/core";
import { useTranslation } from "react-i18next";
import UndoIcon from "@mui/icons-material/Undo";
import RedoIcon from "@mui/icons-material/Redo";
import ContentCutIcon from "@mui/icons-material/ContentCut";
import RotateLeftIcon from "@mui/icons-material/RotateLeft";
import RotateRightIcon from "@mui/icons-material/RotateRight";
import DeleteIcon from "@mui/icons-material/Delete";
import InsertPageBreakIcon from "@mui/icons-material/InsertPageBreak";

interface PageEditorControlsProps {
  // Close/Reset functions
  onClosePdf: () => void;

  // Undo/Redo
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;

  // Page operations
  onRotate: (direction: "left" | "right") => void;
  onDelete: () => void;
  onSplit: () => void;
  onSplitAll: () => void;
  onPageBreak: () => void;
  onPageBreakAll: () => void;

  // Export functions (moved to right rail)
  onExportAll: () => void;
  exportLoading: boolean;

  // Selection state
  selectionMode: boolean;
  selectedPageIds: string[];
  displayDocument?: { pages: { id: string; pageNumber: number }[] };

  // Split state (for tooltip logic)
  splitPositions?: Set<string>;
  totalPages?: number;
}

const PageEditorControls = ({
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onRotate,
  onDelete,
  onSplit,
  onPageBreak,
  selectedPageIds,
  displayDocument,
  splitPositions,
}: PageEditorControlsProps) => {
  const { t } = useTranslation();

  // Calculate split tooltip text using smart toggle logic
  const getSplitTooltip = () => {
    if (!splitPositions || !displayDocument || selectedPageIds.length === 0) {
      return t("pageEditor.splitSelected", "拆分所选页");
    }

    const totalPages = displayDocument.pages.length;
    const selectedValidPageIds = displayDocument.pages
      .filter(
        (page, index) =>
          selectedPageIds.includes(page.id) && index < totalPages - 1,
      )
      .map((page) => page.id);

    if (selectedValidPageIds.length === 0) {
      return t("pageEditor.splitSelected", "拆分所选页");
    }

    const existingSplitsCount = selectedValidPageIds.filter((id) =>
      splitPositions.has(id),
    ).length;
    const noSplitsCount = selectedValidPageIds.length - existingSplitsCount;

    const willRemoveSplits = existingSplitsCount > noSplitsCount;

    if (willRemoveSplits) {
      return existingSplitsCount === selectedValidPageIds.length
        ? t("pageEditor.removeAllSelectedSplits", "移除所有所选拆分")
        : t("pageEditor.removeSelectedSplits", "移除所选拆分");
    } else {
      return existingSplitsCount === 0
        ? t("pageEditor.splitSelected", "拆分所选页")
        : t("pageEditor.completeSelectedSplits", "补全所选拆分");
    }
  };

  // Calculate page break tooltip text
  const getPageBreakTooltip = () => {
    return selectedPageIds.length > 0
      ? t("pageEditor.insertNPageBreaks", {
          count: selectedPageIds.length,
          defaultValue: `插入 ${selectedPageIds.length} 个分页符`,
        })
      : t("pageEditor.insertPageBreaks", "插入分页符");
  };

  return (
    <div
      style={{
        position: "sticky",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        background: "transparent",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          boxShadow: "0 -2px 8px rgba(0,0,0,0.04)",
          backgroundColor: "var(--bg-toolbar)",
          border: "1px solid var(--border-default)",
          borderRadius: "16px 16px 0 0",
          pointerEvents: "auto",
          minWidth: 360,
          maxWidth: 700,
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "1rem",
          paddingBottom: "1rem",
        }}
      >
        {/* Undo/Redo */}
        <Tooltip label={t("pageEditor.undo", "撤销")}>
          <ActionIcon
            onClick={onUndo}
            disabled={!canUndo}
            variant="subtle"
            style={{
              color: canUndo
                ? "var(--right-rail-icon)"
                : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <UndoIcon />
          </ActionIcon>
        </Tooltip>
        <Tooltip label={t("pageEditor.redo", "重做")}>
          <ActionIcon
            onClick={onRedo}
            disabled={!canRedo}
            variant="subtle"
            style={{
              color: canRedo
                ? "var(--right-rail-icon)"
                : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <RedoIcon />
          </ActionIcon>
        </Tooltip>

        <div
          style={{
            width: 1,
            height: 28,
            backgroundColor: "var(--mantine-color-gray-3)",
            margin: "0 8px",
          }}
        />

        {/* Page Operations */}
        <Tooltip label={t("pageEditor.rotateSelectedLeft", "向左旋转所选页")}>
          <ActionIcon
            onClick={() => onRotate("left")}
            disabled={selectedPageIds.length === 0}
            variant="subtle"
            style={{
              color:
                selectedPageIds.length > 0
                  ? "var(--right-rail-icon)"
                  : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <RotateLeftIcon />
          </ActionIcon>
        </Tooltip>
        <Tooltip label={t("pageEditor.rotateSelectedRight", "向右旋转所选页")}>
          <ActionIcon
            onClick={() => onRotate("right")}
            disabled={selectedPageIds.length === 0}
            variant="subtle"
            style={{
              color:
                selectedPageIds.length > 0
                  ? "var(--right-rail-icon)"
                  : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <RotateRightIcon />
          </ActionIcon>
        </Tooltip>
        <Tooltip label={t("pageEditor.deleteSelected", "删除所选页")}>
          <ActionIcon
            onClick={onDelete}
            disabled={selectedPageIds.length === 0}
            variant="subtle"
            style={{
              color:
                selectedPageIds.length > 0
                  ? "var(--right-rail-icon)"
                  : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <DeleteIcon />
          </ActionIcon>
        </Tooltip>
        <Tooltip label={getSplitTooltip()}>
          <ActionIcon
            onClick={onSplit}
            disabled={selectedPageIds.length === 0}
            variant="subtle"
            style={{
              color:
                selectedPageIds.length > 0
                  ? "var(--right-rail-icon)"
                  : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <ContentCutIcon />
          </ActionIcon>
        </Tooltip>
        <Tooltip label={getPageBreakTooltip()}>
          <ActionIcon
            onClick={onPageBreak}
            disabled={selectedPageIds.length === 0}
            variant="subtle"
            style={{
              color:
                selectedPageIds.length > 0
                  ? "var(--right-rail-icon)"
                  : "var(--right-rail-icon-disabled)",
            }}
            radius="md"
            size="lg"
          >
            <InsertPageBreakIcon />
          </ActionIcon>
        </Tooltip>
      </div>
    </div>
  );
};

export default PageEditorControls;
