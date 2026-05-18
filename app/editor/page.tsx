import { EditorShell } from "@/components/editor/editor-shell";

export default function EditorPage() {
  return (
    <EditorShell>
      <div className="flex h-[calc(100vh-3.5rem)] items-center justify-center">
        <p className="text-text-muted">Editor canvas</p>
      </div>
    </EditorShell>
  );
}
