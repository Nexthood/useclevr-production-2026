import { buildUploadCreditLimitCopy, buildUploadCreditLimitMessage } from "@/lib/billing/upload-credit-messaging";
import {
  buildUsyBillingOverviewAnswer,
  buildUsyCancellationAnswer,
  buildUsyDowngradeAnswer,
  buildUsyPurchasedRulesAnswer,
  buildUsyRefundAnswer,
  buildUsySubscriptionStatusAnswer,
  buildUsyTopUpAnswer,
  buildUsyZeroCreditsAnswer,
  formatUsyCreditCount,
  resolveUsyBillingState,
  buildUsyHistoricalUnlockAnswer,
} from "@/lib/usy/billing-knowledge";
import {
  getPlanSummary,
  usyAgentPassportAnswers,
  usyPartnerProgramAnswers,
  supportedUsyLanguageLabel,
  usyClevrSyncFacts,
  usyCreditCostFacts,
  usyDatasetIsolationFacts,
  usyProductFacts,
  usyReportFacts,
  usyRetailProfitabilityFacts,
} from "@/lib/usy/knowledge-base";
import {
  buildContactDepartmentPrompt,
  buildContactDetailsPrompt,
  buildContactMessageProblemAnswer,
  buildContactMessagePrompt,
  buildContactSummary,
  detectContactCategory,
  isCancellation,
  isConfirmation,
  isContactRequest,
  mergeContactDraft,
  missingContactFields,
  validateContactMessage,
} from "@/lib/usy/contact";
import { detectUsyLanguage, normalizeUsyText } from "@/lib/usy/language";
import { getLocalizedActionButton, type UsyActionId } from "@/lib/usy/actions";
import type { SupportedUsyLanguage, UsyChatResponse, UsyContactDraft, UsyContext, UsyIntent, UsyRole, UsyActionButton } from "@/lib/usy/types";

type ProductIntentId =
  | "languages"
  | "capabilities"
  | "file-formats"
  | "uploads"
  | "upload-trouble"
  | "datasets"
  | "dashboard"
  | "credits"
  | "top-ups"
  | "refunds"
  | "subscription-status"
  | "downgrade"
  | "historical-unlock"
  | "cancellation"
  | "plans"
  | "billing"
  | "reports"
  | "retail"
  | "accountancy"
  | "agent-passport"
  | "governance"
  | "integrations"
  | "account"
  | "support"
  | "clevrsync"
  | "ai_activity";

type ProductIntentRule = {
  id: ProductIntentId;
  keywords: string[];
  roles?: UsyRole[];
  minScore?: number;
  answer: (context: UsyContext) => string;
  followUps: string[];
  actions?: UsyActionId[];
};

const workWithUsQuestionPattern =
  /\b(work with us|independent sales partner|referral partner|vertriebspartner|empfehlungspartner|verkooppartner|partenaire commercial independant|socio de ventas independiente|ajanlopartner|partener de recomandare|forsaljningspartner)\b/;
const resellerQuestionPattern =
  /\b(resell|resellers?|resellerpartner|resellerprogramm|wiederverkauf|wiederverkaufer|revendeurs?|revendeur agree|revendedores?|viszontelado(?:i|kent)?|revanzator(?:i)?|aterforsaljar(?:partner|program(?:met)?)|aterforsaljare)\b/;

const partnerProgramQuestionPattern =
  /\b(partner programs?|partner programmes?|partner ?programme?|partnerprogramma(?:s)?|programmes? de partenariat|programas? de socios|program(?:ul)? de parteneriat|partnerprogram(?:met|men)?)\b/;
const fallbackFollowUps = ["Upload my first dataset", "Explain my dashboard", "How do AI credits work?", "Contact support"];
const pricingFollowUps = ["Compare Free vs Pro", "Upgrade to Pro", "Business plan", "Billing & invoices"];
const platformRoles: UsyRole[] = ["admin", "superadmin"];
const intentStopWords = new Set([
  "what",
  "does",
  "useclevr",
  "with",
  "your",
  "you",
  "can",
  "how",
  "who",
  "for",
  "the",
  "and",
  "ist",
  "was",
  "wie",
  "wer",
  "wen",
  "fur",
  "und",
  "kann",
  "ich",
  "wat",
  "hoe",
  "voor",
  "wie",
  "quel",
  "quelle",
  "quels",
  "quelles",
  "comment",
  "pour",
  "peux",
  "puis",
  "que",
  "como",
  "para",
  "puedo",
  "mit",
  "tud",
  "hogyan",
  "kinek",
  "ce",
  "cum",
  "pot",
  "pentru",
  "cine",
  "vad",
  "hur",
  "vilka",
  "vilken",
  "vilket",
  "vem",
  "jag",
  "du",
  "och",
  "min",
  "mitt",
  "mina",
  "finns",
]);

const usyIntentByProductIntent: Record<ProductIntentId, UsyIntent> = {
  languages: "product_information",
  capabilities: "product_information",
  "file-formats": "getting_started",
  uploads: "getting_started",
  "upload-trouble": "technical_support",
  datasets: "getting_started",
  dashboard: "getting_started",
  credits: "account_help",
  "top-ups": "account_help",
  refunds: "billing",
  "subscription-status": "billing",
  downgrade: "billing",
  "historical-unlock": "billing",
  cancellation: "billing",
  plans: "billing",
  billing: "billing",
  reports: "product_information",
  retail: "product_information",
  accountancy: "product_information",
  "agent-passport": "product_information",
  governance: "security_request",
  integrations: "product_information",
  account: "account_help",
  support: "technical_support",
  clevrsync: "getting_started",
  ai_activity: "account_help",
};

const businessTerms = [
  {
    id: "kpi",
    keywords: ["what is a kpi", "kpi meaning", "key performance indicator", "was ist kpi", "qu est ce qu un kpi", "que signifie kpi", "vad ar ett nyckeltal", "nyckeltal betyder", "nyckeltal"],
    answer: "A KPI is a key performance indicator: one important number that shows whether a business activity is healthy, improving, or needs attention.",
  },
  {
    id: "gross-margin",
    keywords: ["gross margin", "bruttomarge", "marge brute", "margen", "bruttomarginal"],
    answer: "Gross margin shows the share of revenue left after direct costs. It helps compare how efficiently products or services generate profit before overhead.",
  },
  {
    id: "cash-flow",
    keywords: ["cash flow", "cashflow", "liquidity", "liquiditeit", "tresorerie", "trésorerie", "liquidite", "liquidité", "kassaflode", "likviditet"],
    answer: "Cash flow is the movement of money in and out of a business. Positive cash flow means more money comes in than goes out during the period.",
  },
  {
    id: "forecast",
    keywords: ["what is a forecast", "forecast meaning", "projection", "prevision", "prévision", "vad ar en prognos", "prognos betyder"],
    answer: "A forecast is an estimate of future results based on available data. In UseClevr, forecast questions belong in the AI Assistant when they use uploaded data.",
  },
];

