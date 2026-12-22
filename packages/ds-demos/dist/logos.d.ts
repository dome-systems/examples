import { FC, SVGProps } from 'react';

type LogoProps = Omit<SVGProps<SVGSVGElement>, "dangerouslySetInnerHTML" | "children"> & {
    /** Rendered size in px (width = height). */
    size?: number;
};
/** A logo is an icon too (`iconSet: "brand"`): whatever takes an icon draws it in its own colors. */
type LogoComponent = FC<LogoProps> & {
    /** The logo's name in the set, e.g. "anthropic". */
    logoName: string;
    iconName: string;
    iconSet: "brand";
};
declare function createLogo(name: string, viewBox: string, light: string, dark?: string): LogoComponent;

declare const AhrefsLogo: LogoComponent;
declare const AshbyLogo: LogoComponent;
declare const BufferLogo: LogoComponent;
declare const CanvasLmsLogo: LogoComponent;
declare const Context7Logo: LogoComponent;
declare const CoupaLogo: LogoComponent;
declare const DocuSignLogo: LogoComponent;
declare const DomeDocsLogo: LogoComponent;
declare const EpicFhirLogo: LogoComponent;
declare const GmailLogo: LogoComponent;
declare const GongLogo: LogoComponent;
declare const GoogleCalendarLogo: LogoComponent;
/** Google's official full-color Drive product mark, stored locally from its product lockup SVG. */
declare const GoogleDriveLogo: LogoComponent;
declare const GoogleWorkspaceLogo: LogoComponent;
declare const KandjiLogo: LogoComponent;
declare const LinearLogo: LogoComponent;
declare const LoopsLogo: LogoComponent;
declare const NetSuiteLogo: LogoComponent;
declare const OktaLogo: LogoComponent;
declare const PostHogLogo: LogoComponent;
declare const RssLogo: LogoComponent;
declare const ShipStationLogo: LogoComponent;
declare const SnowflakeLogo: LogoComponent;
/** TinyFish's orange-and-gold fish mark, checked into the DS rather than loaded from a CDN. */
declare const TinyfishLogo: LogoComponent;
declare const TwilioLogo: LogoComponent;
declare const VantaLogo: LogoComponent;
declare const WorkdayLogo: LogoComponent;
declare const ZoomLogo: LogoComponent;
declare const INTEGRATION_LOGO_NAMES: readonly ["ahrefs", "ashby", "buffer", "canvas-lms", "context7", "coupa", "docusign", "domedocs", "epic-fhir", "gmail", "gong", "google-calendar", "google-drive", "google-workspace", "kandji", "linear", "loops", "netsuite", "okta", "posthog", "rss", "shipstation", "snowflake", "tinyfish", "twilio", "vanta", "workday", "zoom"];
type IntegrationLogoName = (typeof INTEGRATION_LOGO_NAMES)[number];
declare const INTEGRATION_LOGOS: Record<IntegrationLogoName, LogoComponent>;
declare const INTEGRATION_LOGO_LABELS: Record<IntegrationLogoName, string>;

