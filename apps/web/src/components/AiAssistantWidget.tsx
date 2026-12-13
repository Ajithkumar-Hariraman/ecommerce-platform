import { useEffect } from "react";

declare global {
  interface Window {
    AiAssistantConfig?: { clientId: string };
  }
}

const widgetBaseUrl = (
  import.meta.env?.VITE_AI_WIDGET_URL?.trim() || "http://localhost:4173"
).replace(/\/+$/, "");

export function AiAssistantWidget() {
  useEffect(() => {
    // The script initializes a page-wide widget. Keep it loaded across route changes and remounts.
    if (document.getElementById("ai-assistant-widget-script")) return;

    window.AiAssistantConfig = { clientId: "ecommerce-demo" };

    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = `${widgetBaseUrl}/ai-widget.css`;

    const script = document.createElement("script");
    script.id = "ai-assistant-widget-script";
    script.src = `${widgetBaseUrl}/ai-widget.js`;
    script.async = true;

    document.head.append(stylesheet, script);
  }, []);

  return null;
}
