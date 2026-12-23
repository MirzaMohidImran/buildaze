// Sets the page's <body> class (e.g. "page-home-7") before the page paints,
// exactly like the original <body class="..."> in each HTML file.
// `lang` corrects <html lang> on translated pages (the root layout is English).
export default function BodyClass({ name, lang }) {
  return <script dangerouslySetInnerHTML={{ __html: `document.body.className=${JSON.stringify(name)};${lang ? `document.documentElement.lang=${JSON.stringify(lang)};` : ''}` }} />;
}
