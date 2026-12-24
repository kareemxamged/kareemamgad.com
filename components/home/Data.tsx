/** Facts about the page for search engines, as JSON. "<" is escaped so no text can close the tag early. */
export default function Data({ of }: { of: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(of).replace(/</g, "\\u003c") }} />;
}
