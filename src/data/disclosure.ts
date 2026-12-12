import { disclosureConfig } from "@/config/siteConfig";

/**
 * Helper to resolve disclosed product/provider names vs neutral equivalents
 * based on `disclosureConfig.anonymizeClientNames`.
 */
export function d(named: string, anonymized: string): string {
  return disclosureConfig.anonymizeClientNames ? anonymized : named;
}

export const brandLabels = {
  autocrm: () =>
    d(
      "AutoNgage",
      "Enterprise Omnichannel Dealership AI Platform",
    ),
  autocrmShort: () =>
    d("AutoNgage", "Omnichannel Dealership Platform"),
  msil: () => "Enterprise Automotive OEM",
  msilAskAi: () =>
    d("AskAI", "Enterprise Automotive Conversational AI"),
  askAiPrefix: () => d("AskAI-", "ConversationalAI-"),
  askAiQueryOrch: () =>
    d("AskAI-QueryOrchestrator", "ConversationalAI-QueryOrchestrator"),
  askAiSalesAdvisor: () =>
    d("AskAI-SalesAdvisorService", "ConversationalAI-SalesAdvisorService"),
  askAiProductInsight: () =>
    d("AskAI-ProductInsightService", "ConversationalAI-ProductInsightService"),
  arena: () => "Primary Retail Channel",
  nexa: () => "Secondary Retail Channel",
  retailChannelsSummary: () => "Primary & Secondary Retail Channels",
  airtelIq: () => d("Airtel IQ", "WhatsApp BSP Provider A"),
  routeMobile: () => d("Route Mobile (RML)", "WhatsApp BSP Provider B"),
  routeMobileShort: () => d("Route Mobile", "WhatsApp BSP Provider B"),
  autoInsights: () =>
    d("Auto Insights Text2SQL", "Connected Telemetry Text2SQL"),
  autoInsightsShort: () =>
    d("Auto Insights", "Connected Telemetry Insights"),
};
