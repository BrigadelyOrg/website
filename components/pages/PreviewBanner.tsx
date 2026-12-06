/** Shown on a page opened in preview: says whether it is a draft and how to leave preview. */
export default function PreviewBanner({ path, draft }: { path: string; draft: boolean }) {
  return (
    <div className="fixed inset-x-0 top-0 z-[70] bg-amber-300 px-4 py-2 text-center font-sans text-sm font-semibold text-[#0A0A0A]">
      Preview{draft ? ": this page is a draft and not public" : ""}.{" "}
      <a href={`/api/preview/exit?path=${encodeURIComponent(path)}`} className="underline underline-offset-2">
        Exit preview
      </a>
    </div>
  );
}