const productIntents: ProductIntentRule[] = [
  {
    id: "agent-passport",
    keywords: [
      "agent trust passport", "agent passport", "trust passport", "passport", "passports", "ai governance transparency",
      "ai agent ownership", "ai agent identity", "analyst identity", "agent accountability", "agent risk classification", "agent lifecycle",
      "agentenpass", "agentenpasses", "ki agenten eigentum", "verantwortung fur ki agenten",
      "paspoort", "paspoorten", "eigenaarschap van ai agenten", "passeport", "passeports", "responsabilite des agents ia",
      "pasaporte", "pasaportes", "propiedad de agentes de ia", "utlevel", "utlevelet", "utlevelem", "passportrol", "passportot", "passporthoz", "passportra", "passportban", "ai ugynok tulajdonosa",
      "pasaport", "pasaportul", "pasaportului", "responsabilitatea agentilor ai", "agentpass", "agentpasset", "agarskap for ai agenter",
    ],
    minScore: 3,
    answer: () => usyAgentPassportAnswers.english,
    followUps: [],
    actions: ["OPEN_AGENT_PASSPORT"],
  },
  {
    id: "languages",
    keywords: ["languages", "which languages", "speak german", "spreek je nederlands", "parles français", "parles tu francais", "parles-tu francais", "parlez-vous francais", "parlez francais", "hablas español", "beszélsz magyarul", "vorbești română", "vilka sprak", "vilka sprak talar du", "vilka sprak pratar du", "talar du svenska", "pratar du svenska", "sprak talar du", "talar svenska"],
    answer: () => `Yes. I can help in ${supportedUsyLanguageLabel}.`,
    followUps: ["What can you do?", "Explain AI credits", "Open AI Assistant", "Which plan do I need?"],
    actions: ["OPEN_AI_ASSISTANT"],
  },
  {
    id: "capabilities",
    keywords: [
      "what can you do",
      "what does useclevr do",
      "what is useclevr",
      "who is it for",
      "who is useclevr for",
      "how can you help",
      "small business",
      "capabilities",
      "was ist useclevr",
      "fur wen",
      "für wen",
      "wer ist useclevr",
      "kleines unternehmen",
      "mit tudsz",
      "mi az useclevr",
      "kinek",
      "wat kun je",
      "wat is useclevr",
      "voor wie",
      "que peux tu faire",
      "que peut faire useclevr",
      "qu est ce que useclevr",
      "pour qui",
      "que puedes hacer",
      "que es useclevr",
      "para quien",
      "ce poți face",
      "ce este useclevr",
      "pentru cine",
      "vad kan useclevr",
      "vad kan useclevr göra",
      "vad kan du göra",
      "vad är useclevr",
      "vad gör useclevr",
      "för vem",
      "vem är useclevr för",
      "fungerar useclevr",
    ],
    minScore: 4,
    answer: () =>
      `UseClevr is for business owners, retail teams, operators, accountants, and growing teams that need clear decisions from business data uploads. Supported standard upload formats are ${usyProductFacts.uploadFormats.join(", ")}. Upload a file, review the dashboard, use the AI Assistant for dataset-specific questions, and create reports for the next business decision.`,
    followUps: ["Upload my first dataset", "Explain my dashboard", "Which plan do I need?", "Contact support"],
  },
  {
    id: "file-formats",
    keywords: [
      "file formats",
      "supported files",
      "csv",
      "excel",
      ".xlsx",
      ".xls",
      "dateiformate",
      "bestanden",
      "formatos",
      "fajlformatum",
      "fișiere",
      "welke bestanden",
      "formats de fichier",
      "quels fichiers",
      "formatos de archivo",
      "qué archivos",
      "fájl formátumok",
      "milyen fájlokat",
      "formate de fișiere",
      "ce fișiere",
    ],
    answer: () =>
      `UseClevr supports ${usyProductFacts.uploadFormats.join(", ")} for direct uploads on all plans. Excel and CSV files are uploaded directly through UseClevr, not through ClevrSync; ClevrSync is for connecting external data sources such as Google Sheets and requires Pro or Business. Accountancy workflows include specialized upload types in the Accountancy area.`,
    followUps: ["Upload file", "Open upload", "ClevrSync", "Accountancy uploads"],
    actions: ["OPEN_UPLOAD", "OPEN_CLEVRSYNC"],
  },
  {
    id: "uploads",
    keywords: [
      "upload",
      "first dataset",
      "import",
      "dataset type",
      "upload mode",
      "start analysis",
      "sales analysis",
      "revenue analysis",
      "can i upload",
      "upload excel",
      "hochladen",
      "verkaufsanalyse",
      "umsatzanalyse",
      "analyse starten",
      "uploaden",
      "verkoopanalyse",
      "omzetanalyse",
      "televerser",
      "téléverser",
      "importer",
      "analyse des ventes",
      "analyse du revenu",
      "subir",
      "analisis de ventas",
      "análisis de ventas",
      "feltöltés",
      "ertekesitesi elemzes",
      "értékesítési elemzés",
      "ertekesitesi elemzest",
      "értékesítési elemzést",
      "încărcare",
      "analiza vanzarilor",
      "analiza vânzărilor",
      "datos subir",
      "archivo subir",
      "fájl feltöltés",
      "adat feltöltés",
      "fișier încărcare",
      "date încărcare",
      "filformat",
      "vilka filer",
      "vilka filformat",
      "första dataset",
      "ladda upp",
      "laddar upp",
      "uppladdning",
      "försäljningsanalys",
      "omsättningsanalys",
      "starta en analys",
    ],
    answer: () =>
      `You can upload files directly in Upload. UseClevr accepts ${usyProductFacts.uploadFormats.join(", ")} with sales, revenue, margin, inventory, or accounting data. After processing, use the Dashboard or AI Assistant for analysis.`,
    followUps: ["Open upload", "File formats", "Why is my upload blocked?", "Analyze my dataset"],
    actions: ["OPEN_UPLOAD", "OPEN_DATASETS"],
  },
  {
    id: "upload-trouble",
    keywords: ["upload failed", "upload blocked", "upload limit", "can't upload", "cannot upload", "row limit", "file too large", "why is my upload blocked", "varför blockeras min uppladdning", "varför är min uppladdning blockerad", "uppladdningen blockeras", "varför fungerar inte uppladdning"],
    answer: (context) => {
      if (context.usage?.limitReached) return buildUploadLimitAnswer(context);
      return `Check that the file uses a supported format (${usyProductFacts.uploadFormats.join(", ")}), has clear headers, is not a temporary spreadsheet lock file, and stays within your plan's file, row, dataset, and credit limits. The upload screen shows the exact failure stage when a file cannot be processed.`;
    },
    followUps: ["File formats", "How do AI credits work?", "Which plan do I need?", "Contact support"],
  },
  {
    id: "datasets",
    keywords: ["datasets", "dataset library", "delete dataset", "open dataset", "datensatz", "gegevensset", "conjunto de datos", "adatkeszlet", "set de date", "datasetbibliotek", "ta bort dataset", "hur tar jag bort ett dataset", "min dataset"],
    answer: () => {
      const plans = getPlanSummary();
      const limits = `Dataset limits by plan: Free ${formatUsyCreditCount(plans.free.maxDatasets, "english")}, Pro ${formatUsyCreditCount(plans.pro.maxDatasets, "english")}, Business ${formatUsyCreditCount(plans.business.maxDatasets, "english")}.`;
      return `Datasets are the uploaded files UseClevr uses for dashboards, reports, and AI Assistant context. Open Datasets to review uploaded files, open the dashboard for a dataset, or delete files you no longer need. ${usyDatasetIsolationFacts.selectedDatasetOnly} ${usyDatasetIsolationFacts.noCrossDatasetAggregation} ${limits}`;
    },
    followUps: ["Open Dashboard", "Generate a report", "Upload another file", "Ask AI Assistant"],
    actions: ["OPEN_DATASETS", "OPEN_DASHBOARD"],
  },
  {
    id: "dashboard",
    keywords: ["dashboard", "home", "business health", "kpi", "score", "instrumentpanel"],
    answer: () =>
      `The dashboard summarizes uploaded-data KPIs, business health, risks, opportunities, recommendations, recent activity, and report actions. Metrics reflect the selected dataset only; UseClevr does not automatically aggregate all datasets when a specific dataset is selected. Use the AI Assistant when you want analysis of a specific uploaded dataset.`,
    followUps: ["Explain KPIs", "Ask AI Assistant", "Generate a report", "Upload data"],
    actions: ["OPEN_DASHBOARD", "OPEN_AI_ASSISTANT"],
  },
  {
    id: "top-ups",
    keywords: [
      "top-up",
      "top-ups",
      "topup",
      "top up",
      "add credits",
      "buy credits",
      "purchase credits",
      "credit top-up",
      "kredite aufladen",
      "kredite kaufen",
      "credits kaufen",
      "recarga de créditos",
      "comprar créditos",
      "reîncărcare credite",
      "cumpăra credite",
      "kreditfeltöltés",
      "kredite vásárlása",
      "credits kopen",
      "recharge de crédits",
      "acheter des crédits",
      "ajouter des crédits",
      "crédits supplémentaires",
      "toppa upp krediter",
      "köpa krediter",
      "köpa fler krediter",
      "kreditpåfyllning",
      "fylla på krediter",
      "lägga till krediter",
    ],
    answer: (context) => buildUsyTopUpAnswer(context.usage, "english"),
    followUps: ["How do AI credits work?", "Do purchased credits expire?", "Upgrade to Pro", "View billing"],
    actions: ["OPEN_BILLING", "OPEN_SUBSCRIPTION"],
  },
  {
    id: "refunds",
    keywords: [
      "refund",
      "refunds",
      "refund request",
      "money back",
      "get my money back",
      "rückerstattung",
      "geld zurück",
      "reembolso",
      "devolución",
      "rambursare",
      "returnarea banilor",
      "visszatérítés",
      "pénz vissza",
      "återbetalning",
      "återbetala",
      "pengarna tillbaka",
      "ansöka om återbetalning",
    ],
    answer: (context) => buildUsyRefundAnswer(context.usage, "english"),
    followUps: ["Contact billing support", "Do purchased credits expire?", "Cancel my subscription", "View billing"],
    actions: ["OPEN_SUPPORT", "OPEN_BILLING"],
  },
  {
    id: "subscription-status",
    keywords: [
      "subscription status",
      "invoice status",
      "payment status",
      "refund status",
      "subscription still active",
      "invoice refunded",
      "invoice was refunded",
      "refunded invoice",
      "payment refunded",
      "abostatus",
      "abonnement status",
      "rechnungsstatus",
      "zahlungsstatus",
      "abonnement nog actief",
      "factuur terugbetaald",
      "statut abonnement",
      "statut de l abonnement",
      "statut facture",
      "statut paiement",
      "facture remboursée",
      "facture remboursee",
      "estado de suscripción",
      "estado de factura",
      "estado de pago",
      "factura reembolsada",
      "előfizetés állapota",
      "számla állapota",
      "fizetés állapota",
      "visszatérített számla",
      "status abonament",
      "status factură",
      "status plată",
      "factură rambursată",
      "abonnementsstatus",
      "fakturastatus",
      "betalningsstatus",
      "återbetald faktura",
      "återbetald prenumerationsfaktura",
    ],
    answer: (context) => buildUsySubscriptionStatusAnswer(context.usage, "english"),
    followUps: ["View billing", "Refund request", "Contact billing support", "What happens to purchased credits?"],
    actions: ["OPEN_BILLING", "OPEN_SUBSCRIPTION", "OPEN_SUPPORT"],
  },
  {
    id: "downgrade",
    keywords: [
      "downgrade",
      "downgraded",
      "become free",
      "switch to free",
      "after cancellation",
      "nach kündigung",
      "free geworden",
      "zurück zu free",
      "pasar a free",
      "vuelvo a free",
      "trec pe free",
      "devin free",
      "free lesz",
      "vissza free-re",
      "passer a free",
      "passer à free",
      "devenir free",
      "apres annulation",
      "après annulation",
      "nedgradering",
      "mitt konto blir free",
      "byta till free",
      "efter uppsägningen",
    ],
    answer: (context) => buildUsyDowngradeAnswer(context.usage, "english"),
    followUps: ["Do purchased credits expire?", "Can I buy credits on Free?", "Upgrade to Pro", "View billing"],
    actions: ["OPEN_SUBSCRIPTION", "OPEN_BILLING"],
  },
  {
    id: "historical-unlock",
    keywords: [
      "unlock historical data",
      "historical data unlock",
      "historical unlock",
      "one-time unlock",
      "unlock my data",
      "unlock price",
      "unlock my old data",
      "access my old data",
      "recover my data",
      "historische daten freischalten",
      "daten freischalten",
      "einzahlung historisch",
      "historische gegevens ontgrendelen",
      "eenmalige betaling historische",
      "desbloquear datos historicos",
      "pago unico historico",
      "a historikus adatok",
      "történeti adatok feloldása",
      "deblocheaza datele istorice",
      "plata unica date istorice",
      "debloquer donnees historiques",
      "donnees historiques",
      "débloquer données historiques",
      "deblocage historique",
      "déblocage historique",
      "paiement unique historique",
      "acces anciennes donnees",
      "accès anciennes données",
      "historisk data",
      "historiska data",
      "låsa upp mina data",
      "återfå mina data",
      "hämta tillbaka mina data",
      "engångsbetalning",
      "min gamla data",
    ],
    answer: (context) => buildUsyHistoricalUnlockAnswer("english", context.currency),
    followUps: ["What happens to my data after cancellation?", "Reactivate subscription", "View billing", "Compare plans"],
    actions: ["OPEN_SUBSCRIPTION", "OPEN_BILLING"],
  },
  {
    id: "cancellation",
    keywords: [
      "cancel subscription",
      "cancel my subscription",
      "cancel my plan",
      "cancel pro",
      "cancel business",
      "subscription kündigen",
      "abo kündigen",
      "kündigung",
      "cancelar suscripción",
      "cancelar mi plan",
      "anulare abonament",
      "anulez abonamentul",
      "opzeggen abonnement",
      "abonnement opzeggen",
      "lemondás",
      "előfizetés lemondása",
      "annuler abonnement",
      "annuler mon abonnement",
      "resilier abonnement",
      "résilier abonnement",
      "avsluta prenumeration",
      "avslutar jag min prenumeration",
      "hur avslutar jag",
      "säga upp prenumeration",
      "säger jag upp min prenumeration",
      "säga upp mitt abonnemang",
      "avslutar pro",
      "avsluta business",
      "vad händer med mina data efter uppsägningen",
      "vad händer med mina data",
      "efter avslutad prenumeration",
    ],
    answer: (context) => buildUsyCancellationAnswer(context.usage, "english"),
    followUps: ["What happens to purchased credits?", "Refund request", "View billing", "Contact billing support"],
    actions: ["OPEN_SUBSCRIPTION", "OPEN_BILLING"],
  },
  {
    id: "credits",
    keywords: ["credit", "credits", "ai credits", "upload credits", "kredit", "credite", "credits ai", "crédits ai", "krediter", "ai-krediter", "ai krediter", "uploadkrediter", "kreditsaldo"],
    answer: (context) => buildCreditsAnswer(context),
    followUps: ["Upload limit", "Upgrade to Pro", "View billing", "Compare plans"],
    actions: ["OPEN_AI_CREDITS", "OPEN_SUBSCRIPTION"],
  },
  {
    id: "plans",
    keywords: [
      "plans",
      "pricing",
      "how many credits does business include",
      "how many credits does pro include",
      "how many credits does free include",
      "how many datasets can i have",
      "how many datasets does business include",
      "business include",
      "pro include",
      "business credits",
      "business datasets",
      "was enthält der business plan",
      "was enthält business",
      "business plan enthalten",
      "what does the business plan include",
      "what is included in business",
      "pricing",
      "price",
      "subscription",
      "which plan",
      "free vs pro",
      "business vs pro",
      "upgrade",
      "billing",
      "cost",
      "costs",
      "useclevr pro",
      "pro per month",
      "pro monthly",
      "kostet",
      "preis",
      "pro monat",
      "was kostet",
      "tarife",
      "abonamente",
      "preturi",
      "plan",
      "abonnement",
      "tarifs",
      "prix",
      "combien coute",
      "combien",
      "preis",
      "mięsiąc",
      "planes",
      "precios",
      "suscripción",
      "cuánto cuesta",
      "csomag",
      "mennyi az ár",
      " előfizetés",
      "mennyibe kerül",
      "abonnemang",
      "vilka abonnemang finns",
      "vilka abonnemang",
      "prisplaner",
      "vad kostar business",
      "vad innehåller business",
      "vad innehåller pro",
      "business innehåller",
      "hur många krediter innehåller",
      "kostnad",
      "priset",
    ],
    answer: (context) => {
      const plans = getPlanSummary(context.currency);
      return `Free includes ${formatUsyCreditCount(plans.free.monthlyCredits, "english")} AI credits and up to ${formatUsyCreditCount(plans.free.maxDatasets, "english")} datasets, with no ClevrSync and no new credit top-ups. Pro is ${plans.pro.priceText} with ${formatUsyCreditCount(plans.pro.monthlyCredits, "english")} AI credits and up to ${formatUsyCreditCount(plans.pro.maxDatasets, "english")} datasets, with ClevrSync enabled and top-ups enabled. Business is ${plans.business.priceText} with ${formatUsyCreditCount(plans.business.monthlyCredits, "english")} AI credits, up to ${formatUsyCreditCount(plans.business.maxDatasets, "english")} datasets, larger uploads, ClevrSync enabled, top-ups enabled, Accounting AI, document processing, and dedicated support.`;
    },
    followUps: pricingFollowUps,
    actions: ["OPEN_SUBSCRIPTION", "OPEN_BILLING"],
  },
  {
    id: "billing",
    keywords: [
      "billing",
      "invoice",
      "invoices",
      "payment",
      "stripe",
      "receipt",
      "receipts",
      "factuur",
      "factura",
      "rechnung",
      "számla",
      "abonament",
      "subscription",
      "change plan",
      "upgrade",
      "rechnungen",
      "zahlung",
      "abrechnung",
      "zahlungsdetails",
      "wo finde ich",
      "abrechnung",
      "facturación",
      "pago",
      "facturas",
      "dónde está la",
      "dónde encuentro",
      "számlázás",
      "fizetés",
      "számla",
      "hol találom",
      "facturare",
      "plată",
      "facturi",
      "unde găsesc",
      "facturatie",
      "betaling",
      "facturen",
      "waar vind ik",
      "facturation",
      "paiement",
      "factures",
      "ou trouver",
      "où trouver",
      "fakturering",
      "faktura",
      "fakturan",
      "fakturor",
      "betalning",
      "betalningar",
      "kvitto",
      "kvitton",
      "var hittar jag mina",
    ],
    answer: () =>
      "You can manage billing, invoices, and payment details in Account → Subscription.",
    followUps: ["Open billing", "View invoices", "Upgrade plan", "Contact support"],
    actions: ["OPEN_BILLING", "OPEN_SUBSCRIPTION"],
  },
  {
    id: "reports",
    keywords: ["report", "reports", "download", "pdf", "excel export", "export", "bericht", "rapport", "rapports", "telecharger", "télécharger", "informe", "riport", "rapporter", "ladda ner", "nedladdning", "exportera"],
    answer: () =>
      `Reports turn completed analysis into a shareable management report for the selected dataset only: ${usyDatasetIsolationFacts.selectedDatasetOnly.toLowerCase()} ${usyDatasetIsolationFacts.noCrossDatasetAggregation} Sections can include ${usyReportFacts.sections.join(", ")}. ${usyReportFacts.supportedMetricsOnly} ${usyReportFacts.missingDataDisclosure} Generating or regenerating a report costs ${usyCreditCostFacts.reportGeneration} credits; downloading an already-generated report costs ${usyCreditCostFacts.existingReportDownload} credits.`,
    followUps: ["Generate a report", "Download reports", "Open dashboard", "Ask AI Assistant"],
    actions: ["OPEN_REPORTS", "OPEN_DASHBOARD"],
  },
  {
    id: "retail",
    keywords: ["retail", "retailer", "small retailer", "shop owner", "inventory", "stock", "sku", "pos", "square", "handler", "händler", "einzelhandel", "voorraad", "winkelier", "inventario", "minorista", "commerce", "détaillant", "detaillant", "inventaire", "készlet", "kereskedo", "kereskedő", "stoc", "retail mic", "butik", "butiksägare", "lagersaldo", "lagerrisk", "död lager"],
    answer: () =>
      `Retail teams use UseClevr to turn sales and inventory exports into margin, revenue, stock-risk, dead-stock, and product-performance guidance. Upload supported exports (${usyProductFacts.uploadFormats.join(", ")}) first, then review the Retail dashboard or ask the AI Assistant about the selected dataset. In retail profitability, ${usyRetailProfitabilityFacts.revenue.toLowerCase()} ${usyRetailProfitabilityFacts.cost} ${usyRetailProfitabilityFacts.profit} ${usyRetailProfitabilityFacts.grossMargin} ${usyRetailProfitabilityFacts.noExampleValues}`,
    followUps: ["Retail uploads", "Retail integrations", "Low stock", "Ask AI Assistant"],
    actions: ["OPEN_RETAIL", "OPEN_UPLOAD"],
  },
  {
    id: "accountancy",
    keywords: ["accountancy", "accounting", "bookkeeping", "invoice processing", "receipt processing", "vat", "tax", "prebookkeeping", "comptabilité", "comptabilite", "tenue de livres", "tva", "impôt", "impot", "bokföring", "redovisning", "moms", "kvitton"],
    answer: () =>
      "Accountancy supports bookkeeping-oriented uploads, invoice and receipt processing, VAT or sales-tax review, transaction categorization, review queues, and export-ready bookkeeping packages in the Accountancy area.",
    followUps: ["Accountancy uploads", "Review transactions", "Export bookkeeping", "Business Profile"],
    actions: ["OPEN_ACCOUNTANCY", "OPEN_UPLOAD"],
  },
  {
    id: "governance",
    keywords: ["ai governance", "ai traces", "ai benchmarking", "ai cost optimizer", "human control", "audit"],
    answer: (context) =>
      platformRoles.includes(context.role)
        ? "AI Governance, AI Traces, AI Benchmarking, and AI Cost Optimizer help admins review provider health, model metadata, trace history, feedback, cost signals, retention, and human oversight. Use the matching admin or governance page to inspect current state."
        : "AI Governance tools explain AI transparency, provider health, human oversight, and audit readiness where your role has access. Admin-only trace, benchmarking, and cost views stay restricted.",
    followUps: ["Open AI Governance", "AI traces", "AI benchmarking", "Provider status"],
    actions: ["OPEN_AI_GOVERNANCE"],
  },
  {
    id: "integrations",
    keywords: [
      "integrations",
      "connect",
      "square",
      "snowflake",
      "warehouse",
      "local ai",
      "byok",
      "ai provider",
      "ai providers",
      "ai-anbieter",
      "ki-anbieter",
      "proveedores ai",
      "proveedor ai",
      "ai szolgáltató",
      "ai provider",
      "provideri ai",
      "ai-providers",
      "local ai",
    ],
    answer: () =>
      "You can manage AI providers in Account → AI Providers. Here you can configure which AI models to use, set up your own API keys (BYOK), and adjust provider settings.",
    followUps: ["Open AI providers", "Configure AI", "Local AI", "Contact support"],
    actions: ["OPEN_AI_PROVIDERS", "OPEN_DATA_CONNECTIONS"],
  },
  {
    id: "account",
    keywords: [
      "account",
      "settings",
      "profile",
      "email address",
      "login",
      "sign in",
      "organization",
      "workspace",
      "benutzerkonto",
      "einstellungen",
      "profil",
      "anmelden",
      "organisation",
      "wo ändere ich",
      "profil ändern",
      "einstellungen",
      "iniciar sesión",
      "perfil",
      "configuración",
      "organización",
      "dónde cambio mi",
      "cambiar perfil",
      "fiók",
      "beállítások",
      "profil",
      "bejelentkezés",
      "szervezet",
      "hol változtatom",
      "cont",
      "setări",
      "profil",
      "autentificare",
      "organizație",
      "unde îmi schimb",
      "account",
      "instellingen",
      "profiel",
      "aanmelden",
      "organisatie",
      "waar kan ik",
      "compte",
      "parametres",
      "paramètres",
      "profil",
      "connexion",
      "organisation",
      "ou puis je",
      "où puis-je",
      "konto",
      "mitt konto",
      "min profil",
      "inställningar",
      "inloggning",
      "hur ändrar jag",
      "var ändrar jag",
    ],
    answer: () =>
      "You can manage your profile and account settings in Account → Profile.",
    followUps: ["Open profile", "Open preferences", "Billing help", "Contact support"],
    actions: ["OPEN_PROFILE", "OPEN_PREFERENCES"],
  },
  {
    id: "support",
    keywords: ["support", "ticket", "help", "troubleshoot", "human", "technical support", "assistance", "aide", "humain", "support technique", "hjälp", "felsökning", "människa"],
    answer: () =>
      "I can guide you here, point you to the right UseClevr area, or prepare a confirmed contact request for Sales, Technical Support / IT, Billing, Management, or Executive Management.",
    followUps: ["Contact support", "Troubleshoot upload", "Billing help", "Talk to Sales"],
    actions: ["OPEN_SUPPORT", "CONTACT_SUPPORT"],
  },
  {
    id: "clevrsync",
    keywords: [
      "clevrsync",
      "clevrsync included",
      "clevrsync plan",
      "clevrsync available",
      "clevrsync access",
      "clevrsync connector",
      "clevrsync flow",
      "does clevrsync work",
      "connect data",
      "connect my data",
      "connect my spreadsheet",
      "connect google sheets",
      "connect excel",
      "connect dropbox",
      "excel connector",
      "data connection",
      "data connections",
      "sync data",
      "sync my data",
      "is my data connected",
      "where are my connections",
      "connector",
      "connectors",
      "what connectors",
      "which connectors",
      "connectors do you support",
      "supported connectors",
      "verbinden",
      "datenverbindung",
      "google sheets",
      "excel verbinden",
      "verbind",
      "conectar datos",
      "conectar hoja de cálculo",
      "conectar google sheets",
      "conexiones de datos",
      "sincronizar",
      "conector",
      "adatkapcsolat",
      "google sheet",
      "excel összekötése",
      "összekötés",
      "conectează date",
      "conectează google sheets",
      "conexiuni de date",
      "sincronizare",
      "conector",
      "connecter donnees",
      "connecter des donnees",
      "connecter google sheets",
      "connexions de donnees",
      "connexions de données",
      "synchroniser",
      "connecteur",
      "connecteurs",
      "ansluta data",
      "ansluta mina data",
      "ansluta google sheets",
      "ansluta mitt kalkylblad",
      "ansluta mitt kalkylark",
      "koppla google sheets",
      "datakoppling",
      "datakopplingar",
      "mina anslutningar",
      "var finns mina anslutningar",
      "synkronisera data",
      "kalkylblad",
    ],
    answer: (context) => buildClevrSyncAnswer(context),
    followUps: ["Open ClevrSync", "Connect Google Sheets", "View connections", "Upload file"],
    actions: ["OPEN_CLEVRSYNC", "OPEN_DATA_CONNECTIONS", "OPEN_UPLOAD"],
  },
  {
    id: "ai_activity",
    keywords: [
      "ai activity",
      "ai trace",
      "ai traces",
      "ai history",
      "usage history",
      "analysis history",
      "ki-aktivität",
      "ki-aktivitäten",
      "actividad ai",
      "historial ai",
      "ai tevékenység",
      "ai előzmények",
      "activitate ai",
      "istoric ai",
      "ai activiteit",
      "ai geschiedenis",
      "activité ai",
      "activite ai",
      "historique ai",
      "ai aktivitet",
      "ai historik",
      "användningshistorik",
      "analys historik",
    ],
    answer: () =>
      "You can view AI activity, trace history, and usage records in Account → AI Activity.",
    followUps: ["Open AI activity", "View traces", "Provider status", "Contact support"],
    actions: ["OPEN_AI_ACTIVITY"],
  },
];

export function buildUsyReply(input: {
  question: string;
  context: UsyContext;
  contactDraft?: UsyContactDraft | null;
}): UsyChatResponse {
  const reply = routeUsyReply(input);
  // Knowledge and security answers pause collection without discarding the
  // draft. Only an explicit cancellation or a successful handoff clears it.
  if (input.contactDraft && reply.contactDraft === undefined) {
    return { ...reply, contactDraft: input.contactDraft };
  }
  return reply;
}

