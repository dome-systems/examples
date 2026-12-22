/** A screen beside the chat, with the same title row. */
export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="head">
        <div className="column">
          <h1>{title}</h1>
        </div>
      </header>
      <div className="page column">{children}</div>
    </>
  );
}
