import Script from "next/script";
import { site } from "@/content/site";

/**
 * Eva Speaks voice agent. The widget reads `window.VoiceOpsWidget` the moment its
 * script runs, so the config goes in an inline script in the HTML first; the widget
 * itself loads when the browser is idle, so it never delays the page.
 */
export function VoiceWidget() {
  const { key, src } = site.voiceWidget;
  if (!key) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `window.VoiceOpsWidget=${JSON.stringify({ widgetKey: key })};` }} />
      <Script id="voiceops-widget" src={src} strategy="lazyOnload" />
    </>
  );
}