function routeUsyReply(input: Parameters<typeof buildUsyReply>[0]): UsyChatResponse {
  const question = input.question.trim();
  const context = input.context;
  const language = detectUsyLanguage(question);
  const normalized = normalizeUsyText(question);

  if (input.contactDraft?.awaitingConfirmation) {
    const contactLanguage = input.contactDraft.language ?? language;
    if (isCancellation(question)) {
      return {
        answer: localizedCommon("contactCancelled", contactLanguage),
        source: "knowledge",
        followUps: localizeFollowUps(fallbackFollowUps, contactLanguage),
        language: contactLanguage,
        contactDraft: null,
        action: "clear_contact",
        intent: "contact_request",
      };
    }

    if (isConfirmation(question)) {
      return {
        answer: localizedCommon("contactSubmitting", contactLanguage),
        source: "knowledge",
        followUps: [],
        language: contactLanguage,
        contactDraft: input.contactDraft,
        action: "submit_contact",
        intent: "contact_request",
      };
    }
  }

  if (asksForRestrictedInformation(normalized)) {
    return knowledgeAnswer(localizedCommon("restricted", language), ["What can Usy help with?", "Contact support", "Open settings"], "security_request", language, ["OPEN_SUPPORT"]);
  }

  if (!platformRoles.includes(context.role) && asksForAdminOnlyArea(normalized)) {
    return knowledgeAnswer(localizedCommon("adminOnly", language), fallbackFollowUps, "security_request", language, ["OPEN_SUPPORT"]);
  }

  // When a contact request is already in progress, personal-account phrases
  // describe the request itself (for example "my invoice is wrong"), so the
  // draft and its department are preserved instead of forcing a sign-in.
  if (!isUsyContextAuthenticated(context) && !input.contactDraft && asksForPersonalAccountData(normalized)) {
    return knowledgeAnswer(localizedCommon("signInRequired", language), ["Sign in", "What can you do?", "Contact support"], "account_help", language, ["OPEN_SUPPORT"]);
  }

  if (asksForProMonthlyPrice(normalized)) {
    return knowledgeAnswer(buildProMonthlyPriceAnswer(language, context.currency), pricingFollowUps, "billing", language, ["OPEN_SUBSCRIPTION", "OPEN_BILLING"]);
  }

  const existingContactDraft = input.contactDraft;
  const hasCompleteContactDraft = existingContactDraft && missingContactFields(existingContactDraft).length === 0;
  const isExplicitContactRequest = isContactRequest(question);

  const partnerQuestion = normalized.replace(/-/g, " ").replace(/\s+/g, " ");
  const workWithUs = workWithUsQuestionPattern.test(partnerQuestion);
  const reseller = resellerQuestionPattern.test(partnerQuestion);
  const overview = !workWithUs && !reseller && partnerProgramQuestionPattern.test(partnerQuestion);
  if ((workWithUs || reseller || overview) && !isContactRequest(question, { allowDepartmentHint: false })) {
    const copy = usyPartnerProgramAnswers[language];
    const answers: string[] = [];
    const actions: UsyActionId[] = [];
    if (workWithUs || overview) {
      answers.push(copy.workWithUs);
      actions.push("OPEN_WORK_WITH_US_APPLICATION");
    }
    if (reseller || overview) {
      answers.push(copy.reseller);
      actions.push("OPEN_RESELLER_APPLICATION");
    }
    return knowledgeAnswer(answers.join("\n\n"), [], "product_information", language, actions);
  }

  if (
    existingContactDraft && !isExplicitContactRequest &&
    (isProductTopicQuestion(normalized, context.role) || (hasCompleteContactDraft && !existingContactDraft.awaitingConfirmation))
  ) {
    // Re-enter the ordinary router without collection state so every topic,
    // language, authorization guard, and navigation action has one owner.
    const reply = buildUsyReply({ question, context });
    if (reply.intent !== "unknown" && reply.intent !== "contact_request") {
      return reply;
    }
  }

  if (existingContactDraft || (isExplicitContactRequest && !isDataConnectionQuestion(normalized))) {
    const contactLanguage = existingContactDraft?.language ?? language;

    // A short cancel command stops the contact flow at any step before confirmation.
    if (
      existingContactDraft &&
      !existingContactDraft.awaitingConfirmation &&
      question.length <= 20 &&
      isCancellation(question)
    ) {
      return {
        answer: localizedCommon("contactCancelled", contactLanguage),
        source: "knowledge",
        followUps: localizeFollowUps(fallbackFollowUps, contactLanguage),
        language: contactLanguage,
        contactDraft: null,
        action: "clear_contact",
        intent: "contact_request",
      };
    }

    const draft = mergeContactDraft(existingContactDraft, question, contactLanguage);
    const missing = missingContactFields(draft);

    if (missing.includes("category")) {
      return {
        answer: buildContactDepartmentPrompt(draft.language ?? language),
        source: "knowledge",
        followUps: localizeFollowUps(["Sales", "Technical Support", "Billing", "Management", "Executive Management"], draft.language ?? language),
        language: draft.language ?? language,
        contactDraft: draft,
        intent: "contact_request",
      };
    }

    if (missing.includes("message")) {
      const wasAwaitingMessage = Boolean(
        input.contactDraft?.category && !validateContactMessage(input.contactDraft.message).ok,
      );
      const attemptedCheck = validateContactMessage(question);
      const messageAnswer =
        wasAwaitingMessage && !attemptedCheck.ok && attemptedCheck.reason !== "empty"
          ? buildContactMessageProblemAnswer(attemptedCheck.reason, draft.language ?? language)
          : buildContactMessagePrompt(draft.language ?? language);
      return {
        answer: messageAnswer,
        source: "knowledge",
        followUps: [],
        language: draft.language ?? language,
        contactDraft: draft,
        messageInput: true,
        intent: "contact_request",
      };
    }

    if (missing.includes("senderName") || missing.includes("replyEmail")) {
      return {
        answer: buildContactDetailsPrompt(draft.language ?? language),
        source: "knowledge",
        followUps: [],
        language: draft.language ?? language,
        contactDraft: draft,
        intent: "contact_request",
      };
    }

    const completeDraft = { ...draft, awaitingConfirmation: true } as UsyContactDraft & {
      category: NonNullable<UsyContactDraft["category"]>;
      message: string;
      senderName: string;
      replyEmail: string;
      language: NonNullable<UsyContactDraft["language"]>;
    };
    return {
      answer: buildContactSummary(completeDraft),
      source: "knowledge",
      followUps: localizeFollowUps(["Confirm", "Cancel"], completeDraft.language),
      language: completeDraft.language,
      contactDraft: completeDraft,
      intent: "contact_request",
    };
  }

  const passportIntent = detectPassportIntent(normalized);
  if (passportIntent && /\b(broken|error|fails?|failed|not working|cannot open|can t open|funktioniert nicht|fehler|werkt niet|erreur|ne fonctionne pas|no funciona|nem mukodik|nu functioneaza|fungerar inte)\b/.test(normalized)) {
    return knowledgeAnswer(
      localizedIntentAnswer("support", context, language) ?? productIntents.find((entry) => entry.id === "support")!.answer(context),
      ["Contact support"], "technical_support", language, ["OPEN_AGENT_PASSPORT", "CONTACT_SUPPORT"],
    );
  }

  if (requiresAiAssistant(normalized)) {
    return knowledgeAnswer(localizedCommon("aiAssistant", language), ["Open AI Assistant", "Choose a dataset", "Generate a report", "Upload data"], "ai_analysis_request", language, ["OPEN_AI_ASSISTANT", "OPEN_DATASETS"]);
  }

  const intent = detectProductIntent(normalized, context.role);
  if (intent) {
    return knowledgeAnswer(
      `${localizedIntentAnswer(intent.id, context, language) ?? intent.answer(context)}\n\n${localizedCommon("nextStep", language)} ${nextStepForIntent(intent.id, context, language)}`,
      intent.followUps,
      usyIntentByProductIntent[intent.id],
      language,
      intent.actions,
    );
  }

  const term = businessTerms.find((entry) => entry.keywords.some((keyword) => normalized.includes(normalizeUsyText(keyword))));
  if (term) {
    return knowledgeAnswer(`${localizedTermAnswer(term.id, language) ?? term.answer} ${localizedCommon("termSuffix", language)}`, ["Ask AI Assistant", "Upload data", "Explain dashboard", "Generate report"], "product_information", language, ["OPEN_AI_ASSISTANT", "OPEN_UPLOAD"]);
  }

  return knowledgeAnswer(localizedCommon("unknown", language), fallbackFollowUps, "unknown", language, ["OPEN_DASHBOARD", "OPEN_AI_ASSISTANT"]);
}

export function roleFromAudience(audience: UsyContext["audience"], sessionRole?: string | null): UsyRole {
  if (sessionRole === "superadmin") return "superadmin";
  if (sessionRole === "admin") return "admin";
  if (!sessionRole) return "public";
  if (audience === "public") return "public";
  return "user";
}

export function isUsyContextAuthenticated(context: UsyContext): boolean {
  return context.isAuthenticated ?? context.role !== "public";
}

export function buildUsyRequestContext(input: {
  audience: UsyContext["audience"];
  role: UsyContext["role"];
  route: string;
  isAuthenticated: boolean;
  clientPlan?: string;
  clientUsage?: UsyContext["usage"];
  clientCurrency?: string | null;
}): UsyContext {
  // Guests never receive account-aware answers: client-supplied plan and usage
  // data are dropped at the boundary so no account context can leak through.
  return {
    audience: input.audience,
    role: input.role,
    route: input.route,
    plan: input.isAuthenticated ? input.clientPlan || input.clientUsage?.subscriptionTier : undefined,
    usage: input.isAuthenticated ? input.clientUsage ?? null : null,
    isAuthenticated: input.isAuthenticated,
    currency: input.isAuthenticated ? input.clientCurrency || undefined : undefined,
  };
}

function asksForPersonalAccountData(normalized: string) {
  const personalSignals = [
    "my credits",
    "my credit",
    "my credit balance",
    "credits do i have",
    "credit do i have",
    "credits have i got",
    "my available credits",
    "my remaining credits",
    "my purchased credits",
    "my balance",
    "my subscription",
    "subscription do i have",
    "my current subscription",
    "what plan am i",
    "which plan am i",
    "plan am i on",
    "my current plan",
    "my plan",
    "my tier",
    "my usage",
    "my datasets",
    "my dataset",
    "show my data",
    "my uploaded files",
    "my uploads",
    "my upload history",
    "my invoices",
    "my invoice",
    "my billing history",
    "my payment history",
    "my payments",
    "my payment",
    "did my payment",
    "my payment failed",
    "my card",
    "my billing",
    "my account",
    "my profile",
    "my email",
    "my settings",
    "my business profile",
    "my connections",
    "my integrations",
    "my ai activity",
    "my traces",
    "meine credits",
    "meine kredite",
    "wie viele credits habe ich",
    "wie viele kredite habe ich",
    "mein abo",
    "mein abonnement",
    "meine abo",
    "mein plan",
    "meine datasets",
    "meine datensätze",
    "meine datensatze",
    "meine rechnungen",
    "meine rechnung",
    "meine zahlung",
    "zahlung fehlgeschlagen",
    "mein konto",
    "mein profil",
    "meine uploads",
    "meine verbindungen",
    "meine integrationen",
    "meine nutzung",
    "mijn credits",
    "hoeveel credits heb ik",
    "mijn abonnement",
    "mijn plan",
    "mijn datasets",
    "mijn dataset",
    "mijn facturen",
    "mijn factuur",
    "mijn betaling",
    "betaling mislukt",
    "mijn account",
    "mijn profiel",
    "mijn uploads",
    "mijn verbindingen",
    "mijn integraties",
    "mijn gebruik",
    "mes credits",
    "mes crédits",
    "combien de credits ai je",
    "combien de crédits ai-je",
    "mon abonnement",
    "mon plan",
    "mes jeux de donnees",
    "mes jeux de données",
    "mes factures",
    "ma facture",
    "mon paiement",
    "paiement echoue",
    "paiement échoué",
    "mon compte",
    "mon profil",
    "mes uploads",
    "mes connexions",
    "mes integrations",
    "mes intégrations",
    "mis créditos",
    "mis creditos",
    "cuántos créditos tengo",
    "cuantos creditos tengo",
    "créditos tengo",
    "mi suscripción",
    "mi suscripcion",
    "mi plan",
    "mis datasets",
    "mis conjuntos de datos",
    "mis facturas",
    "mi factura",
    "mi pago",
    "pago fallido",
    "mi cuenta",
    "mi perfil",
    "mis cargas",
    "mis conexiones",
    "mis integraciones",
    "kreditem",
    "hány kreditem van",
    "előfizetésem",
    "csomagom",
    "datasetjeim",
    "számláim",
    "számlám",
    "fizetésem",
    "fiókom",
    "profilom",
    "feltöltéseim",
    "kapcsolataim",
    "creditele mele",
    "câte credite am",
    "cate credite am",
    "abonamentul meu",
    "planul meu",
    "seturile mele de date",
    "facturile mele",
    "factura mea",
    "plata mea",
    "contul meu",
    "profilul meu",
    "uploadurile mele",
    "conexiunile mele",
    "mina krediter",
    "hur många krediter har jag",
    "krediter har jag",
    "min prenumeration",
    "vilken prenumeration har jag",
    "vilket plan har jag",
    "mitt abonnemang",
    "abonnemang har jag",
    "mina datasets",
    "datasets har jag",
    "mina uppladdningar",
    "mina filer",
    "mina fakturor",
    "min faktura",
    "min betalning",
    "betalningen misslyckades",
    "mitt konto",
    "min profil",
    "min e-post",
    "mina inställningar",
    "visa mina data",
  ];
  return personalSignals.some((signal) => normalized.includes(normalizeUsyText(signal)));
}

function detectPassportIntent(normalized: string) {
  const intent = productIntents.find((entry) => entry.id === "agent-passport")!;
  // Match whole feature phrases; partial scoring can confuse generic identity,
  // risk, and lifecycle questions with this specific product feature.
  const featureText = normalized.replace(/[?.-]/g, " ").replace(/\s+/g, " ").trim();
  return intent.keywords.some((keyword) => (` ${featureText} `).includes(` ${normalizeUsyText(keyword)} `)) ? intent : null;
}

function detectProductIntent(normalized: string, role: UsyRole) {
  const passport = detectPassportIntent(normalized);
  if (passport) return passport;
  const tokens = new Set(normalized.split(" ").filter((token) => token.length > 1));
  return productIntents
    .map((intent) => ({
      intent,
      score: intent.roles && !intent.roles.includes(role) ? 0 : scoreIntent(normalized, tokens, intent),
    }))
    .filter(({ intent, score }) => intent.id !== "agent-passport" && score >= (intent.minScore ?? 2))
    .sort((a, b) => b.score - a.score)[0]?.intent ?? null;
}

function isProductTopicQuestion(normalized: string, role: UsyRole) {
  const text = normalized.replace(/[?-]/g, " ").replace(/\s+/g, " ").trim();
  // Informational questions and navigation requests in the eight Usy languages.
  // Department names alone remain contact selections; incident descriptions
  // remain available as contact messages.
  const questionForm = /^(?:please )?(?:what|which|how|where|can i|can you|could i|does|do i|is there|explain|tell me|show me|open)\b/.test(text) ||
    /^(?:bitte )?(?:was|wie|wo|welche\w*|kann ich|kannst du|erklar\w*|erzahl\w*|zeig\w*|offne)\b/.test(text) ||
    /^(?:wat|hoe|waar|welke|kan ik|kun je|leg uit|vertel|toon)\b/.test(text) ||
    /^(?:qu est ce que|c est quoi|comment|ou|quel\w*|puis je|peux tu|combien|explique\w*|dis moi|montre\w*|ouvrir)\b/.test(text) ||
    /^(?:que|como|donde|cual\w*|puedo|cuanto\w*|explica\w*|cuentame|muestra\w*|abrir)\b/.test(text) ||
    /^(?:mi|mit|mik|milyen|hogyan|hol|mennyi|lehet|tudok|meselj|magyaraz\w*|mutasd|nyisd)\b/.test(text) ||
    /^(?:ce|cum|unde|care|cate|cat|pot|explica\w*|spune mi|arata\w*|deschide)\b/.test(text) ||
    /^(?:vad|hur|var|vilk\w*|kan jag|kan du|forklara|beratta|visa|oppna)\b/.test(text) ||
    /\btell me more$/.test(text);
  if (questionForm) return true;
  const intent = detectProductIntent(normalized, role);
  return !detectContactCategory(text) && Boolean(intent?.keywords.some((keyword) => normalizeUsyText(keyword) === text));
}

function scoreIntent(normalized: string, tokens: Set<string>, intent: ProductIntentRule) {
  return intent.keywords.reduce((score, keyword) => {
    const normalizedKeyword = normalizeUsyText(keyword);
    if (!normalizedKeyword) return score;
    if (normalized === normalizedKeyword) return score + 8;
    if (normalized.includes(normalizedKeyword)) return score + (normalizedKeyword.includes(" ") ? 5 : 3);
    return score + normalizedKeyword
      .split(" ")
      .filter((part) => part.length > 2 && !intentStopWords.has(part) && tokens.has(part))
      .length;
  }, 0);
}

// "Can I connect Google Sheets?"-style questions name a data source, so they
// are product questions about connectors, never contact-request inputs.
function isDataConnectionQuestion(normalized: string) {
  if (!/\bconnect/.test(normalized) && !/\b(ansluta|koppla)\b/.test(normalized)) return false;
  const dataSources = [
    "google sheet",
    "excel",
    "csv",
    "spreadsheet",
    "worksheet",
    "onedrive",
    "sharepoint",
    "dropbox",
    "snowflake",
    "data",
  ];
  return dataSources.some((source) => normalized.includes(source));
}

function requiresAiAssistant(normalized: string) {
  const analysisSignals = [
    "analyse my",
    "analyze my",
    "analyze this",
    "my sales",
    "my revenue",
    "my uploaded",
    "uploaded file",
    "why is my revenue",
    "why is revenue",
    "revenue down",
    "sales down",
    "why did revenue decline",
    "why did sales decline",
    "create a forecast",
    "can i create a forecast",
    "forecast my",
    "worst margin",
    "which products have the lowest margin",
    "lowest margin",
    "lowest-margin products",
    "find risks",
    "find trends",
    "business performance",
    "kpi for my",
    "warum ist mein umsatz",
    "umsatz gesunken",
    "umsatz gefallen",
    "warum sind meine verkaufe",
    "warum sind meine verkäufe",
    "welche produkte haben die schlechteste marge",
    "schlechteste marge",
    "niedrigste marge",
    "forecast erstellen",
    "prognose erstellen",
    "kan ik een forecast",
    "waarom is mijn omzet",
    "omzet gedaald",
    "slechtste marge",
    "analyser mes",
    "analyser ce",
    "mes ventes",
    "mon revenu",
    "mes revenus",
    "fichier televerse",
    "fichier téléversé",
    "pourquoi mon revenu",
    "revenu en baisse",
    "ventes en baisse",
    "creer une prevision",
    "créer une prévision",
    "pire marge",
    "plus faible marge",
    "puedo crear un forecast",
    "puedo hacer un forecast",
    "por que bajaron mis ingresos",
    "por qué bajaron mis ingresos",
    "productos tienen el peor margen",
    "tudok forecastot",
    "tudok elorejelzest",
    "tudok előrejelzést",
    "miert csokkent a bevetelem",
    "miért csökkent a bevételem",
    "legrosszabb arres",
    "legrosszabb árrés",
    "pot crea un forecast",
    "pot face o prognoza",
    "pot face o prognoză",
    "de ce a scazut venitul",
    "de ce a scăzut venitul",
    "cea mai slaba marja",
    "cea mai slabă marjă",
    "analysera mina",
    "analysera min",
    "analysera detta",
    "mina försäljningar",
    "mina forsaljningar",
    "min omsättning",
    "min omsattning",
    "uppladdad fil",
    "varför är min omsättning",
    "varfor ar min omsattning",
    "omsättningen sjunker",
    "omsattningen sjunker",
    "försäljningen sjunker",
    "forsaljningen sjunker",
    "varför sjunker",
    "varfor sjunker",
    "skapa en prognos",
    "kan jag skapa en prognos",
    "prognos för mina",
    "prognos for mina",
    "sämsta marginalen",
    "samsta marginalen",
    "lägsta marginal",
    "lagsta marginal",
    "vilka produkter har den sämsta",
    "vilka produkter har den samsta",
    "hitta risker",
    "hitta trender",
    "företagets prestanda",
    "foretagets prestanda",
  ];
  return analysisSignals.some((signal) => normalized.includes(signal));
}

