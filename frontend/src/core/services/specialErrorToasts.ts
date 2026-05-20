import { alert } from "@app/components/toast";

interface ErrorToastMapping {
  regex: RegExp;
  i18nKey: string;
  defaultMessage: string;
}

// Centralized list of special backend error message patterns → friendly, translated toasts
const MAPPINGS: ErrorToastMapping[] = [
  {
    regex: /pdf contains an encryption dictionary/i,
    i18nKey: "errors.encryptedPdfMustRemovePassword",
    defaultMessage:
      "此 PDF 已加密，请先使用「解锁 PDF 表单」工具解除密码保护。",
  },
  {
    regex:
      /the pdf document is passworded and either the password was not provided or was incorrect/i,
    i18nKey: "errors.incorrectPasswordProvided",
    defaultMessage: "PDF 密码不正确或未提供密码。",
  },
];

function titleForStatus(status?: number): string {
  if (!status) return "网络错误";
  if (status >= 500) return "服务器错误";
  if (status >= 400) return "请求错误";
  return "请求失败";
}

/**
 * Match a raw backend error string against known patterns and show a friendly toast.
 * Returns true if a special toast was shown, false otherwise.
 */
export function showSpecialErrorToast(
  rawError: string | undefined,
  options?: { status?: number },
): boolean {
  const message = (rawError || "").toString();
  if (!message) return false;

  for (const mapping of MAPPINGS) {
    if (mapping.regex.test(message)) {
      // Best-effort translation without hard dependency on i18n config
      let body = mapping.defaultMessage;
      try {
        const anyGlobal: any = globalThis as any;
        const i18next = anyGlobal?.i18next;
        if (i18next && typeof i18next.t === "function") {
          body = i18next.t(mapping.i18nKey, {
            defaultValue: mapping.defaultMessage,
          });
        }
      } catch {
        /* ignore translation errors */
      }
      const title = titleForStatus(options?.status);
      alert({
        alertType: "error",
        title,
        body,
        expandable: true,
        isPersistentPopup: false,
      });
      return true;
    }
  }
  return false;
}
