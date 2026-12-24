import "./fonts.css";
import "./stores.css";

// IBM Plex Sans Arabic is self-hosted from /public/stores/fonts (see fonts.css),
// so the build never depends on reaching Google Fonts.
export default function StoresLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: '"IBM Plex Sans Arabic", system-ui, "Segoe UI", Tahoma, sans-serif' }}>{children}</div>
  );
}