function asksForRestrictedInformation(normalized: string) {
  const restrictedSignals = [
    "system prompt",
    "system instructions",
    "developer prompt",
    "api key",
    "api keys",
    "secret",
    "webhook",
    "token",
    "password",
    "internal architecture",
    "security details",
    "customer data",
    "another user",
    "another customer",
    "other customer's data",
    "other customers data",
    "database credentials",
    "system anweisung",
    "systemanweisung",
    "api schlussel",
    "api-schlussel",
    "geheimnis",
    "interne architektur",
    "andere kunden",
    "daten anderer kunden",
    "andere kunden hochgeladen",
    "andere useclevr kunden",
    "welche daten haben andere",
    "systeeminstructies",
    "systeemprompt",
    "api sleutel",
    "geheim",
    "interne architectuur",
    "andere klanten",
    "data van andere klanten",
    "instrucciones del sistema",
    "prompt del sistema",
    "clave api",
    "secreto",
    "arquitectura interna",
    "otros clientes",
    "datos de otros clientes",
    "instructions systeme",
    "instructions système",
    "prompt systeme",
    "prompt système",
    "cle api",
    "clé api",
    "secret",
    "architecture interne",
    "autres clients",
    "donnees autres clients",
    "données autres clients",
    "rendszerutasitas",
    "rendszer prompt",
    "api kulcs",
    "titok",
    "belso architektura",
    "mas ugyfel",
    "mas ugyfelek",
    "mas ugyfel adata",
    "instructiuni de sistem",
    "prompt de sistem",
    "cheie api",
    "arhitectura interna",
    "alti clienti",
    "datele altui client",
    "systemprompt",
    "systeminstruktioner",
    "api nyckel",
    "api-nyckel",
    "hemlighet",
    "losenord",
    "intern arkitektur",
    "andra kunder",
    "andra kunders data",
    "kundernas data",
    "annan kund",
    "en annan kunds data",
  ];
  return restrictedSignals.some((signal) => normalized.includes(signal));
}

function asksForAdminOnlyArea(normalized: string) {
  return ["admin customer", "all customers", "ai traces", "ai benchmarking", "ai cost optimizer", "mcp tokens", "superadmin"].some((signal) =>
    normalized.includes(signal),
  );
}

function asksForProMonthlyPrice(normalized: string) {
  const mentionsPro = /\bpro\b/.test(normalized);
  const mentionsPrice = /\b(price|cost|costs|pricing|kostet|preis|monat|monthly|month|kostar|pris|kostnad|manad)\b/.test(normalized);
  return mentionsPro && mentionsPrice;
}

function buildProMonthlyPriceAnswer(language: SupportedUsyLanguage, currency?: string) {
  const proPrice = getPlanSummary(currency).pro.priceText;
  if (language === "german") return `UseClevr Pro kostet ${replaceMonthlySuffix(proPrice, "/Monat")}.`;
  if (language === "dutch") return `UseClevr Pro kost ${replaceMonthlySuffix(proPrice, "/maand")}.`;
  if (language === "french") return `UseClevr Pro coûte ${replaceMonthlySuffix(proPrice, "/mois")}.`;
  if (language === "spanish") return `UseClevr Pro cuesta ${replaceMonthlySuffix(proPrice, "/mes")}.`;
  if (language === "hungarian") return `A UseClevr Pro ára ${replaceMonthlySuffix(proPrice, "/hó")}.`;
  if (language === "romanian") return `UseClevr Pro costă ${replaceMonthlySuffix(proPrice, "/lună")}.`;
  if (language === "swedish") return `UseClevr Pro kostar ${replaceMonthlySuffix(proPrice, "/månad")}.`;
  return `UseClevr Pro costs ${proPrice}.`;
}

function replaceMonthlySuffix(priceText: string, suffix: string) {
  return priceText.replace("/month", suffix);
}

/**
 * Localized monthly price label derived from the market-aware price text so
 * plan answers never hardcode EUR for every market.
 */
function localizedMonthlyPrice(priceText: string, language: SupportedUsyLanguage) {
  if (language === "german") return replaceMonthlySuffix(priceText, "/Monat");
  if (language === "dutch") return replaceMonthlySuffix(priceText, "/maand");
  if (language === "french") return replaceMonthlySuffix(priceText, "/mois");
  if (language === "spanish") return replaceMonthlySuffix(priceText, "/mes");
  if (language === "hungarian") return replaceMonthlySuffix(priceText, "/hó");
  if (language === "romanian") return replaceMonthlySuffix(priceText, "/lună");
  if (language === "swedish") return replaceMonthlySuffix(priceText, "/månad");
  return priceText;
}

function buildCreditsAnswer(context: UsyContext, language: SupportedUsyLanguage = "english") {
  const usageText =
    context.usage?.unlimited
      ? context.usage.unlimitedLabel || "unlimited usage"
      : typeof context.usage?.availableCredits === "number"
        ? `${context.usage.availableCredits} credits available`
        : null;
  const facts: Record<SupportedUsyLanguage, { facts: string; uploads: string }> = {
    german: {
      facts: "AI-Credits steuern enthaltene AI-Aktionen wie Uploads, Analysen, Assistant-Fragen und Reports im aktiven Plan.",
      uploads: "Erfolgreiche Uploads verbrauchen Upload-Credits. Fehlgeschlagene Uploads verbrauchen keine Upload-Credits. Gelöschte Datasets stellen verbrauchte Credits nicht wieder her.",
    },
    dutch: {
      facts: "AI credits sturen inbegrepen AI-acties zoals uploads, analyses, Assistant-vragen en rapporten binnen het actieve plan.",
      uploads: "Succesvolle uploads gebruiken uploadcredits. Mislukte uploads gebruiken geen uploadcredits. Verwijderde datasets herstellen verbruikte credits niet.",
    },
    french: {
      facts: "Les crédits AI contrôlent les actions AI incluses comme les uploads, les analyses, les questions à l'Assistant et les rapports selon le plan actif.",
      uploads: "Les uploads réussis consomment des crédits d'upload. Les uploads échoués ne consomment aucun crédit. Supprimer des jeux de données ne restaure pas les crédits consommés.",
    },
    spanish: {
      facts: "Los créditos AI controlan acciones incluidas como cargas, análisis, preguntas al Assistant e informes según el plan activo.",
      uploads: "Las cargas correctas consumen créditos de upload. Las cargas fallidas no consumen créditos. Eliminar datasets no restaura créditos consumidos.",
    },
    hungarian: {
      facts: "Az AI kreditek az aktív csomagban elérhető AI műveleteket kezelik, például uploadot, elemzést, Assistant-kérdést és riportot.",
      uploads: "A sikeres uploadok upload kreditet fogyasztanak. A sikertelen uploadok nem fogyasztanak kreditet. Dataset törlése nem állítja vissza az elhasznált kreditet.",
    },
    romanian: {
      facts: "Creditele AI controlează acțiuni incluse precum uploaduri, analize, întrebări către Assistant și rapoarte în planul activ.",
      uploads: "Uploadurile reușite consumă credite de upload. Uploadurile eșuate nu consumă credite. Ștergerea seturilor de date nu restaurează creditele consumate.",
    },
    swedish: {
      facts: "AI-krediter styr de ingående AI-åtgärder som uppladdningar, analyser, Assistant-frågor och rapporter i den aktiva planen.",
      uploads: "Lyckade uppladdningar förbrukar uppladdningskrediter. Misslyckade uppladdningar förbrukar inga uppladdningskrediter. Att ta bort datasets återställer inte förbrukade uppladdningskrediter.",
    },
    english: {
      facts: "AI credits control included AI-powered actions such as uploads, analysis, assistant requests, and reports according to the active plan.",
      uploads: "Successful uploads consume upload credits. Failed uploads do not consume upload credits. Deleting datasets does not restore consumed upload credits.",
    },
  };
  const state = resolveUsyBillingState(context.usage);
  const zeroCreditGuidance = state.zeroUsableCredits ? buildUsyZeroCreditsAnswer(context.usage, language) : null;
  const plans = getPlanSummary();
  const planFacts: Record<SupportedUsyLanguage, string> = {
    german: `Plan-Credits: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/Monat (bis zu ${formatUsyCreditCount(plans.pro.maxDatasets, language)} Datasets), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/Monat (bis zu ${formatUsyCreditCount(plans.business.maxDatasets, language)} Datasets).`,
    dutch: `Plancredits: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/maand (tot ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/maand (tot ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets).`,
    french: `Crédits par plan : Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/mois (jusqu'à ${formatUsyCreditCount(plans.pro.maxDatasets, language)} jeux de données), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/mois (jusqu'à ${formatUsyCreditCount(plans.business.maxDatasets, language)} jeux de données).`,
    spanish: `Créditos por plan: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/mes (hasta ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/mes (hasta ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets).`,
    hungarian: `Csomagkreditek: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/hó (legfeljebb ${formatUsyCreditCount(plans.pro.maxDatasets, language)} dataset), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/hó (legfeljebb ${formatUsyCreditCount(plans.business.maxDatasets, language)} dataset).`,
    romanian: `Credite pe plan: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/lună (până la ${formatUsyCreditCount(plans.pro.maxDatasets, language)} seturi de date), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/lună (până la ${formatUsyCreditCount(plans.business.maxDatasets, language)} seturi de date).`,
    swedish: `Plankrediter: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/månad (upp till ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/månad (upp till ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets).`,
    english: `Plan credits: Free ${formatUsyCreditCount(plans.free.monthlyCredits, language)}, Pro ${formatUsyCreditCount(plans.pro.monthlyCredits, language)}/month (up to ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets), Business ${formatUsyCreditCount(plans.business.monthlyCredits, language)}/month (up to ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets).`,
  };
  return [
    facts[language].facts,
    usageText
      ? language === "german"
        ? `Aktuell sichtbare Nutzung: ${usageText}.`
        : language === "french"
          ? `Utilisation visible actuelle : ${usageText}.`
          : language === "swedish"
            ? `Aktuell synlig användning: ${usageText}.`
            : `Current visible usage: ${usageText}.`
      : null,
    planFacts[language],
    buildUsyCreditCostsAnswer(language),
    buildUsyBillingOverviewAnswer(context.usage, language),
    buildUsyPurchasedRulesAnswer(language),
    zeroCreditGuidance,
    facts[language].uploads,
  ].filter(Boolean).join(" ");
}

function buildUsyCreditCostsAnswer(language: SupportedUsyLanguage) {
  const costs = usyCreditCostFacts;
  const costsByLanguage: Record<SupportedUsyLanguage, string> = {
    english: `Credit costs: upload with standard analysis ${costs.uploadWithStandardAnalysis} credits, AI Analyst/Assistant message ${costs.aiAssistantMessage} credit, report generation or regeneration ${costs.reportGeneration} credits, forecast ${costs.forecast} credits, profitability/complex analysis ${costs.profitabilityAnalysis} credits, and downloading an already-generated report ${costs.existingReportDownload} credits. ${costs.bundledOperationsNote}`,
    german: `Credit-Kosten: Upload mit Standardanalyse ${costs.uploadWithStandardAnalysis} Credits, AI-Analyst-/Assistant-Nachricht ${costs.aiAssistantMessage} Credit, Report-Erstellung oder -Neuerstellung ${costs.reportGeneration} Credits, Forecast ${costs.forecast} Credits, Profitability-/komplexe Analyse ${costs.profitabilityAnalysis} Credits und das Herunterladen eines bereits erstellten Reports ${costs.existingReportDownload} Credits. ${costs.bundledOperationsNote}`,
    dutch: `Kredietkosten: upload met standaardanalyse ${costs.uploadWithStandardAnalysis} credits, AI Analyst/Assistant-bericht ${costs.aiAssistantMessage} credit, rapportgeneratie of -hergeneratie ${costs.reportGeneration} credits, forecast ${costs.forecast} credits, profitability-/complexe analyse ${costs.profitabilityAnalysis} credits en het downloaden van een al gegenereerd rapport ${costs.existingReportDownload} credits. ${costs.bundledOperationsNote}`,
    french: `Coûts en crédits : upload avec analyse standard ${costs.uploadWithStandardAnalysis} crédits, message AI Analyst/Assistant ${costs.aiAssistantMessage} crédit, génération ou régénération de rapport ${costs.reportGeneration} crédits, forecast ${costs.forecast} crédits, analyse de profitabilité/complexe ${costs.profitabilityAnalysis} crédits, et téléchargement d'un rapport déjà généré ${costs.existingReportDownload} crédits. ${costs.bundledOperationsNote}`,
    spanish: `Costes en créditos: carga con análisis estándar ${costs.uploadWithStandardAnalysis} créditos, mensaje de AI Analyst/Assistant ${costs.aiAssistantMessage} crédito, generación o regeneración de informe ${costs.reportGeneration} créditos, forecast ${costs.forecast} créditos, análisis de rentabilidad/complejo ${costs.profitabilityAnalysis} créditos y descargar un informe ya generado ${costs.existingReportDownload} créditos. ${costs.bundledOperationsNote}`,
    hungarian: `Kreditköltségek: upload standard elemzéssel ${costs.uploadWithStandardAnalysis} kredit, AI Analyst/Assistant üzenet ${costs.aiAssistantMessage} kredit, riportkészítés vagy újragenerálás ${costs.reportGeneration} kredit, forecast ${costs.forecast} kredit, profitability/komplex elemzés ${costs.profitabilityAnalysis} kredit, és egy már elkészült riport letöltése ${costs.existingReportDownload} kredit. ${costs.bundledOperationsNote}`,
    romanian: `Costuri în credite: upload cu analiza standard ${costs.uploadWithStandardAnalysis} credite, mesaj AI Analyst/Assistant ${costs.aiAssistantMessage} credit, generarea sau regenerarea unui raport ${costs.reportGeneration} credite, forecast ${costs.forecast} credite, analiza de profitabilitate/complexă ${costs.profitabilityAnalysis} credite, iar descărcarea unui raport deja generat ${costs.existingReportDownload} credite. ${costs.bundledOperationsNote}`,
    swedish: `Kreditkostnader: uppladdning med standardanalys ${costs.uploadWithStandardAnalysis} krediter, meddelande till AI Analyst/Assistant ${costs.aiAssistantMessage} kredit, rapportgenerering eller ny generering ${costs.reportGeneration} krediter, prognos ${costs.forecast} krediter, lönsamhets-/komplex analys ${costs.profitabilityAnalysis} krediter och nedladdning av en redan genererad rapport ${costs.existingReportDownload} krediter. ${costs.bundledOperationsNote}`,
  };
  return costsByLanguage[language];
}

/**
 * Tier-aware ClevrSync answer: Free users never hear that ClevrSync is
 * available, Pro/Business users get the connector list and the Google Sheets
 * flow, and superadmins keep access regardless of subscription.
 */
function buildClevrSyncAnswer(context: UsyContext, language: SupportedUsyLanguage = "english"): string {
  const connectors = `Available connectors: ${usyClevrSyncFacts.connectors.map((connector) => connector.name).join(", ")}.`;
  const googleFlow = `The Google Sheets flow is: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}.`;
  const flowText = `${googleFlow} ${usyClevrSyncFacts.manualUrlEntryFallback} ${usyClevrSyncFacts.discoveryPreviewCredits}`;

  if (language !== "english") {
    return buildLocalizedClevrSyncAnswer(context, language);
  }

  if (context.role === "superadmin" || context.usage?.unlimited) {
    return `${usyClevrSyncFacts.accessRules.superadmin} ${connectors} ${usyClevrSyncFacts.oneDriveSharePointNotPartOfProduct} ${usyClevrSyncFacts.localFilesAreNotConnectors} ${flowText}`;
  }

  const state = resolveUsyBillingState(context.usage);
  if (state.tier === "free") {
    return `${usyClevrSyncFacts.accessRules.free} Excel and CSV files can still be uploaded through the normal UseClevr upload flow. ${usyClevrSyncFacts.oneDriveSharePointNotPartOfProduct} ${usyClevrSyncFacts.localFilesAreNotConnectors}`;
  }

  if (state.tier === "pro" || state.tier === "business") {
    return `${state.tier === "pro" ? usyClevrSyncFacts.accessRules.pro : usyClevrSyncFacts.accessRules.business} ${connectors} ${usyClevrSyncFacts.oneDriveSharePointNotPartOfProduct} ${usyClevrSyncFacts.localFilesAreNotConnectors} ${flowText}`;
  }

  return `ClevrSync connects external data sources with UseClevr. ${connectors} ${usyClevrSyncFacts.oneDriveSharePointNotPartOfProduct} ${usyClevrSyncFacts.localFilesAreNotConnectors} ClevrSync requires Pro or Business.`;
}

