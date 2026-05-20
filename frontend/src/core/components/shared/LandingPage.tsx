import React, { useState } from "react";
import { Container } from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { useTranslation } from "react-i18next";
import { useFileHandler } from "@app/hooks/useFileHandler";
import { useFileActionTerminology } from "@app/hooks/useFileActionTerminology";
import MobileUploadModal from "@app/components/shared/MobileUploadModal";
import { openFilesFromDisk } from "@app/services/openFilesFromDisk";
import { LandingDocumentStack } from "@app/components/shared/LandingDocumentStack";
import { LandingActions } from "@app/components/shared/LandingActions";
import "@app/components/shared/LandingPage.css";

const LandingPage = () => {
  const { t } = useTranslation();
  const { addFiles } = useFileHandler();
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const terminology = useFileActionTerminology();
  const [mobileUploadModalOpen, setMobileUploadModalOpen] = useState(false);

  const handleFileDrop = async (files: File[]) => {
    await addFiles(files);
  };

  const handleNativeUploadClick = async () => {
    const files = await openFilesFromDisk({
      multiple: true,
      onFallbackOpen: () => fileInputRef.current?.click(),
    });
    if (files.length > 0) {
      await addFiles(files);
    }
  };

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
      await addFiles(files);
    }
    event.target.value = "";
  };

  const handleFilesReceivedFromMobile = async (files: File[]) => {
    if (files.length > 0) {
      await addFiles(files);
    }
  };

  const workflowItems = [
    {
      title: t("landing.workflows.library.title", "文档库"),
      description: t(
        "landing.workflows.library.description",
        "集中管理 PDF、Word、扫描件与常用资料。",
      ),
    },
    {
      title: t("landing.workflows.organize.title", "批量整理"),
      description: t(
        "landing.workflows.organize.description",
        "合并、拆分、重排页面，快速处理多份文件。",
      ),
    },
    {
      title: t("landing.workflows.convert.title", "格式转换"),
      description: t(
        "landing.workflows.convert.description",
        "PDF 与 Office、图片等格式互转，保留常用办公流程。",
      ),
    },
    {
      title: t("landing.workflows.ocr.title", "OCR 识别"),
      description: t(
        "landing.workflows.ocr.description",
        "把扫描件变成可搜索、可复制、可归档的文档。",
      ),
    },
  ];

  return (
    <Container
      size="70rem"
      p={0}
      h="100%"
      className="flex min-h-0 flex-col"
      style={{ position: "relative" }}
    >
      <Dropzone
        onDrop={handleFileDrop}
        multiple
        activateOnClick={false}
        enablePointerEvents
        aria-label={terminology.dropFilesHere}
        className="landing-dropzone flex min-h-0 flex-1 cursor-default flex-col items-center justify-center border-none bg-transparent px-4 py-8 shadow-none outline-none"
        styles={{
          root: {
            border: "none !important",
            backgroundColor: "transparent",
            overflow: "visible",
          },
          inner: {
            overflow: "visible",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          },
        }}
      >
        <LandingDocumentStack />

        <div className="landing-kicker">
          {t("landing.kicker", "文档整理工作台")}
        </div>
        <h1 className="landing-title">
          {t("landing.heroTitle", "整理 PDF、Word 和扫描件")}
        </h1>
        <p className="landing-subtitle">
          {t(
            "landing.heroSubtitle",
            "拖入文件即可开始整理、转换、OCR、合并和压缩。底层保留成熟 PDF 工具，入口重新面向资料归档与办公整理。",
          )}
        </p>

        <LandingActions
          fileInputRef={fileInputRef}
          onUploadClick={() => void handleNativeUploadClick()}
          onMobileUploadClick={() => setMobileUploadModalOpen(true)}
          onFileSelect={handleFileSelect}
        />

        <div className="landing-workflows" aria-label="Document workflows">
          {workflowItems.map((item) => (
            <div className="landing-workflow" key={item.title}>
              <div className="landing-workflow-title">{item.title}</div>
              <div className="landing-workflow-description">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </Dropzone>

      <MobileUploadModal
        opened={mobileUploadModalOpen}
        onClose={() => setMobileUploadModalOpen(false)}
        onFilesReceived={handleFilesReceivedFromMobile}
      />
    </Container>
  );
};

export default LandingPage;
