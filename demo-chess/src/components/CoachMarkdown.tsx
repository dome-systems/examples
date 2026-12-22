import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** The coach writes markdown. Links open in a new tab, so a game is never lost. */
export function CoachMarkdown({ text }: { text: string }) {
  return (
    <div className="advice text-body-2">
      <Markdown remarkPlugins={[remarkGfm]} components={{ a: ({ children, href }) => <a href={href} target="_blank" rel="noreferrer">{children}</a> }}>
        {text}
      </Markdown>
    </div>
  );
}