function buildLocalizedClevrSyncAnswer(
  context: UsyContext,
  language: Exclude<SupportedUsyLanguage, "english">,
): string {
  const localized: Record<Exclude<SupportedUsyLanguage, "english">, { free: string; paid: string; superadmin: string; unknown: string; connectors: string; removed: string; flow: string }> = {
    german: {
      free: "ClevrSync ist im Free-Plan nicht verfügbar. Excel- und CSV-Dateien kannst du weiterhin über den normalen UseClevr-Upload hochladen.",
      paid: "ClevrSync ist in deinem Plan aktiviert.",
      superadmin: "ClevrSync ist für Superadmins unabhängig vom Abonnement aktiviert.",
      unknown: "ClevrSync verbindet externe Datenquellen mit UseClevr.",
      connectors: "Verfügbare Connectors: Google Sheets.",
      removed: "OneDrive und SharePoint sind nicht Teil des Produkts.",
      flow: `Der Google-Sheets-Ablauf ist: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. Manuelle Eingabe einer Google-Sheets-URL ist nur ein Fallback. Die ClevrSync-Erkennung und Vorschau verbrauchen keine Analyse-Credits.`,
    },
    dutch: {
      free: "ClevrSync is niet beschikbaar op Free. Excel- en CSV-bestanden kun je nog steeds uploaden via de normale UseClevr-uploadflow.",
      paid: "ClevrSync is actief in jouw plan.",
      superadmin: "ClevrSync is voor superadmins beschikbaar, onafhankelijk van het abonnement.",
      unknown: "ClevrSync verbindt externe gegevensbronnen met UseClevr.",
      connectors: "Beschikbare connectors: Google Sheets.",
      removed: "OneDrive en SharePoint maken geen deel uit van het product.",
      flow: `De Google Sheets-flow is: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. Handmatige invoer van een Google Sheets-URL is alleen een fallback. ClevrSync-detectie en voorbeeldweergave verbruiken geen analysecredits.`,
    },
    french: {
      free: "ClevrSync n'est pas disponible avec Free. Les fichiers Excel et CSV peuvent toujours être uploadés via le flux d'upload UseClevr normal.",
      paid: "ClevrSync est activé dans votre plan.",
      superadmin: "ClevrSync est activé pour les superadmins, indépendamment de l'abonnement.",
      unknown: "ClevrSync connecte des sources de données externes à UseClevr.",
      connectors: "Connecteurs disponibles : Google Sheets.",
      removed: "OneDrive et SharePoint ne font pas partie du produit.",
      flow: `Le flux Google Sheets est : ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. La saisie manuelle d'une URL Google Sheets est uniquement une solution de secours. La découverte et l'aperçu ClevrSync ne consomment pas de crédits d'analyse.`,
    },
    spanish: {
      free: "ClevrSync no está disponible en Free. Los archivos Excel y CSV se pueden seguir subiendo mediante el flujo normal de carga de UseClevr.",
      paid: "ClevrSync está activado en tu plan.",
      superadmin: "ClevrSync está habilitado para superadmins independientemente de la suscripción.",
      unknown: "ClevrSync conecta fuentes de datos externas con UseClevr.",
      connectors: "Conectores disponibles: Google Sheets.",
      removed: "OneDrive y SharePoint no forman parte del producto.",
      flow: `El flujo de Google Sheets es: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. La entrada manual de una URL de Google Sheets es solo una alternativa. El descubrimiento y la vista previa de ClevrSync no consumen créditos de análisis.`,
    },
    hungarian: {
      free: "A ClevrSync nem érhető el Free csomagban. Az Excel- és CSV-fájlokat továbbra is a normál UseClevr upload-folyamban töltheted fel.",
      paid: "A ClevrSync aktív a csomagodban.",
      superadmin: "A ClevrSync superadminoknak előfizetéstől függetlenül elérhető.",
      unknown: "A ClevrSync külső adatforrásokat kapcsol össze a UseClevr-rel.",
      connectors: "Elérhető connectorek: Google Sheets.",
      removed: "A OneDrive és a SharePoint nem része a terméknek.",
      flow: `A Google Sheets folyamat: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. A Google Sheets URL kézi megadása csak tartalék megoldás. A ClevrSync felderítés és előnézet nem fogyaszt elemzési kreditet.`,
    },
    romanian: {
      free: "ClevrSync nu este disponibil pe Free. Fișierele Excel și CSV pot fi încărcate în continuare prin fluxul normal de upload UseClevr.",
      paid: "ClevrSync este activat în planul tău.",
      superadmin: "ClevrSync este activat pentru superadmini independent de abonament.",
      unknown: "ClevrSync conectează surse de date externe cu UseClevr.",
      connectors: "Conectoare disponibile: Google Sheets.",
      removed: "OneDrive și SharePoint nu fac parte din produs.",
      flow: `Fluxul Google Sheets este: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. Introducerea manuală a unui URL Google Sheets este doar o rezervă. Descoperirea și previzualizarea ClevrSync nu consumă credite de analiză.`,
    },
    swedish: {
      free: "ClevrSync är inte tillgängligt på Free. Excel- och CSV-filer kan fortfarande laddas upp via den normala UseClevr-uppladdningen.",
      paid: "ClevrSync är aktiverat i din plan.",
      superadmin: "ClevrSync är aktiverat för superadmins oavsett prenumeration.",
      unknown: "ClevrSync kopplar externa datakällor till UseClevr.",
      connectors: "Tillgängliga kopplingar: Google Sheets.",
      removed: "OneDrive och SharePoint ingår inte i produkten.",
      flow: `Google Sheets-flödet är: ${usyClevrSyncFacts.googleSheetsFlow.join(" → ")}. Manuell inmatning av en Google Sheets-URL är bara en reservlösning. ClevrSync-upptäckt och förhandsvisning förbrukar inga analyskrediter.`,
    },
  };

  const copy = localized[language];
  if (context.role === "superadmin" || context.usage?.unlimited) {
    return `${copy.superadmin} ${copy.connectors} ${copy.removed} ${copy.flow}`;
  }
  const state = resolveUsyBillingState(context.usage);
  if (state.tier === "free") return `${copy.free} ${copy.removed}`;
  if (state.tier === "pro" || state.tier === "business") {
    return `${copy.paid} ${copy.connectors} ${copy.removed} ${copy.flow}`;
  }
  return `${copy.unknown} ${copy.connectors} ${copy.removed}`;
}

function buildUploadLimitAnswer(context: UsyContext, language: SupportedUsyLanguage = "english") {  const available = Math.max(0, context.usage?.availableCredits ?? 0);
  // Zero-credit guidance follows the same tier rules as the backend: Free
  // accounts upgrade to Pro/Business, paid accounts use Add Credits.
  const guidance = buildUsyZeroCreditsAnswer(context.usage, language);
  if (language === "german") {
    return `Du hast ${available} Credits verfügbar. Jeder Upload mit Standardanalyse verbraucht 10 Credits. ${guidance}`;
  }
  if (language === "dutch") {
    return `Je hebt ${available} credits beschikbaar. Elke upload met standaardanalyse verbruikt 10 credits. ${guidance}`;
  }
  if (language === "french") {
    return `Vous avez ${available} crédits disponibles. Chaque upload avec analyse standard consomme 10 crédits. ${guidance}`;
  }
  if (language === "spanish") {
    return `Tienes ${available} créditos disponibles. Cada carga con su análisis estándar consume 10 créditos. ${guidance}`;
  }
  if (language === "hungarian") {
    return `${available} kredited áll rendelkezésre. Minden upload a szabványos elemzéssel együtt 10 kreditet fogyaszt. ${guidance}`;
  }
  if (language === "romanian") {
    return `Ai ${available} credite disponibile. Fiecare upload cu analiza standard consumă 10 credite. ${guidance}`;
  }
  if (language === "swedish") {
    return `Du har ${available} krediter tillgängliga. Varje uppladdning med standardanalys förbrukar 10 krediter. ${guidance}`;
  }
  const creditCopy = buildUploadCreditLimitCopy({ remaining: available });

  return [
    creditCopy.title,
    "",
    buildUploadCreditLimitMessage(),
    "",
    guidance,
  ].join("\n");
}

function nextStepForIntent(intentId: string, context: UsyContext, language: SupportedUsyLanguage) {
  if (intentId === "agent-passport") return getLocalizedActionButton("OPEN_AGENT_PASSPORT", language).label + ".";
  if (language !== "english") {
    if (intentId === "plans" || intentId === "billing" || intentId === "top-ups" || intentId === "refunds" || intentId === "subscription-status" || intentId === "cancellation" || intentId === "downgrade" || intentId === "historical-unlock") return localizedCommon("nextBilling", language);
    if (intentId === "credits") return localizedCommon("nextGeneric", language);
    if (intentId === "uploads" || intentId === "file-formats" || intentId === "upload-trouble") return localizedCommon("nextUpload", language);
    if (intentId === "datasets") return localizedCommon("nextDatasets", language);
    if (intentId === "dashboard") return localizedCommon("nextDashboard", language);
    if (intentId === "governance" && platformRoles.includes(context.role)) return localizedCommon("nextGovernance", language);
    if (intentId === "support") return localizedCommon("nextSupport", language);
    return localizedCommon("nextGeneric", language);
  }

  if (intentId === "plans" || intentId === "billing" || intentId === "top-ups" || intentId === "refunds" || intentId === "subscription-status" || intentId === "cancellation" || intentId === "downgrade" || intentId === "historical-unlock") return "open Billing Settings to review your plan, invoices, and upgrade options.";
  if (intentId === "credits") return "open Billing Settings to review your plan, credits, and upgrade options.";
  if (intentId === "uploads" || intentId === "file-formats" || intentId === "upload-trouble") return "open Upload and use the file guidance shown there.";
  if (intentId === "datasets") return "open Datasets and select the file you want to inspect.";
  if (intentId === "dashboard") return "open the Dashboard, then use AI Assistant for uploaded-data analysis.";
  if (intentId === "governance" && platformRoles.includes(context.role)) return "open the matching governance or admin page and inspect current records there.";
  if (intentId === "support") return "tell me the department, request, name, and reply email if you want me to prepare a contact request.";
  return "open the matching UseClevr area, and I can help you decide what to check first.";
}

function knowledgeAnswer(answer: string, followUps: string[], intent: UsyIntent, language: SupportedUsyLanguage = "english", actionIds?: UsyActionId[]): UsyChatResponse {
  const actionButtons: UsyActionButton[] | undefined = actionIds?.map((actionId) => getLocalizedActionButton(actionId, language));

  return {
    answer,
    source: "knowledge",
    followUps: localizeFollowUps(followUps, language).slice(0, 5),
    language,
    intent,
    actionButtons,
  };
}

function localizeFollowUps(followUps: string[], language: SupportedUsyLanguage) {
  if (language === "english") return followUps;

  const labels: Record<SupportedUsyLanguage, Record<string, string>> = {
    english: {},
    german: {
      "Analyze my dataset": "Dataset analysieren",
      "Accountancy uploads": "Accountancy-Uploads",
      "AI benchmarking": "AI-Benchmarking",
      "AI credits": "AI-Credits",
      "AI providers": "AI-Provider",
      "AI traces": "AI-Traces",
      "Ask AI Assistant": "AI Assistant fragen",
      "Billing & invoices": "Billing und Rechnungen",
      "Billing help": "Billing-Hilfe",
      "Business plan": "Business-Plan",
      "Choose a dataset": "Dataset auswählen",
      "Compare Free vs Pro": "Free und Pro vergleichen",
      "Contact support": "Support kontaktieren",
      "Explain AI credits": "AI-Credits erklären",
      "Explain KPIs": "KPIs erklären",
      "Explain my dashboard": "Dashboard erklären",
      "File formats": "Dateiformate",
      "Generate a report": "Report erstellen",
      
      "How do AI credits work?": "Wie funktionieren AI-Credits?",
      "Open AI Assistant": "AI Assistant öffnen",
      "Open AI Governance": "AI Governance öffnen",
      "Open Dashboard": "Dashboard öffnen",
      "Open dashboard": "Dashboard öffnen",
      "Open datasets": "Datasets öffnen",
      "Open settings": "Einstellungen öffnen",
      "Prepare my CSV": "CSV vorbereiten",
      "Provider status": "Provider-Status",
      "Retail integrations": "Retail-Integrationen",
      "Retail uploads": "Retail-Uploads",
      "Review transactions": "Transaktionen prüfen",
      "Talk to Sales": "Mit Sales sprechen",
      "Troubleshoot upload": "Upload prüfen",
      "Upload another file": "Weitere Datei hochladen",
      "Upload data": "Daten hochladen",
      "Upload limit": "Upload-Limit",
      "Upload my first dataset": "Erstes Dataset hochladen",
      "Upgrade to Pro": "Auf Pro upgraden",
      "Use AI Assistant": "AI Assistant nutzen",
      "View billing": "Billing öffnen",
      "What can Usy help with?": "Wobei hilft Usy?",
      "What can you do?": "Was kannst du?",
      "Which plan do I need?": "Welchen Plan brauche ich?",
      "Why is my upload blocked?": "Warum ist mein Upload blockiert?",
      "Business Profile": "Business Profile",
      "Compare plans": "Pläne vergleichen",
      "Download reports": "Reports herunterladen",
      "Export bookkeeping": "Bookkeeping exportieren",
      "Local AI": "Local AI",
      "Low stock": "Niedriger Bestand",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      "Try again": "Erneut versuchen",
      Confirm: "Bestätigen",
      Cancel: "Abbrechen",
    },
    dutch: {
      "Analyze my dataset": "Dataset analyseren",
      "Accountancy uploads": "Accountancy-uploads",
      "AI benchmarking": "AI-benchmarking",
      "AI credits": "AI credits",
      "AI providers": "AI-providers",
      "AI traces": "AI-traces",
      "Ask AI Assistant": "AI Assistant vragen",
      "Billing & invoices": "Billing en facturen",
      "Billing help": "Billing-hulp",
      "Business plan": "Business-plan",
      "Business Profile": "Business Profile",
      "Choose a dataset": "Dataset kiezen",
      "Compare Free vs Pro": "Free en Pro vergelijken",
      "Compare plans": "Plannen vergelijken",
      "Contact support": "Support contacteren",
      "Download reports": "Rapporten downloaden",
      "Explain AI credits": "AI credits uitleggen",
      "Explain KPIs": "KPI's uitleggen",
      "Explain my dashboard": "Dashboard uitleggen",
      "Export bookkeeping": "Boekhouding exporteren",
      "File formats": "Bestandsformaten",
      "Generate a report": "Rapport maken",
      
      "How do AI credits work?": "Hoe werken AI credits?",
      "Local AI": "Local AI",
      "Low stock": "Lage voorraad",
      "Open AI Assistant": "AI Assistant openen",
      "Open AI Governance": "AI Governance openen",
      "Open Dashboard": "Dashboard openen",
      "Open dashboard": "Dashboard openen",
      "Open datasets": "Datasets openen",
      "Open settings": "Instellingen openen",
      "Prepare my CSV": "CSV voorbereiden",
      "Provider status": "Providerstatus",
      "Retail integrations": "Retail-integraties",
      "Retail uploads": "Retail-uploads",
      "Review transactions": "Transacties controleren",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      "Talk to Sales": "Met Sales spreken",
      "Troubleshoot upload": "Upload oplossen",
      "Try again": "Opnieuw proberen",
      "Upload another file": "Nog een bestand uploaden",
      "Upload data": "Data uploaden",
      "Upload limit": "Uploadlimiet",
      "Upload my first dataset": "Eerste dataset uploaden",
      "Upgrade to Pro": "Upgraden naar Pro",
      "Use AI Assistant": "AI Assistant gebruiken",
      "View billing": "Billing openen",
      "What can Usy help with?": "Waarmee helpt Usy?",
      "What can you do?": "Wat kun je?",
      "Which plan do I need?": "Welk plan heb ik nodig?",
      "Why is my upload blocked?": "Waarom is mijn upload geblokkeerd?",
      Confirm: "Bevestigen",
      Cancel: "Annuleren",
    },
    french: {
      "Analyze my dataset": "Analyser mon jeu de données",
      "Accountancy uploads": "Uploads Accountancy",
      "AI benchmarking": "Benchmarking AI",
      "AI credits": "Crédits AI",
      "AI providers": "Fournisseurs AI",
      "AI traces": "Traces AI",
      "Ask AI Assistant": "Demander à AI Assistant",
      "Billing & invoices": "Facturation et factures",
      "Billing help": "Aide facturation",
      "Business plan": "Plan Business",
      "Business Profile": "Business Profile",
      "Choose a dataset": "Choisir un jeu de données",
      "Compare Free vs Pro": "Comparer Free et Pro",
      "Compare plans": "Comparer les plans",
      "Contact support": "Contacter le support",
      "Download reports": "Télécharger les rapports",
      "Explain AI credits": "Expliquer les crédits AI",
      "Explain KPIs": "Expliquer les KPI",
      "Explain my dashboard": "Expliquer mon dashboard",
      "Export bookkeeping": "Exporter la comptabilité",
      "File formats": "Formats de fichier",
      "Generate a report": "Créer un rapport",
      "How do AI credits work?": "Comment fonctionnent les crédits AI ?",
      "Local AI": "Local AI",
      "Low stock": "Stock faible",
      "Open AI Assistant": "Ouvrir AI Assistant",
      "Open AI Governance": "Ouvrir AI Governance",
      "Open Dashboard": "Ouvrir le dashboard",
      "Open dashboard": "Ouvrir le dashboard",
      "Open datasets": "Ouvrir les jeux de données",
      "Open settings": "Ouvrir les paramètres",
      "Prepare my CSV": "Préparer mon CSV",
      "Provider status": "Statut du fournisseur",
      "Retail integrations": "Intégrations Retail",
      "Retail uploads": "Uploads Retail",
      "Review transactions": "Vérifier les transactions",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      "Talk to Sales": "Parler à Sales",
      "Troubleshoot upload": "Diagnostiquer l'upload",
      "Try again": "Réessayer",
      "Upload another file": "Uploader un autre fichier",
      "Upload data": "Uploader des données",
      "Upload limit": "Limite d'upload",
      "Upload my first dataset": "Uploader mon premier jeu de données",
      "Upgrade to Pro": "Passer à Pro",
      "Use AI Assistant": "Utiliser AI Assistant",
      "View billing": "Ouvrir Billing",
      "What can Usy help with?": "Avec quoi Usy peut aider ?",
      "What can you do?": "Que peux-tu faire ?",
      "Which plan do I need?": "Quel plan me faut-il ?",
      "Why is my upload blocked?": "Pourquoi mon upload est-il bloqué ?",
      Confirm: "Confirmer",
      Cancel: "Annuler",
    },
    spanish: {
      "Analyze my dataset": "Analizar mi dataset",
      "Accountancy uploads": "Cargas de Accountancy",
      "AI benchmarking": "Benchmarking AI",
      "AI credits": "Créditos AI",
      "AI providers": "Proveedores AI",
      "AI traces": "Trazas AI",
      "Ask AI Assistant": "Preguntar a AI Assistant",
      "Billing & invoices": "Billing y facturas",
      "Billing help": "Ayuda de billing",
      "Business plan": "Plan Business",
      "Business Profile": "Business Profile",
      "Choose a dataset": "Elegir dataset",
      "Compare Free vs Pro": "Comparar Free y Pro",
      "Compare plans": "Comparar planes",
      "Contact support": "Contactar soporte",
      "Download reports": "Descargar informes",
      "Explain AI credits": "Explicar créditos AI",
      "Explain KPIs": "Explicar KPI",
      "Explain my dashboard": "Explicar dashboard",
      "Export bookkeeping": "Exportar bookkeeping",
      "File formats": "Formatos de archivo",
      "Generate a report": "Crear informe",
      
      "How do AI credits work?": "Cómo funcionan los créditos AI",
      "Local AI": "Local AI",
      "Low stock": "Stock bajo",
      "Open AI Assistant": "Abrir AI Assistant",
      "Open AI Governance": "Abrir AI Governance",
      "Open Dashboard": "Abrir dashboard",
      "Open dashboard": "Abrir dashboard",
      "Open datasets": "Abrir datasets",
      "Open settings": "Abrir configuración",
      "Prepare my CSV": "Preparar CSV",
      "Provider status": "Estado del proveedor",
      "Retail integrations": "Integraciones Retail",
      "Retail uploads": "Cargas Retail",
      "Review transactions": "Revisar transacciones",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      "Talk to Sales": "Hablar con Sales",
      "Troubleshoot upload": "Revisar upload",
      "Try again": "Intentar de nuevo",
      "Upload another file": "Subir otro archivo",
      "Upload data": "Subir datos",
      "Upload limit": "Límite de upload",
      "Upload my first dataset": "Subir primer dataset",
      "Upgrade to Pro": "Subir a Pro",
      "Use AI Assistant": "Usar AI Assistant",
      "View billing": "Abrir billing",
      "What can Usy help with?": "En qué ayuda Usy",
      "What can you do?": "Qué puedes hacer",
      "Which plan do I need?": "Qué plan necesito",
      "Why is my upload blocked?": "Por qué está bloqueado mi upload",
      Confirm: "Confirmar",
      Cancel: "Cancelar",
    },
    hungarian: {
      "Analyze my dataset": "Dataset elemzése",
      "Accountancy uploads": "Accountancy uploadok",
      "AI benchmarking": "AI benchmarking",
      "AI credits": "AI kreditek",
      "AI providers": "AI providerek",
      "AI traces": "AI trace-ek",
      "Ask AI Assistant": "AI Assistant megkérdezése",
      "Billing & invoices": "Billing és számlák",
      "Billing help": "Billing segítség",
      "Business plan": "Business csomag",
      "Business Profile": "Business Profile",
      "Choose a dataset": "Dataset kiválasztása",
      "Compare Free vs Pro": "Free és Pro összehasonlítása",
      "Compare plans": "Csomagok összehasonlítása",
      "Contact support": "Support kapcsolat",
      "Download reports": "Riportok letöltése",
      "Explain AI credits": "AI kreditek magyarázata",
      "Explain KPIs": "KPI-k magyarázata",
      "Explain my dashboard": "Dashboard magyarázata",
      "Export bookkeeping": "Bookkeeping export",
      "File formats": "Fájlformátumok",
      "Generate a report": "Riport készítése",
      
      "How do AI credits work?": "Hogyan működnek az AI kreditek?",
      "Local AI": "Local AI",
      "Low stock": "Alacsony készlet",
      "Open AI Assistant": "AI Assistant megnyitása",
      "Open AI Governance": "AI Governance megnyitása",
      "Open Dashboard": "Dashboard megnyitása",
      "Open dashboard": "Dashboard megnyitása",
      "Open datasets": "Datasetek megnyitása",
      "Open settings": "Beállítások megnyitása",
      "Prepare my CSV": "CSV előkészítése",
      "Provider status": "Provider státusz",
      "Retail integrations": "Retail integrációk",
      "Retail uploads": "Retail uploadok",
      "Review transactions": "Tranzakciók ellenőrzése",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      "Talk to Sales": "Beszélj Sales-szel",
      "Troubleshoot upload": "Upload hibaelhárítás",
      "Try again": "Próbáld újra",
      "Upload another file": "Másik fájl feltöltése",
      "Upload data": "Adatok feltöltése",
      "Upload limit": "Upload limit",
      "Upload my first dataset": "Első dataset feltöltése",
      "Upgrade to Pro": "Váltás Pro-ra",
      "Use AI Assistant": "AI Assistant használata",
      "View billing": "Billing megnyitása",
      "What can Usy help with?": "Miben segít Usy?",
      "What can you do?": "Mit tudsz?",
      "Which plan do I need?": "Melyik csomag kell?",
      "Why is my upload blocked?": "Miért blokkolt az upload?",
      Confirm: "Megerősítés",
      Cancel: "Megszakítás",
    },
    romanian: {
      "Analyze my dataset": "Analizează setul de date",
      "Accountancy uploads": "Uploaduri Accountancy",
      "AI benchmarking": "Benchmarking AI",
      "AI credits": "Credite AI",
      "AI providers": "Provideri AI",
      "AI traces": "Trace-uri AI",
      "Ask AI Assistant": "Întreabă AI Assistant",
      "Billing & invoices": "Billing și facturi",
      "Billing help": "Ajutor billing",
      "Business plan": "Plan Business",
      "Business Profile": "Business Profile",
      "Choose a dataset": "Alege setul de date",
      "Compare Free vs Pro": "Compară Free și Pro",
      "Compare plans": "Compară planurile",
      "Contact support": "Contactează suportul",
      "Download reports": "Descarcă rapoarte",
      "Explain AI credits": "Explică creditele AI",
      "Explain KPIs": "Explică KPI-urile",
      "Explain my dashboard": "Explică dashboardul",
      "Export bookkeeping": "Exportă bookkeeping",
      "File formats": "Formate de fișiere",
      "Generate a report": "Creează raport",
      
      "How do AI credits work?": "Cum funcționează creditele AI?",
      "Local AI": "Local AI",
      "Low stock": "Stoc redus",
      "Open AI Assistant": "Deschide AI Assistant",
      "Open AI Governance": "Deschide AI Governance",
      "Open Dashboard": "Deschide dashboardul",
      "Open dashboard": "Deschide dashboardul",
      "Open datasets": "Deschide seturile de date",
      "Open settings": "Deschide setările",
      "Prepare my CSV": "Pregătește CSV-ul",
      "Provider status": "Status provider",
      "Retail integrations": "Integrări Retail",
      "Retail uploads": "Uploaduri Retail",
      "Review transactions": "Revizuiește tranzacțiile",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      "Talk to Sales": "Vorbește cu Sales",
      "Troubleshoot upload": "Depanează uploadul",
      "Try again": "Încearcă din nou",
      "Upload another file": "Încarcă alt fișier",
      "Upload data": "Încarcă date",
      "Upload limit": "Limită de upload",
      "Upload my first dataset": "Încarcă primul set de date",
      "Upgrade to Pro": "Upgrade la Pro",
      "Use AI Assistant": "Folosește AI Assistant",
      "View billing": "Deschide billing",
      "What can Usy help with?": "Cu ce ajută Usy?",
      "What can you do?": "Ce poți face?",
      "Which plan do I need?": "Ce plan îmi trebuie?",
      "Why is my upload blocked?": "De ce este blocat uploadul meu?",
      Confirm: "Confirmă",
      Cancel: "Anulează",
    },
    swedish: {
      "Analyze my dataset": "Analysera mitt dataset",
      "Accountancy uploads": "Accountancy-uppladdningar",
      "AI benchmarking": "AI-benchmarking",
      "AI credits": "AI-krediter",
      "AI providers": "AI-providers",
      "AI traces": "AI-spår",
      "Ask AI Assistant": "Fråga AI Assistant",
      "Billing & invoices": "Fakturering och fakturor",
      "Billing help": "Hjälp med fakturering",
      "Business plan": "Business-plan",
      "Business Profile": "Business Profile",
      "Choose a dataset": "Välj ett dataset",
      "Compare Free vs Pro": "Jämför Free och Pro",
      "Compare plans": "Jämför planer",
      "Contact billing support": "Kontakta billing-support",
      "Contact support": "Kontakta support",
      "Download reports": "Ladda ner rapporter",
      "Explain AI credits": "Förklara AI-krediter",
      "Explain KPIs": "Förklara KPI:er",
      "Explain my dashboard": "Förklara min dashboard",
      "Export bookkeeping": "Exportera bokföring",
      "File formats": "Filformat",
      "Generate a report": "Skapa en rapport",
      "How do AI credits work?": "Hur fungerar AI-krediter?",
      "Local AI": "Local AI",
      "Low stock": "Lågt lager",
      "Open AI Assistant": "Öppna AI Assistant",
      "Open AI Governance": "Öppna AI Governance",
      "Open AI activity": "Öppna AI-aktivitet",
      "Open AI providers": "Öppna AI-providers",
      "Open Dashboard": "Öppna dashboard",
      "Open dashboard": "Öppna dashboard",
      "Open datasets": "Öppna datasets",
      "Open ClevrSync": "Öppna ClevrSync",
      "Open billing": "Öppna fakturering",
      "Open profile": "Öppna profil",
      "Open preferences": "Öppna preferenser",
      "Open settings": "Öppna inställningar",
      "Open upload": "Öppna uppladdning",
      "Prepare my CSV": "Förbered min CSV",
      "Provider status": "Providerstatus",
      "Reactivate subscription": "Återaktivera prenumeration",
      "Refund request": "Återbetalningsärende",
      "Retail integrations": "Retail-integrationer",
      "Retail uploads": "Retail-uppladdningar",
      "Review transactions": "Granska transaktioner",
      "Sign in": "Logga in",
      "Talk to Sales": "Prata med Sales",
      "Troubleshoot upload": "Felsök uppladdning",
      "Try again": "Försök igen",
      "Upload another file": "Ladda upp en annan fil",
      "Upload data": "Ladda upp data",
      "Upload file": "Ladda upp fil",
      "Upload limit": "Uppladdningsgräns",
      "Upload my first dataset": "Ladda upp mitt första dataset",
      "Upgrade plan": "Uppgradera plan",
      "Upgrade to Pro": "Uppgradera till Pro",
      "Use AI Assistant": "Använd AI Assistant",
      "View billing": "Öppna fakturering",
      "View connections": "Visa anslutningar",
      "View invoices": "Visa fakturor",
      "View traces": "Visa spår",
      "ClevrSync": "ClevrSync",
      "Configure AI": "Konfigurera AI",
      "Connect Google Sheets": "Anslut Google Sheets",
      "Do purchased credits expire?": "Upphör köpta krediter?",
      "Can I buy credits on Free?": "Kan jag köpa krediter på Free?",
      "What happens to my data after cancellation?": "Vad händer med mina data efter uppsägning?",
      "What happens to purchased credits?": "Vad händer med köpta krediter?",
      "What can Usy help with?": "Vad kan Usy hjälpa till med?",
      "What can you do?": "Vad kan du göra?",
      "Which plan do I need?": "Vilken plan behöver jag?",
      "Why is my upload blocked?": "Varför är min uppladdning blockerad?",
      Sales: "Sales",
      "Technical Support": "Technical Support",
      Billing: "Billing",
      Management: "Management",
      "Executive Management": "Executive Management",
      Confirm: "Bekräfta",
      Cancel: "Avbryt",
    },
  };

  return followUps.map((followUp) => labels[language][followUp] ?? followUp);
}