declare const AnthropicLogo: LogoComponent;
declare const OpenAiLogo: LogoComponent;
declare const GeminiLogo: LogoComponent;
declare const MistralLogo: LogoComponent;
declare const MetaLogo: LogoComponent;
declare const XaiLogo: LogoComponent;
declare const DeepSeekLogo: LogoComponent;
declare const MoonshotLogo: LogoComponent;
declare const GroqLogo: LogoComponent;
declare const AmazonBedrockLogo: LogoComponent;
declare const AzureOpenAiLogo: LogoComponent;
declare const TogetherLogo: LogoComponent;
declare const FireworksLogo: LogoComponent;
declare const AwsLogo: LogoComponent;
declare const DomeLogo: LogoComponent;
declare const TensorlakeLogo: LogoComponent;
declare const E2bLogo: LogoComponent;
declare const VercelLogo: LogoComponent;
declare const PerplexityLogo: LogoComponent;
declare const CohereLogo: LogoComponent;
declare const OpenRouterLogo: LogoComponent;
declare const CerebrasLogo: LogoComponent;
declare const NvidiaLogo: LogoComponent;
declare const DeepInfraLogo: LogoComponent;
declare const SambaNovaLogo: LogoComponent;
declare const Ai21Logo: LogoComponent;
declare const DatabricksLogo: LogoComponent;
declare const VllmLogo: LogoComponent;
declare const OllamaLogo: LogoComponent;
declare const QwenLogo: LogoComponent;
declare const MicrosoftLogo: LogoComponent;
declare const AmazonS3Logo: LogoComponent;
declare const GoogleCloudStorageLogo: LogoComponent;
declare const DatadogLogo: LogoComponent;
declare const GrafanaLogo: LogoComponent;
declare const GitHubLogo: LogoComponent;
declare const SlackLogo: LogoComponent;
declare const JiraLogo: LogoComponent;
declare const NotionLogo: LogoComponent;
declare const AsanaLogo: LogoComponent;
declare const SalesforceLogo: LogoComponent;
declare const ZendeskLogo: LogoComponent;
declare const ZapierLogo: LogoComponent;
declare const SplunkLogo: LogoComponent;
declare const PagerDutyLogo: LogoComponent;
declare const NewRelicLogo: LogoComponent;
declare const ElasticLogo: LogoComponent;
declare const SumoLogicLogo: LogoComponent;
declare const DynatraceLogo: LogoComponent;
declare const MakeLogo: LogoComponent;
declare const N8nLogo: LogoComponent;
declare const AirtableLogo: LogoComponent;
declare const DiscordLogo: LogoComponent;
declare const AxiomLogo: LogoComponent;
declare const TinesLogo: LogoComponent;
declare const AzureEventGridLogo: LogoComponent;
declare const JiraServiceManagementLogo: LogoComponent;
declare const IncidentIoLogo: LogoComponent;
declare const MicrosoftTeamsLogo: LogoComponent;
declare const CrowdStrikeLogo: LogoComponent;
declare const GoogleSecOpsLogo: LogoComponent;
declare const BetterStackLogo: LogoComponent;
declare const HubSpotLogo: LogoComponent;
declare const IntercomLogo: LogoComponent;
declare const MailchimpLogo: LogoComponent;
declare const ClickUpLogo: LogoComponent;
declare const CalendlyLogo: LogoComponent;
declare const BoxLogo: LogoComponent;
declare const DropboxLogo: LogoComponent;
declare const ShortcutLogo: LogoComponent;
declare const CanvaLogo: LogoComponent;
declare const AdobeLogo: LogoComponent;
declare const BrexLogo: LogoComponent;
declare const AzureDevOpsLogo: LogoComponent;
declare const NetlifyLogo: LogoComponent;
declare const DigitalOceanLogo: LogoComponent;
declare const SentryLogo: LogoComponent;
declare const SonarQubeCloudLogo: LogoComponent;
declare const BuildkiteLogo: LogoComponent;
declare const SupabaseLogo: LogoComponent;
declare const NeonLogo: LogoComponent;
declare const StripeLogo: LogoComponent;

