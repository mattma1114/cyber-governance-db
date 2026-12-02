import { Download } from "lucide-react";
import originals from "@/lib/original-word-files.json";

type ArchiveKind = keyof typeof originals;

export function OriginalWordDownload({ kind, id }: { kind: ArchiveKind; id: string | number }) {
  const files: Record<string, { digest: string; filename: string }> = originals[kind];
  const file = files[id];
  if (!file) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
    <a
      href={`/originals/${file.digest}.docx`}
      download={file.filename}
      className="my-2 inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"
    >
      <Download size={16} aria-hidden="true" />
      下载 Word 原件
    </a>
    {kind === "cases" && ["370", "629"].includes(String(id)) && (
      <a className="text-sm text-primary underline underline-offset-4"
        href={`/word-compatible/${file.digest}.docx`}
        download={file.filename.replace(/\.docx$/i, "（兼容版）.docx")}>
        下载 Word 兼容版
      </a>
    )}
    </div>
  );
}