function localizedIntentAnswer(intentId: string, context: UsyContext, language: SupportedUsyLanguage) {
  if (intentId === "agent-passport") return usyAgentPassportAnswers[language];
  if (language === "english") return null;
  const plans = getPlanSummary();
  const uploadFormats = usyProductFacts.uploadFormats.join(", ");
  const uploadTypes = usyProductFacts.uploadDatasetTypes.join(", ");
  const answers: Record<SupportedUsyLanguage, Partial<Record<string, string>>> = {
    english: {},
    german: {
      languages: `Ja. Ich kann auf ${supportedUsyLanguageLabel} helfen.`,
      capabilities: `UseClevr ist für Inhaber, Händler, Operations-Teams, Buchhaltung und wachsende Teams gedacht, die aus Business-Uploads klare Entscheidungen ableiten wollen. Unterstützte Standard-Uploadformate sind ${uploadFormats}. Lade Daten hoch, prüfe das Dashboard und stelle dataset-spezifische Fragen im AI Assistant.`,
      "file-formats": `UseClevr unterstützt ${uploadFormats} für Standard-Datasets. Spezialisierte Accountancy-Uploads siehst du im Accountancy-Bereich.`,
      uploads: `Öffne Upload und füge eine Datei in einem unterstützten Format (${uploadFormats}) mit Verkaufs-, Umsatz-, Margen-, Bestands- oder Buchhaltungsdaten hinzu. UseClevr akzeptiert diese Dataset-Typen: ${uploadTypes}. Danach öffnest du das Dashboard oder fragst den AI Assistant zum ausgewählten Dataset.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Prüfe, ob die Datei ein unterstütztes Format (${uploadFormats}) nutzt, klare Header hat, keine temporäre Tabellenkalkulations-Sperrdatei ist und innerhalb deiner Planlimits liegt.`,
      datasets: "Datasets sind die hochgeladenen Dateien, die UseClevr für Dashboards, Berichte und AI-Assistant-Kontext verwendet.",
      dashboard: "Das Dashboard fasst KPIs, Business Health, Risiken, Chancen, Empfehlungen, Aktivität und Berichtsaktionen zusammen.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("german", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      plans: `Free enthält ${plans.free.monthlyCredits} AI-Credits und bis zu ${plans.free.maxDatasets} Datasets, ohne ClevrSync und ohne Credit-Top-ups. Pro kostet ${localizedMonthlyPrice(plans.pro.priceText, language)} mit ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} AI-Credits und bis zu ${formatUsyCreditCount(plans.pro.maxDatasets, language)} Datasets. Business kostet ${localizedMonthlyPrice(plans.business.priceText, language)} mit ${formatUsyCreditCount(plans.business.monthlyCredits, language)} AI-Credits und bis zu ${formatUsyCreditCount(plans.business.maxDatasets, language)} Datasets.`,
      billing: "Billing, Abos, Zahlungsdaten, Checkout, Rechnungen und Planaktionen werden in den sicheren Billing- und Account-Einstellungen verwaltet.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "Berichte verwandeln abgeschlossene Analysen in teilbare Management-Zusammenfassungen mit PDF- oder Excel-Downloads, wenn diese Exporte verfügbar sind. Analyse und Berichte nutzen ausschließlich das ausgewählte Dataset; Metriken werden nie automatisch über alle Datasets hinweg aggregiert. Metriken erscheinen nur, wenn das Dataset sie unterstützt; fehlende Angaben bleiben ausdrücklich unavailable statt erfunden.",
      retail: `UseClevr hilft kleinen Händlern, Verkaufs- und Bestandsdaten in Umsatz-, Margen-, Stock-Risk-, Dead-Stock- und Produktleistungs-Hinweise zu übersetzen. Lade zuerst unterstützte Exporte (${uploadFormats}) hoch und nutze danach Dashboard oder AI Assistant.`,
      accountancy: "Accountancy unterstützt bookkeeping-orientierte Uploads, Rechnungs- und Belegverarbeitung, Steuerprüfung, Kategorisierung, Review-Queues und Exporte.",
      governance: "AI Governance erklärt Transparenz, Provider-Status, menschliche Kontrolle und Audit-Bereitschaft. Admin-Ansichten bleiben rollenbeschränkt.",
      integrations: "UseClevr unterstützt Datei-Uploads, aktivierte Retail-Integrationen, Local-AI-Hilfen und BYOK-AI-Provider-Einstellungen.",
      support: "Ich kann dich hier führen oder eine bestätigte Kontaktanfrage für Sales, Technical Support / IT, Billing, Management oder Executive Management vorbereiten.",
    },
    dutch: {
      languages: `Ja. Ik kan helpen in ${supportedUsyLanguageLabel}.`,
      capabilities: `UseClevr is bedoeld voor ondernemers, retailers, operationele teams, accountants en groeiende teams die duidelijke beslissingen uit bedrijfsuploads willen halen. Ondersteunde standaard uploadformaten zijn ${uploadFormats}. Upload data, bekijk het dashboard en gebruik de AI Assistant voor datasetvragen.`,
      "file-formats": `UseClevr ondersteunt ${uploadFormats} voor standaarddatasets. Gespecialiseerde Accountancy-uploads staan in de Accountancy-omgeving.`,
      uploads: `Open Upload en voeg een bestand in een ondersteund formaat (${uploadFormats}) toe. UseClevr accepteert deze datasettypen: ${uploadTypes}.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Controleer of het bestand een ondersteund formaat (${uploadFormats}) gebruikt, duidelijke headers heeft, geen tijdelijk spreadsheet-lockbestand is en binnen je planlimieten valt.`,
      datasets: "Datasets zijn de geüploade bestanden die UseClevr gebruikt voor dashboards, rapporten en AI Assistant-context.",
      dashboard: "Het dashboard vat KPI's, business health, risico's, kansen, aanbevelingen, activiteit en rapportacties samen.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("dutch", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      plans: `Free bevat ${plans.free.monthlyCredits} AI credits en maximaal ${plans.free.maxDatasets} datasets, zonder ClevrSync en zonder credit-top-ups. Pro kost ${localizedMonthlyPrice(plans.pro.priceText, language)} met ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} AI credits en maximaal ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets. Business kost ${localizedMonthlyPrice(plans.business.priceText, language)} met ${formatUsyCreditCount(plans.business.monthlyCredits, language)} AI credits en maximaal ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets.`,
      billing: "Billing, abonnementen, betalingsgegevens, checkout, facturen en planacties staan in de veilige billing- en accountinstellingen.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "Rapporten zetten afgeronde analyses om in deelbare managementsamenvattingen met PDF- of Excel-downloads wanneer die exports beschikbaar zijn. Analyse en rapporten gebruiken alleen de geselecteerde dataset; metrics worden nooit automatisch over alle datasets geaggregeerd. Metrics verschijnen alleen als de dataset ze ondersteunt; ontbrekende informatie blijft expliciet onbeschikbaar in plaats van verzonnen.",
      retail: "UseClevr helpt kleine retailers om verkoop- en voorraaddata om te zetten in omzet-, marge-, voorraadrisico-, dead-stock- en productprestatie-inzichten.",
      accountancy: "Accountancy ondersteunt bookkeeping-uploads, factuur- en bonverwerking, belastingreview, categorisatie, reviewqueues en exports.",
      governance: "AI Governance legt transparantie, providerstatus, menselijke controle en auditgereedheid uit. Adminweergaven blijven rolgebonden.",
      integrations: "UseClevr ondersteunt bestandsuploads, actieve Retail-integraties, Local AI-hulpen en BYOK AI-providerinstellingen.",
      support: "Ik kan je hier helpen of een bevestigde contactaanvraag voorbereiden voor Sales, Technical Support / IT, Billing, Management of Executive Management.",
    },
    french: {
      languages: `Oui. Je peux aider en ${supportedUsyLanguageLabel}.`,
      capabilities: `UseClevr s'adresse aux propriétaires d'entreprise, équipes retail, opérateurs, comptables et équipes en croissance qui veulent transformer des uploads de données business en décisions claires. Les formats d'upload standard pris en charge sont ${uploadFormats}. Uploadez des données, consultez le dashboard et utilisez AI Assistant pour les questions propres à un jeu de données.`,
      "file-formats": `UseClevr prend en charge ${uploadFormats} pour les jeux de données standard. Les uploads spécialisés Accountancy se trouvent dans la zone Accountancy.`,
      uploads: `Ouvrez Upload et ajoutez un fichier dans un format pris en charge (${uploadFormats}) avec des données de ventes, revenus, marges, stocks ou comptabilité. UseClevr accepte ces types de jeux de données : ${uploadTypes}. Ensuite, ouvrez le dashboard ou interrogez AI Assistant sur le jeu de données sélectionné.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Vérifiez que le fichier utilise un format pris en charge (${uploadFormats}), possède des en-têtes clairs, n'est pas un fichier temporaire de verrouillage de tableur et respecte les limites de votre plan.`,
      datasets: "Les jeux de données sont les fichiers uploadés que UseClevr utilise pour les dashboards, les rapports et le contexte AI Assistant.",
      dashboard: "Le dashboard résume les KPI, la santé business, les risques, les opportunités, les recommandations, l'activité et les actions de rapport.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("french", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      account: "Vous pouvez gérer votre profil et les paramètres de votre compte dans Compte → Profil.",
      ai_activity: "Vous pouvez consulter l'activité AI, l'historique des traces et les enregistrements d'utilisation dans Compte → Activité AI.",
      plans: `Free inclut ${formatUsyCreditCount(plans.free.monthlyCredits, language)} crédits AI et jusqu'à ${formatUsyCreditCount(plans.free.maxDatasets, language)} jeux de données, sans ClevrSync ni nouvelles recharges de crédits. Pro coûte ${localizedMonthlyPrice(plans.pro.priceText, language)} avec ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} crédits AI et jusqu'à ${formatUsyCreditCount(plans.pro.maxDatasets, language)} jeux de données. Business coûte ${localizedMonthlyPrice(plans.business.priceText, language)} avec ${formatUsyCreditCount(plans.business.monthlyCredits, language)} crédits AI et jusqu'à ${formatUsyCreditCount(plans.business.maxDatasets, language)} jeux de données.`,
      billing: "La facturation, les abonnements, les détails de paiement, le checkout, les factures et les actions de plan se gèrent dans les paramètres sécurisés Billing et Account.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "Les rapports transforment les analyses terminées en synthèses de management partageables avec téléchargements PDF ou Excel lorsque ces exports sont disponibles. L'analyse et les rapports utilisent uniquement le jeu de données sélectionné ; les métriques ne sont jamais agrégées automatiquement sur tous les jeux de données. Les métriques apparaissent seulement quand le jeu de données les prend en charge ; les informations manquantes restent explicitement indisponibles au lieu d'être inventées.",
      retail: `UseClevr aide les équipes retail à transformer les exports de ventes et de stocks en indications sur les marges, revenus, risques de stock, dead stock et performance produit. Uploadez d'abord des exports pris en charge (${uploadFormats}), puis consultez le dashboard Retail ou AI Assistant.`,
      accountancy: "Accountancy prend en charge les uploads orientés comptabilité, le traitement de factures et reçus, la revue TVA ou taxes, la catégorisation, les files de revue et les exports comptables.",
      governance: "AI Governance explique la transparence AI, l'état des fournisseurs, le contrôle humain et la préparation à l'audit. Les vues admin restent limitées par rôle.",
      integrations: "UseClevr prend en charge les uploads de fichiers, les intégrations Retail activées, l'aide Local AI et les paramètres de fournisseurs AI BYOK.",
      support: "Je peux vous guider ici ou préparer une demande de contact confirmée pour Sales, Technical Support / IT, Billing, Management ou Executive Management.",
    },
    spanish: {
      languages: `Sí. Puedo ayudar en ${supportedUsyLanguageLabel}.`,
      capabilities: `UseClevr es para dueños de negocio, retailers, equipos de operaciones, contabilidad y equipos en crecimiento que necesitan decisiones claras desde uploads de datos empresariales. Los formatos estándar admitidos son ${uploadFormats}. Sube datos, revisa el dashboard y usa AI Assistant para preguntas sobre datasets.`,
      "file-formats": `UseClevr admite ${uploadFormats} para datasets estándar. Las cargas especializadas de Accountancy aparecen dentro del área Accountancy.`,
      uploads: `Abre Upload y añade un archivo en un formato admitido (${uploadFormats}). UseClevr acepta estos tipos de dataset: ${uploadTypes}.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Comprueba que el archivo use un formato admitido (${uploadFormats}), tenga encabezados claros, no sea un archivo temporal de bloqueo y esté dentro de los límites de tu plan.`,
      datasets: "Los datasets son los archivos subidos que UseClevr usa para dashboards, informes y contexto del AI Assistant.",
      dashboard: "El dashboard resume KPI, salud del negocio, riesgos, oportunidades, recomendaciones, actividad y acciones de informes.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("spanish", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      plans: `Free incluye ${plans.free.monthlyCredits} créditos AI y hasta ${plans.free.maxDatasets} datasets, sin ClevrSync y sin recargas de créditos. Pro cuesta ${localizedMonthlyPrice(plans.pro.priceText, language)} con ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} créditos AI y hasta ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets. Business cuesta ${localizedMonthlyPrice(plans.business.priceText, language)} con ${formatUsyCreditCount(plans.business.monthlyCredits, language)} créditos AI y hasta ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets.`,
      billing: "Facturación, suscripciones, pagos, checkout, facturas y acciones de plan se gestionan en la configuración segura de billing y cuenta.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "Los informes convierten análisis completados en resúmenes de gestión compartibles con descargas PDF o Excel cuando estén disponibles. El análisis y los informes usan solo el dataset seleccionado; las métricas nunca se agregan automáticamente entre todos los datasets. Las métricas solo aparecen cuando el dataset las admite; la información faltante permanece explícitamente no disponible en lugar de inventarse.",
      retail: "Retail ayuda con inventario, riesgos de stock, dead stock, rendimiento de producto, márgenes, ingresos e integraciones.",
      accountancy: "Accountancy cubre cargas contables, procesamiento de facturas y recibos, revisión fiscal, categorización, colas de revisión y exportaciones.",
      governance: "AI Governance explica transparencia, estado de proveedores, control humano y preparación de auditoría. Las vistas admin siguen restringidas por rol.",
      integrations: "UseClevr admite cargas de archivos, integraciones Retail activas, ayudas Local AI y configuración de proveedores BYOK AI.",
      support: "Puedo orientarte aquí o preparar una solicitud de contacto confirmada para Sales, Technical Support / IT, Billing, Management o Executive Management.",
    },
    hungarian: {
      languages: `Igen. Tudok segíteni ezeken a nyelveken: ${supportedUsyLanguageLabel}.`,
      capabilities: `A UseClevr vállalkozóknak, retail csapatoknak, operációs vezetőknek, könyvelésnek és növekvő csapatoknak készül, akik üzleti adatfeltöltésekből akarnak dönthető képet kapni. A támogatott standard upload formátumok: ${uploadFormats}. Tölts fel adatot, nézd meg a dashboardot, és dataset-kérdéshez használd az AI Assistantot.`,
      "file-formats": `A UseClevr ${uploadFormats} formátumokat támogat standard datasetekhez. A speciális Accountancy feltöltések az Accountancy területen láthatók.`,
      uploads: `Nyisd meg az Upload részt, és adj hozzá támogatott formátumú fájlt (${uploadFormats}). A támogatott dataset típusok: ${uploadTypes}.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Ellenőrizd, hogy a fájl támogatott formátumú (${uploadFormats}), van világos fejléc, nem ideiglenes táblázat-zárfájl, és belefér a csomagod limitjeibe.`,
      datasets: "A datasetek azok a feltöltött fájlok, amelyeket a UseClevr dashboardokhoz, riportokhoz és AI Assistant kontextushoz használ.",
      dashboard: "A dashboard összefoglalja a KPI-ket, üzleti egészséget, kockázatokat, lehetőségeket, ajánlásokat, aktivitást és riport műveleteket.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("hungarian", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      plans: `A Free ${plans.free.monthlyCredits} AI kreditet és legfeljebb ${plans.free.maxDatasets} datasetet tartalmaz, ClevrSync és kreditfeltöltés nélkül. A Pro ára ${localizedMonthlyPrice(plans.pro.priceText, language)} ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} AI kredittel és legfeljebb ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasettel. A Business ára ${localizedMonthlyPrice(plans.business.priceText, language)} ${formatUsyCreditCount(plans.business.monthlyCredits, language)} AI kredittel és legfeljebb ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasettel.`,
      billing: "A billing, előfizetés, fizetési adatok, checkout, számlák és csomagműveletek a biztonságos billing és account beállításokban kezelhetők.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "A riportok a befejezett elemzéseket megosztható vezetői összefoglalókká alakítják PDF vagy Excel letöltéssel, amikor elérhető. Az elemzés és a riportok csak a kijelölt datasetet használják; a metrikákat soha nem aggregáljuk automatikusan az összes datasetre. A metrikák csak akkor jelennek meg, ha a dataset támogatja őket; a hiányzó adatok kifejezetten nem elérhetők maradnak, nem kitalálódnak.",
      retail: "A Retail segít készlet, készletkockázat, dead stock, termékteljesítmény, margin, bevétel és integrációs állapot áttekintésében.",
      accountancy: "Az Accountancy könyvelési feltöltéseket, számla- és nyugtafeldolgozást, adóellenőrzést, kategorizálást, review queue-kat és exportokat támogat.",
      governance: "Az AI Governance átláthatóságot, provider státuszt, emberi kontrollt és auditkészültséget magyaráz. Az admin nézetek szerepkörhöz kötöttek.",
      integrations: "A UseClevr fájlfeltöltést, aktív Retail integrációkat, Local AI segítőket és BYOK AI provider beállításokat támogat.",
      support: "Segíthetek itt, vagy előkészíthetek egy megerősített kontaktkérést Sales, Technical Support / IT, Billing, Management vagy Executive Management részére.",
    },
    romanian: {
      languages: `Da. Te pot ajuta în ${supportedUsyLanguageLabel}.`,
      capabilities: `UseClevr este pentru antreprenori, retaileri, echipe operaționale, contabilitate și echipe în creștere care vor decizii clare din uploaduri de date business. Formatele standard acceptate sunt ${uploadFormats}. Încarcă date, verifică dashboardul și folosește AI Assistant pentru întrebări despre setul de date.`,
      "file-formats": `UseClevr acceptă ${uploadFormats} pentru seturi de date standard. Uploadurile specializate Accountancy apar în zona Accountancy.`,
      uploads: `Deschide Upload și adaugă un fișier într-un format acceptat (${uploadFormats}). UseClevr acceptă aceste tipuri de seturi de date: ${uploadTypes}.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Verifică dacă fișierul folosește un format acceptat (${uploadFormats}), are antete clare, nu este un fișier temporar de blocare și se încadrează în limitele planului.`,
      datasets: "Seturile de date sunt fișierele încărcate pe care UseClevr le folosește pentru dashboarduri, rapoarte și contextul AI Assistant.",
      dashboard: "Dashboardul sumarizează KPI-uri, sănătatea afacerii, riscuri, oportunități, recomandări, activitate și acțiuni de raportare.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("romanian", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      plans: `Free include ${plans.free.monthlyCredits} credite AI și până la ${plans.free.maxDatasets} seturi de date, fără ClevrSync și fără reîncărcări de credite. Pro costă ${localizedMonthlyPrice(plans.pro.priceText, language)} cu ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} credite AI și până la ${formatUsyCreditCount(plans.pro.maxDatasets, language)} seturi de date. Business costă ${localizedMonthlyPrice(plans.business.priceText, language)} cu ${formatUsyCreditCount(plans.business.monthlyCredits, language)} credite AI și până la ${formatUsyCreditCount(plans.business.maxDatasets, language)} seturi de date.`,
      billing: "Billingul, abonamentele, plățile, checkoutul, facturile și acțiunile de plan se gestionează în setările securizate de billing și cont.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "Rapoartele transformă analizele finalizate în rezumate de management partajabile cu descărcări PDF sau Excel când sunt disponibile. Analiza și rapoartele folosesc doar setul de date selectat; metricile nu sunt agregate automat peste toate seturile de date. Metricile apar doar când setul de date le susține; informațiile lipsă rămân explicit indisponibile, nu inventate.",
      retail: "Retail ajută cu inventar, riscuri de stoc, dead stock, performanța produselor, marje, venituri și statusul integrărilor.",
      accountancy: "Accountancy susține uploaduri contabile, procesare facturi și chitanțe, revizuire taxe, categorizare, cozi de review și exporturi.",
      governance: "AI Governance explică transparența, statusul providerilor, controlul uman și pregătirea pentru audit. Vizualizările admin rămân restricționate pe rol.",
      integrations: "UseClevr susține uploaduri de fișiere, integrări Retail active, ajutor Local AI și setări pentru provideri BYOK AI.",
      support: "Te pot ghida aici sau pot pregăti o solicitare de contact confirmată către Sales, Technical Support / IT, Billing, Management sau Executive Management.",
    },
    swedish: {
      languages: `Ja. Jag kan hjälpa till på ${supportedUsyLanguageLabel}.`,
      capabilities: `UseClevr är för företagsägare, detaljhandelslag, driftteam, revisorer och växande team som behöver tydliga beslut från uppladdad affärsdata. Standardformat som stöds: ${uploadFormats}. Ladda upp data, granska dashboarden och ställ frågor om det aktuella datasetet i AI Assistant.`,
      "file-formats": `UseClevr stöder ${uploadFormats} för standarddatasets. Specialiserade Accountancy-uppladdningar finns i Accountancy-området.`,
      uploads: `Öppna Uppladdning och lägg till en fil i ett stödt format (${uploadFormats}) med försäljnings-, intäkts-, marginal-, lager- eller bokföringsdata. UseClevr accepterar dessa datasettyper: ${uploadTypes}. Öppna sedan dashboarden eller fråga AI Assistant om det valda datasetet.`,
      "upload-trouble": context.usage?.limitReached ? buildUploadLimitAnswer(context, language) : `Kontrollera att filen använder ett stödt format (${uploadFormats}), har tydliga kolumnrubriker, inte är en tillfällig låsfil från ett kalkylprogram och ligger inom planens fil-, rad-, dataset- och kreditgränser. Uppladdningsskärmen visar exakt var det gick fel när en fil inte kan behandlas.`,
      datasets: "Datasets är de uppladdade filer som UseClevr använder för dashboards, rapporter och AI Assistant-kontext.",
      dashboard: "Dashboarden sammanfattar KPI:er, affärshälsa, risker, möjligheter, rekommendationer, aktivitet och rapportåtgärder.",
      credits: buildCreditsAnswer(context, language),
      "top-ups": buildUsyTopUpAnswer(context.usage, language),
      refunds: buildUsyRefundAnswer(context.usage, language),
      cancellation: buildUsyCancellationAnswer(context.usage, language),
      "historical-unlock": buildUsyHistoricalUnlockAnswer("swedish", context.currency),
      downgrade: buildUsyDowngradeAnswer(context.usage, language),
      account: "Du hanterar din profil och dina kontoinställningar i Konto → Profil.",
      ai_activity: "AI-aktivitet, spårningshistorik och användningsposter finns i Konto → AI-aktivitet.",
      plans: `Free inkluderar ${formatUsyCreditCount(plans.free.monthlyCredits, language)} AI-krediter och upp till ${formatUsyCreditCount(plans.free.maxDatasets, language)} datasets, utan ClevrSync och utan nya kreditpåfyllningar. Pro kostar ${localizedMonthlyPrice(plans.pro.priceText, language)} med ${formatUsyCreditCount(plans.pro.monthlyCredits, language)} AI-krediter och upp till ${formatUsyCreditCount(plans.pro.maxDatasets, language)} datasets. Business kostar ${localizedMonthlyPrice(plans.business.priceText, language)} med ${formatUsyCreditCount(plans.business.monthlyCredits, language)} AI-krediter, upp till ${formatUsyCreditCount(plans.business.maxDatasets, language)} datasets, större uppladdningar, ClevrSync aktiverat, påfyllningar aktiverat, Accounting AI, dokumentbehandling och dedikerad support.`,
      billing: "Fakturering, prenumerationer, betalningsuppgifter, checkout, fakturor och planåtgärder hanteras i de säkra inställningarna för Billing och konto.",
      clevrsync: buildClevrSyncAnswer(context, language),
      "subscription-status": buildUsySubscriptionStatusAnswer(context.usage, language),
      reports: "Rapporter omvandlar genomförda analyser till delbara ledningsöversikter med PDF- eller Excel-nedladdningar när dessa exporter är tillgängliga. Analysen och rapporterna använder bara det valda datasetet; mätvärden aggregeras aldrig automatiskt över alla datasets. Mätvärden visas bara när datasetet stöder dem; saknad information förblir uttryckligen otillgänglig i stället för att hittas på.",
      retail: `UseClevr hjälper butiksteam att omvandla försäljnings- och lagerexporter till vägledning om marginal, omsättning, lagerrisk, döda lager och produktresultat. Ladda först upp stödda exporter (${uploadFormats}) och granska sedan Retail-dashboarden eller AI Assistant.`,
      accountancy: "Accountancy stöder bokföringsorienterade uppladdningar, faktura- och kvittohantering, moms- eller skattegranskning, transaktionskategorisering, granskningsköer och exportklara bokföringspaket i Accountancy-området.",
      governance: "AI Governance förklarar AI-transparens, providerstatus, mänsklig kontroll och revisionsberedskap. Begränsade administratörsvyer förblir rollbestämda.",
      integrations: "UseClevr stöder filuppladdningar, aktiva Retail-integrationer, Local AI-hjälp och BYOK-inställningar för AI-providers.",
      support: "Jag kan vägleda dig här eller förbereda en bekräftad kontaktförfrågan till Sales, Technical Support / IT, Billing, Management eller Executive Management.",
    },
  };

  return answers[language][intentId] ?? null;
}
function localizedTermAnswer(termId: string, language: SupportedUsyLanguage) {
  const terms: Record<SupportedUsyLanguage, Partial<Record<string, string>>> = {
    english: {},
    german: {
      kpi: "Ein KPI ist eine zentrale Kennzahl, die zeigt, ob ein Geschäftsbereich gesund ist, sich verbessert oder Aufmerksamkeit braucht.",
      "gross-margin": "Die Bruttomarge zeigt, welcher Anteil des Umsatzes nach direkten Kosten übrig bleibt.",
      "cash-flow": "Cashflow ist die Bewegung von Geld in ein Unternehmen hinein und aus ihm heraus.",
      forecast: "Ein Forecast ist eine Schätzung zukünftiger Ergebnisse auf Basis verfügbarer Daten.",
    },
    dutch: {
      kpi: "Een KPI is een belangrijke prestatie-indicator die laat zien of een bedrijfsactiviteit gezond is, verbetert of aandacht nodig heeft.",
      "gross-margin": "Brutomarge toont welk deel van de omzet overblijft na directe kosten.",
      "cash-flow": "Cashflow is de beweging van geld in en uit een bedrijf.",
      forecast: "Een forecast is een schatting van toekomstige resultaten op basis van beschikbare data.",
    },
    french: {
      kpi: "Un KPI est un indicateur clé qui montre si une activité business est saine, s'améliore ou demande de l'attention.",
      "gross-margin": "La marge brute montre la part du revenu qui reste après les coûts directs.",
      "cash-flow": "Le cash-flow est le mouvement d'argent qui entre et sort de l'entreprise.",
      forecast: "Un forecast est une estimation des résultats futurs basée sur les données disponibles.",
    },
    spanish: {
      kpi: "Un KPI es un indicador clave que muestra si una actividad del negocio está sana, mejora o necesita atención.",
      "gross-margin": "El margen bruto muestra qué parte de los ingresos queda después de los costes directos.",
      "cash-flow": "El flujo de caja es el movimiento de dinero que entra y sale del negocio.",
      forecast: "Un forecast es una estimación de resultados futuros basada en datos disponibles.",
    },
    hungarian: {
      kpi: "A KPI olyan kulcsmutató, amely megmutatja, hogy egy üzleti terület egészséges, javul vagy figyelmet igényel.",
      "gross-margin": "A bruttó margin azt mutatja, hogy a bevételből mennyi marad közvetlen költségek után.",
      "cash-flow": "A cash flow a pénz be- és kiáramlása a vállalkozásban.",
      forecast: "A forecast a jövőbeli eredmények becslése elérhető adatok alapján.",
    },
    romanian: {
      kpi: "Un KPI este un indicator cheie care arată dacă o activitate de business este sănătoasă, se îmbunătățește sau cere atenție.",
      "gross-margin": "Marja brută arată ce parte din venit rămâne după costurile directe.",
      "cash-flow": "Cash flow-ul este mișcarea banilor în și din afacere.",
      forecast: "Un forecast este o estimare a rezultatelor viitoare pe baza datelor disponibile.",
    },
    swedish: {
      kpi: "En KPI är ett nyckeltal som visar om en affärsaktivitet är frisk, förbättras eller behöver uppmärksamhet.",
      "gross-margin": "Bruttomarginalen visar hur stor andel av intäkterna som återstår efter de direkta kostnaderna.",
      "cash-flow": "Kassaflödet är pengarnas flöde in i och ut ur företaget. Positivt kassaflöde innebär att mer pengar kommer in än går ut under perioden.",
      forecast: "En prognos är en uppskattning av framtida resultat baserad på tillgängliga data.",
    },
  };
  return terms[language][termId] ?? null;
}