/** Every logo's name, in the set's order. */
declare const LOGO_NAMES: readonly ["anthropic", "openai", "gemini", "mistral", "meta", "xai", "deepseek", "moonshot", "groq", "amazon-bedrock", "azure-openai", "together", "fireworks", "aws", "dome", "tensorlake", "e2b", "vercel", "perplexity", "cohere", "openrouter", "cerebras", "nvidia", "deepinfra", "sambanova", "ai21", "databricks", "vllm", "ollama", "qwen", "microsoft", "amazon-s3", "google-cloud-storage", "datadog", "grafana", "github", "slack", "jira", "notion", "asana", "salesforce", "zendesk", "zapier", "splunk", "pagerduty", "new-relic", "elastic", "sumo-logic", "dynatrace", "make", "n8n", "airtable", "discord", "axiom", "tines", "azure-event-grid", "jira-service-management", "incident-io", "microsoft-teams", "crowdstrike", "google-secops", "better-stack", "hubspot", "intercom", "mailchimp", "clickup", "calendly", "box", "dropbox", "shortcut", "canva", "adobe", "brex", "azure-devops", "netlify", "digitalocean", "sentry", "sonarqube-cloud", "buildkite", "supabase", "neon", "stripe", "ahrefs", "ashby", "buffer", "canvas-lms", "context7", "coupa", "docusign", "domedocs", "epic-fhir", "gmail", "gong", "google-calendar", "google-drive", "google-workspace", "kandji", "linear", "loops", "netsuite", "okta", "posthog", "rss", "shipstation", "snowflake", "tinyfish", "twilio", "vanta", "workday", "zoom"];
type LogoName = (typeof LOGO_NAMES)[number];
/** A logo by its name. */
declare const LOGOS: Record<LogoName, LogoComponent>;
/** The brand each logo is, as it writes its own name. */
declare const LOGO_LABELS: Record<LogoName, string>;

export { AdobeLogo, AhrefsLogo, Ai21Logo, AirtableLogo, AmazonBedrockLogo, AmazonS3Logo, AnthropicLogo, AsanaLogo, AshbyLogo, AwsLogo, AxiomLogo, AzureDevOpsLogo, AzureEventGridLogo, AzureOpenAiLogo, BetterStackLogo, BoxLogo, BrexLogo, BufferLogo, BuildkiteLogo, CalendlyLogo, CanvaLogo, CanvasLmsLogo, CerebrasLogo, ClickUpLogo, CohereLogo, Context7Logo, CoupaLogo, CrowdStrikeLogo, DatabricksLogo, DatadogLogo, DeepInfraLogo, DeepSeekLogo, DigitalOceanLogo, DiscordLogo, DocuSignLogo, DomeDocsLogo, DomeLogo, DropboxLogo, DynatraceLogo, E2bLogo, ElasticLogo, EpicFhirLogo, FireworksLogo, GeminiLogo, GitHubLogo, GmailLogo, GongLogo, GoogleCalendarLogo, GoogleCloudStorageLogo, GoogleDriveLogo, GoogleSecOpsLogo, GoogleWorkspaceLogo, GrafanaLogo, GroqLogo, HubSpotLogo, INTEGRATION_LOGOS, INTEGRATION_LOGO_LABELS, INTEGRATION_LOGO_NAMES, IncidentIoLogo, type IntegrationLogoName, IntercomLogo, JiraLogo, JiraServiceManagementLogo, KandjiLogo, LOGOS, LOGO_LABELS, LOGO_NAMES, LinearLogo, type LogoComponent, type LogoName, type LogoProps, LoopsLogo, MailchimpLogo, MakeLogo, MetaLogo, MicrosoftLogo, MicrosoftTeamsLogo, MistralLogo, MoonshotLogo, N8nLogo, NeonLogo, NetSuiteLogo, NetlifyLogo, NewRelicLogo, NotionLogo, NvidiaLogo, OktaLogo, OllamaLogo, OpenAiLogo, OpenRouterLogo, PagerDutyLogo, PerplexityLogo, PostHogLogo, QwenLogo, RssLogo, SalesforceLogo, SambaNovaLogo, SentryLogo, ShipStationLogo, ShortcutLogo, SlackLogo, SnowflakeLogo, SonarQubeCloudLogo, SplunkLogo, StripeLogo, SumoLogicLogo, SupabaseLogo, TensorlakeLogo, TinesLogo, TinyfishLogo, TogetherLogo, TwilioLogo, VantaLogo, VercelLogo, VllmLogo, WorkdayLogo, XaiLogo, ZapierLogo, ZendeskLogo, ZoomLogo, createLogo };
