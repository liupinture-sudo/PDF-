import React, { useState } from "react";
import { Stack } from "@mantine/core";
import { useTranslation } from "react-i18next";
import { BaseAnnotationTool } from "@app/components/annotation/shared/BaseAnnotationTool";
import { ImageUploader } from "@app/components/annotation/shared/ImageUploader";

interface ImageToolProps {
  onImageChange?: (data: string | null) => void;
  disabled?: boolean;
}

export const ImageTool: React.FC<ImageToolProps> = ({
  onImageChange,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const [, setImageData] = useState<string | null>(null);

  const handleImageUpload = async (file: File | null) => {
    if (file && !disabled) {
      try {
        const result = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              resolve(e.target.result as string);
            } else {
              reject(new Error("Failed to read file"));
            }
          };
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(file);
        });

        setImageData(result);
        onImageChange?.(result);
      } catch (error) {
        console.error("Error reading file:", error);
      }
    } else if (!file) {
      setImageData(null);
      onImageChange?.(null);
    }
  };

  const toolConfig = {
    enableImageUpload: true,
    showPlaceButton: true,
    placeButtonText: "放置图片",
  };

  return (
    <BaseAnnotationTool
      config={toolConfig}
      onSignatureDataChange={onImageChange}
      disabled={disabled}
    >
      <Stack gap="sm">
        <ImageUploader
          onImageChange={handleImageUpload}
          disabled={disabled}
          label={t("annotation.uploadImage", "上传图片")}
          placeholder={t("annotation.selectImageFile", "选择图片文件")}
          hint={t("annotation.imageHint", "上传 PNG、JPG、SVG 或其他图片文件放置到 PDF 上。SVG 文件将自动转换为 PNG 以确保兼容性。")}
        />
      </Stack>
    </BaseAnnotationTool>
  );
};