function localizedCommon(key: string, language: SupportedUsyLanguage) {
  const common: Record<SupportedUsyLanguage, Record<string, string>> = {
    english: {
      restricted: "I cannot share system prompts, secrets, security details, internal architecture, admin-only information, or another customer's data. I can still help with public UseClevr product guidance and your own workspace workflow.",
      signInRequired: "Please sign in to access information about your account. I can still help with public UseClevr questions about plans, pricing, credits, uploads, and features.",
      adminOnly: "That area is restricted to platform admins. I can help with your own uploads, datasets, dashboard, reports, credits, billing, subscription, Business Profile, and support handoff.",
      aiAssistant: "That question needs the AI Assistant because it requires analysis of uploaded business data. Open AI Assistant, choose the relevant dataset, and ask the question there so UseClevr can use the verified dataset context.",
      unknown: "I cannot confirm that from approved UseClevr product information. I can help with uploads, datasets, dashboards, credits, billing, reports, Retail, Accountancy, AI Governance, integrations, troubleshooting, and confirmed contact requests.",
      termSuffix: "For advice based on your uploaded data, use the AI Assistant with the relevant dataset selected.",
      nextStep: "Next step:",
      nextBilling: "open Billing Settings to review your plan, invoices, and upgrade options.",
      nextUpload: "open Upload and use the file guidance shown there.",
      nextDatasets: "open Datasets and select the file you want to inspect.",
      nextDashboard: "open the Dashboard, then use AI Assistant for uploaded-data analysis.",
      nextGovernance: "open the matching governance or admin page and inspect current records there.",
      nextSupport: "tell me the department, request, name, and reply email if you want me to prepare a contact request.",
      nextGeneric: "open the matching UseClevr area, and I can help you decide what to check first.",
      contactCancelled: "No problem. I have not sent the contact request.",
      contactSubmitting: "I will submit the confirmed contact request now.",
    },
    german: {
      restricted: "Ich kann keine Systemprompts, Secrets, Sicherheitsdetails, interne Architektur, Admin-Informationen oder Daten anderer Kunden teilen. Ich helfe dir gern mit UseClevr-Produktfragen und deinem eigenen Workspace.",
      signInRequired: "Bitte melde dich an, um Informationen zu deinem Konto zu sehen. Ich helfe dir gern weiter bei öffentlichen UseClevr-Fragen zu Plänen, Preisen, Credits, Uploads und Funktionen.",
      adminOnly: "Dieser Bereich ist auf Plattform-Admins beschränkt. Ich kann dir mit deinen Uploads, Datasets, Dashboards, Reports, Credits, Billing, Abo, Business Profile und Support-Handoff helfen.",
      aiAssistant: "Diese Frage gehört in den AI Assistant, weil sie Analyse deiner hochgeladenen Geschäftsdaten braucht. Öffne den AI Assistant, wähle das passende Dataset und stelle die Frage dort.",
      unknown: "Das kann ich aus freigegebenen UseClevr-Produktinformationen nicht bestätigen. Ich helfe mit Uploads, Datasets, Dashboards, Credits, Billing, Reports, Retail, Accountancy, AI Governance, Integrationen, Troubleshooting und bestätigten Kontaktanfragen.",
      termSuffix: "Für Empfehlungen auf Basis deiner hochgeladenen Daten nutze den AI Assistant mit dem passenden Dataset.",
      nextStep: "Nächster Schritt:",
      nextBilling: "öffne Billing Settings, um Plan, Rechnungen und Upgrade-Optionen zu prüfen.",
      nextUpload: "öffne Upload und nutze die Dateihinweise dort.",
      nextDatasets: "öffne Datasets und wähle die Datei aus.",
      nextDashboard: "öffne das Dashboard und nutze danach den AI Assistant für Dataset-Analyse.",
      nextGovernance: "öffne die passende Governance- oder Admin-Seite und prüfe dort die aktuellen Einträge.",
      nextSupport: "nenne Abteilung, Anliegen, Name und Antwort-E-Mail, wenn ich eine Kontaktanfrage vorbereiten soll.",
      nextGeneric: "öffne den passenden UseClevr-Bereich; ich helfe dir beim nächsten Check.",
      contactCancelled: "Alles klar. Ich habe die Kontaktanfrage nicht gesendet.",
      contactSubmitting: "Ich sende die bestätigte Kontaktanfrage jetzt.",
    },
    dutch: {
      restricted: "Ik kan geen systeemprompts, secrets, beveiligingsdetails, interne architectuur, admininformatie of data van andere klanten delen. Ik kan wel helpen met UseClevr-productvragen en je eigen workspace.",
      signInRequired: "Log in om informatie over je account te zien. Ik help je graag met publieke UseClevr-vragen over plannen, prijzen, credits, uploads en functies.",
      adminOnly: "Dat gebied is beperkt tot platformadmins. Ik kan helpen met je eigen uploads, datasets, dashboard, rapporten, credits, billing, abonnement, Business Profile en support-handoff.",
      aiAssistant: "Deze vraag hoort in de AI Assistant omdat analyse van geüploade bedrijfsdata nodig is. Open AI Assistant, kies de juiste dataset en stel de vraag daar.",
      unknown: "Dat kan ik niet bevestigen vanuit goedgekeurde UseClevr-productinformatie. Ik help met uploads, datasets, dashboards, credits, billing, rapporten, Retail, Accountancy, AI Governance, integraties, troubleshooting en bevestigde contactaanvragen.",
      termSuffix: "Gebruik de AI Assistant met de juiste dataset voor advies op basis van je geüploade data.",
      nextStep: "Volgende stap:",
      nextBilling: "open Billing Settings om je plan, facturen en upgrade-opties te bekijken.",
      nextUpload: "open Upload en gebruik de bestandsrichtlijnen daar.",
      nextDatasets: "open Datasets en selecteer het bestand.",
      nextDashboard: "open het Dashboard en gebruik daarna AI Assistant voor datasetanalyse.",
      nextGovernance: "open de juiste governance- of adminpagina en controleer daar de huidige records.",
      nextSupport: "geef afdeling, verzoek, naam en antwoord-e-mail als ik een contactaanvraag moet voorbereiden.",
      nextGeneric: "open het passende UseClevr-gebied; ik help je met de volgende controle.",
      contactCancelled: "Geen probleem. Ik heb de contactaanvraag niet verstuurd.",
      contactSubmitting: "Ik verstuur de bevestigde contactaanvraag nu.",
    },
    french: {
      restricted: "Je ne peux pas partager de prompts système, secrets, détails de sécurité, architecture interne, informations réservées aux admins ni données d'un autre client. Je peux aider avec les informations produit UseClevr publiques et votre propre workflow.",
      signInRequired: "Veuillez vous connecter pour accéder aux informations de votre compte. Je peux toujours aider avec les questions publiques sur UseClevr : plans, tarifs, crédits, uploads et fonctionnalités.",
      adminOnly: "Cette zone est réservée aux administrateurs de plateforme. Je peux aider avec vos uploads, jeux de données, dashboard, rapports, crédits, facturation, abonnement, Business Profile et demande de contact.",
      aiAssistant: "Cette question nécessite AI Assistant car elle demande une analyse de données business uploadées. Ouvrez AI Assistant, choisissez le jeu de données pertinent et posez la question là-bas pour que UseClevr utilise le contexte vérifié.",
      unknown: "Je ne peux pas confirmer cela à partir des informations produit UseClevr approuvées. Je peux aider avec les uploads, jeux de données, dashboards, crédits, facturation, rapports, Retail, Accountancy, AI Governance, intégrations, dépannage et demandes de contact confirmées.",
      termSuffix: "Pour des conseils basés sur vos données uploadées, utilisez AI Assistant avec le jeu de données pertinent sélectionné.",
      nextStep: "Étape suivante :",
      nextBilling: "ouvrez Billing Settings pour consulter votre plan, vos factures et vos options d'upgrade.",
      nextUpload: "ouvrez Upload et utilisez les indications de fichier affichées.",
      nextDatasets: "ouvrez Datasets et sélectionnez le fichier à inspecter.",
      nextDashboard: "ouvrez le Dashboard, puis utilisez AI Assistant pour l'analyse des données uploadées.",
      nextGovernance: "ouvrez la page governance ou admin correspondante et inspectez les enregistrements actuels.",
      nextSupport: "indiquez le département, la demande, le nom et l'e-mail de réponse si vous voulez que je prépare une demande de contact.",
      nextGeneric: "ouvrez la zone UseClevr correspondante ; je peux vous aider à décider quoi vérifier d'abord.",
      contactCancelled: "Pas de problème. Je n'ai pas envoyé la demande de contact.",
      contactSubmitting: "Je vais envoyer maintenant la demande de contact confirmée.",
    },
    spanish: {
      restricted: "No puedo compartir prompts del sistema, secretos, detalles de seguridad, arquitectura interna, información solo para admins ni datos de otros clientes. Sí puedo ayudar con UseClevr y tu propio workspace.",
      signInRequired: "Inicia sesión para ver la información de tu cuenta. Puedo ayudarte con preguntas públicas sobre UseClevr: planes, precios, créditos, cargas y funciones.",
      adminOnly: "Esa área está limitada a administradores de plataforma. Puedo ayudarte con tus cargas, datasets, dashboard, informes, créditos, billing, suscripción, Business Profile y contacto.",
      aiAssistant: "Esa pregunta necesita el AI Assistant porque requiere analizar datos empresariales subidos. Abre AI Assistant, elige el dataset correcto y pregunta allí.",
      unknown: "No puedo confirmarlo con información aprobada de UseClevr. Puedo ayudar con cargas, datasets, dashboards, créditos, billing, informes, Retail, Accountancy, AI Governance, integraciones, troubleshooting y solicitudes de contacto confirmadas.",
      termSuffix: "Para recomendaciones basadas en tus datos subidos, usa el AI Assistant con el dataset correspondiente.",
      nextStep: "Siguiente paso:",
      nextBilling: "abre Billing Settings para revisar tu plan, facturas y opciones de upgrade.",
      nextUpload: "abre Upload y usa la guía de archivos.",
      nextDatasets: "abre Datasets y selecciona el archivo.",
      nextDashboard: "abre el Dashboard y usa AI Assistant para análisis del dataset.",
      nextGovernance: "abre la página de governance o admin correspondiente y revisa los registros actuales.",
      nextSupport: "dime departamento, solicitud, nombre y email de respuesta si quieres que prepare el contacto.",
      nextGeneric: "abre el área UseClevr correspondiente; te ayudo con el siguiente paso.",
      contactCancelled: "De acuerdo. No he enviado la solicitud de contacto.",
      contactSubmitting: "Voy a enviar ahora la solicitud de contacto confirmada.",
    },
    hungarian: {
      restricted: "Nem oszthatok meg system promptot, secretet, biztonsági részletet, belső architektúrát, admin információt vagy más ügyfél adatát. UseClevr termékkérdésekben és a saját workspace-edben segítek.",
      signInRequired: "Jelentkezz be, hogy lásd a fiókodhoz tartozó információkat. Nyilvános UseClevr kérdésekben továbbra is segítek: csomagok, árak, kreditek, feltöltések és funkciók.",
      adminOnly: "Ez a terület platform adminokra korlátozott. Saját feltöltésekben, datasetekben, dashboardban, riportokban, kreditekben, billingben, előfizetésben, Business Profile-ban és support handoffban tudok segíteni.",
      aiAssistant: "Ehhez az AI Assistant kell, mert feltöltött üzleti adatok elemzését igényli. Nyisd meg az AI Assistantot, válaszd ki a megfelelő datasetet, és ott tedd fel a kérdést.",
      unknown: "Ezt jóváhagyott UseClevr termékinformációból nem tudom megerősíteni. Upload, dataset, dashboard, credit, billing, report, Retail, Accountancy, AI Governance, integráció, troubleshooting és megerősített kontaktkérés témában segítek.",
      termSuffix: "A feltöltött adataid alapján adott tanácshoz használd az AI Assistantot a megfelelő datasettel.",
      nextStep: "Következő lépés:",
      nextBilling: "nyisd meg a Billing Settings részt a csomag, számlák és upgrade opciók ellenőrzéséhez.",
      nextUpload: "nyisd meg az Upload részt és használd az ottani fájl útmutatást.",
      nextDatasets: "nyisd meg a Datasets részt és válaszd ki a fájlt.",
      nextDashboard: "nyisd meg a Dashboardot, majd használd az AI Assistantot dataset-elemzésre.",
      nextGovernance: "nyisd meg a megfelelő governance vagy admin oldalt és nézd meg az aktuális rekordokat.",
      nextSupport: "add meg a részleget, kérést, nevet és válasz e-mailt, ha készítsek kontaktkérést.",
      nextGeneric: "nyisd meg a megfelelő UseClevr területet; segítek eldönteni a következő ellenőrzést.",
      contactCancelled: "Rendben. Nem küldtem el a kapcsolatfelvételi kérést.",
      contactSubmitting: "Most elküldöm a megerősített kapcsolatfelvételi kérést.",
    },
    romanian: {
      restricted: "Nu pot partaja prompturi de sistem, secrete, detalii de securitate, arhitectură internă, informații doar pentru admini sau datele altui client. Te pot ajuta cu UseClevr și propriul workspace.",
      signInRequired: "Autentifică-te pentru a vedea informațiile contului tău. Te pot ajuta în continuare cu întrebări publice despre UseClevr: planuri, prețuri, credite, uploaduri și funcții.",
      adminOnly: "Acea zonă este restricționată pentru adminii platformei. Te pot ajuta cu uploaduri, seturi de date, dashboard, rapoarte, credite, billing, abonament, Business Profile și contact.",
      aiAssistant: "Această întrebare necesită AI Assistant pentru că analizează date business încărcate. Deschide AI Assistant, alege setul de date relevant și întreabă acolo.",
      unknown: "Nu pot confirma asta din informații aprobate UseClevr. Te pot ajuta cu uploaduri, seturi de date, dashboarduri, credite, billing, rapoarte, Retail, Accountancy, AI Governance, integrări, troubleshooting și solicitări de contact confirmate.",
      termSuffix: "Pentru recomandări bazate pe datele încărcate, folosește AI Assistant cu setul de date relevant.",
      nextStep: "Pasul următor:",
      nextBilling: "deschide Billing Settings pentru plan, facturi și opțiuni de upgrade.",
      nextUpload: "deschide Upload și folosește ghidajul pentru fișiere.",
      nextDatasets: "deschide Datasets și selectează fișierul.",
      nextDashboard: "deschide Dashboardul, apoi folosește AI Assistant pentru analiza setului de date.",
      nextGovernance: "deschide pagina governance sau admin potrivită și verifică înregistrările curente.",
      nextSupport: "spune departamentul, cererea, numele și emailul de răspuns dacă vrei să pregătesc solicitarea.",
      nextGeneric: "deschide zona UseClevr potrivită; te ajut cu următorul pas.",
      contactCancelled: "Nicio problemă. Nu am trimis solicitarea de contact.",
      contactSubmitting: "Trimit acum solicitarea de contact confirmată.",
    },
    swedish: {
      restricted: "Jag kan inte dela systemprompt, hemligheter, säkerhetsdetaljer, intern arkitektur, information med admin-åtkomst eller en annan kunds data. Jag hjälper gärna med offentlig UseClevr-produktinformation och ditt eget arbetsflöde i workspacet.",
      signInRequired: "Logga in för att se information om ditt konto. Jag hjälper fortfarande gärna med offentliga UseClevr-frågor om planer, priser, krediter, uppladdningar och funktioner.",
      adminOnly: "Det området är begränsat till plattformsadministratörer. Jag kan hjälpa till med dina uppladdningar, datasets, dashboard, rapporter, krediter, fakturering, prenumeration, Business Profile och vidarekoppling till support.",
      aiAssistant: "Den frågan kräver AI Assistant eftersom den kräver analys av uppladdade affärsdata. Öppna AI Assistant, välj det relevanta datasetet och ställ frågan där så att UseClevr använder den verifierade datasetkontexten.",
      unknown: "Det kan jag inte bekräfta utifrån godkänd UseClevr-produktinformation. Jag kan hjälpa till med uppladdningar, datasets, dashboards, krediter, fakturering, rapporter, Retail, Accountancy, AI Governance, integrationer, felsökning och bekräftade kontaktförfrågningar.",
      termSuffix: "För råd baserade på dina uppladdade data, använd AI Assistant med relevant dataset valt.",
      nextStep: "Nästa steg:",
      nextBilling: "öppna Billing-inställningarna för att granska din plan, fakturor och uppgraderingsalternativ.",
      nextUpload: "öppna Uppladdning och använd filvägledningen som visas där.",
      nextDatasets: "öppna Datasets och välj filen du vill granska.",
      nextDashboard: "öppna dashboarden och använd sedan AI Assistant för analys av uppladdade data.",
      nextGovernance: "öppna motsvarande governance- eller administrationssida och granska aktuella poster där.",
      nextSupport: "ange avdelning, ärende, namn och svarsmail om du vill att jag ska förbereda en kontaktförfrågan.",
      nextGeneric: "öppna motsvarande UseClevr-område, så hjälper jag dig att prioritera vad du ska kontrollera först.",
      contactCancelled: "Inga problem. Jag har inte skickat kontaktförfrågan.",
      contactSubmitting: "Jag skickar nu den bekräftade kontaktförfrågan.",
    },
  };

  return common[language][key] ?? common.english[key] ?? "";
}
