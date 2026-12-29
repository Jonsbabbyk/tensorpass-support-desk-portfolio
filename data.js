const SUPPORT_DATA = {
  sources: {
    help: "https://tensorpass.app/help",
    providers: "https://tensorpass.app/docs/providers",
    docs: "https://tensorpass.app/docs",
    status: "https://tensorpass.app/status",
    download: "https://tensorpass.app/download"
  },
  cases: [
    {
      id:"TP-001", channel:"Email", audience:"User", topic:"Platforms", priority:"Normal",
      subject:"Can I use this on my phone?",
      message:"I use an iPhone. Is AI Wallet only a browser extension, or can I use it on my phone?",
      reply:"Hi,\n\nYes. TensorPass includes AI Wallet in its iPhone and iPad app. The download page links to the available stores for each device. You can find the iOS option here: https://tensorpass.app/download\n\nIf you need help finding the app, let us know.\n\nBest,\nTensorPass Support",
      source:"help"
    },
    {
      id:"TP-002", channel:"Email", audience:"User", topic:"Usage & plans", priority:"Normal",
      subject:"Who pays for answers?",
      message:"If I use a site with AI Connect, will the site pay for my answers?",
      reply:"Hi,\n\nAnswers use the AI account you select in the wallet. Your provider applies the plan limits or bills the owner of the API key, just as it does in its own app. The help page explains the available options: https://tensorpass.app/help\n\nBest,\nTensorPass Support",
      source:"help"
    },
    {
      id:"TP-003", channel:"Problem report", audience:"User", topic:"Providers", priority:"Normal",
      subject:"Where is the provider list?",
      message:"I want to know whether Gemini is supported and how it works with my plan.",
      reply:"Hi,\n\nGemini is listed among the supported accounts. The providers page has an entry for each account, including how it connects and how usage is paid for. Start here: https://tensorpass.app/docs/providers\n\nIf you share which Gemini account type you mean, we can point you to the matching entry. Please leave out private account details.\n\nBest,\nTensorPass Support",
      source:"providers"
    },
    {
      id:"TP-004", channel:"Email", audience:"Site owner", topic:"Integration", priority:"Normal",
      subject:"Which quickstart should I use?",
      message:"My site is built with React. Where should I start with AI Connect?",
      reply:"Hi,\n\nThe React quickstart is the best starting point for your site: https://tensorpass.app/docs/quickstart/react\n\nThe docs also explain how AI Connect fits into a site and link to other framework quickstarts. If you get stuck, tell us which step you reached and what you expected to see.\n\nBest,\nTensorPass Support",
      source:"docs"
    },
    {
      id:"TP-005", channel:"Store review", audience:"User", topic:"Availability", priority:"Normal",
      subject:"The site says the service is unavailable",
      message:"The AI page says unavailable today. Where can I check what is happening?",
      reply:"Hi, thanks for letting us know. You can check TensorPass service updates at https://tensorpass.app/status. If the message comes from your AI provider, its own status page may also help. If it continues, please write to hello@tensorpass.app with the message and approximate time. We’ll take a look.",
      source:"status"
    }
  ],
  articles: [
    {title:"Using AI Wallet on a phone", topic:"Platforms", body:"TensorPass includes AI Wallet in its iPhone, iPad and Android app. Use the download page to find the store link for your device.", source:"download"},
    {title:"Who pays for an answer?", topic:"Usage & plans", body:"The selected AI account supplies the plan or credits. An API key is billed to its owner. Free accounts have the limits set by their provider.", source:"help"},
    {title:"Find a supported provider", topic:"Providers", body:"The providers guide lists supported accounts, how each connects and how it is paid for. Check the entry for the specific account type.", source:"providers"},
    {title:"Choose an AI Connect quickstart", topic:"Integration", body:"AI Connect has quickstarts for React, Next.js, plain JavaScript, Vue, Svelte, Shopify and WordPress. Choose the guide matching your site’s framework.", source:"docs"},
    {title:"Check service availability", topic:"Availability", body:"Check the TensorPass status page for service updates. If a message comes from an AI provider, consult that provider’s status page as well.", source:"status"}
  ],
  // Fictional monthly sample, separate from any real TensorPass analytics.
  monthly: [
    {topic:"Platforms",count:8},{topic:"Usage & plans",count:12},
    {topic:"Providers",count:9},{topic:"Integration",count:6},{topic:"Availability",count:5}
  ]
};
if (typeof module !== "undefined" && module.exports) module.exports = SUPPORT_DATA;
