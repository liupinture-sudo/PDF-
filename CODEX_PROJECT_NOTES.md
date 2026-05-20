# Codex Project Notes

## Working Directory

Main source folder:

`C:\Users\22185\Desktop\Claude-Code-交接包-文档整理台\01-项目源码\Stirling-PDF-main`

Git repository folder:

`C:\Users\22185\Desktop\Claude-Code-交接包-文档整理台\01-项目源码\Stirling-PDF-main\.git`

When editing code, work in the main source folder above. The outer package folders are only for organization.

## Current Direction

This project is based on the Stirling PDF framework. The current custom product name is `PDF编辑器`.

Short-term product target:

- Frontend runs on Vercel.
- Backend runs on Render first, even if the free tier sleeps.
- Supabase can be used later for task data and temporary file storage.
- Start with an MVP that can be opened and demonstrated, then gradually reconnect real processing.

## Important Current State

- The frontend dev server has been run at `http://127.0.0.1:5173/`.
- The project currently has a local Git repository.
- Baseline commit: `02cded1 chore: initial project baseline`.
- MVP tool placeholder commit: `6b414a3 feat: show unavailable notice for MVP tools`.
- The old outer `03-交接说明` and `02-改动整理包` folders were intentionally removed. Use this file as the short Codex handoff note instead.

## Recent Custom Changes

Chinese/default UI:

- `frontend/src/core/i18n.ts` defaults the frontend language to `zh-CN`.
- `frontend/public/locales/zh-CN/translation.toml` was repaired and expanded.
- Visible Chinese branding is now `PDF编辑器`.

MVP tool behavior:

- `frontend/src/core/constants/temporarilyUnavailableTools.ts` lists tools that should remain visible but not open.
- `frontend/src/core/contexts/ToolWorkflowContext.tsx` intercepts those tools and shows a Chinese toast: `暂未开放`.
- Currently intercepted tools: `merge`, `split`, `compress`, `rotate`, `reorganizePages`, `convert`.
- Other tools should not be changed unless requested.

## Verification Commands

Frontend type check:

```powershell
cd C:\Users\22185\Desktop\Claude-Code-交接包-文档整理台\01-项目源码\Stirling-PDF-main\frontend
npm.cmd exec -- tsc --noEmit --project src/core/tsconfig.json
```

Temporary unavailable tools test:

```powershell
cd C:\Users\22185\Desktop\Claude-Code-交接包-文档整理台\01-项目源码\Stirling-PDF-main\frontend
npm.cmd exec -- vitest run src/core/constants/temporarilyUnavailableTools.test.ts --project core
```

## Notes For Future Work

- Do not remove the full Stirling framework yet. The user wants to keep it as the base.
- Keep original license/copyright files unless the user explicitly asks and legal requirements are reviewed.
- Do not fully delete non-MVP tools unless explicitly requested.
- For now, keep the selected MVP tools visible and show `暂未开放` on click.
- Real upload/process/download requires the backend. The Vite frontend alone cannot process PDFs.
- Before deployment work, inspect frontend API base URL handling and Render startup requirements.
