export const metadata = { title: "Reader · Döblin Lernlandschaft" };

export default function ReaderPage() {
  const config = `window.KEHLMANN_READER_MODE="open";window.KEHLMANN_READER_MODE_LABEL="Offene Version";window.KEHLMANN_READER_CONFIG={forcedLessonId:null,localMode:true};`;
  return (
    <>
      <link rel="stylesheet" href="/reader/styles.css" />
      <div className="site-background" aria-hidden="true" />
      <script dangerouslySetInnerHTML={{ __html: config }} />
      <script type="module" src="/reader/app.js" />
    </>
  );
}
