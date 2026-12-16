// /llms.txt — plain-text summary for AI assistants (llmstxt.org). Built from
// the same data as the pages, so prices and answers always match the site.
import type { APIRoute } from "astro";
import { site, tours } from "../data/site";
import { faqGroups, faqUpdated } from "../data/faq";

const origin = "https://cleartouchtourism.com";

export const GET: APIRoute = () => {
  const out = [
    `# ${site.fullName}`,
    "",
    "> Tour operator and photography and video studio based in Doha, Qatar. Desert safaris, Doha city tours, dhow cruises and Banana Island day trips, plus event, wedding, portrait and brand photography and film.",
    "",
    `- Phone and WhatsApp: ${site.phone}`,
    `- Second phone: ${site.phone2}`,
    `- Email: ${site.email}`,
    `- Location: ${site.location} (serves all of Qatar)`,
    `- Last updated: ${faqUpdated.iso}`,
    "",
    "## Tours and prices",
    "",
    ...tours.flatMap((t) => [
      `### [${t.name}](${origin}/tours/${t.slug})`,
      "",
      t.overview,
      "",
      `- Duration: ${t.duration}`,
      ...t.rates.map((r) => `- ${r.label}: ${r.price} (${r.unit})`),
      "",
    ]),
    "## Pages",
    "",
    `- [Tours](${origin}/tours): all tours with a comparison table`,
    `- [Photography and video](${origin}/photography): services, how it works and studio policies`,
    `- [Portfolio](${origin}/portfolio): recent photography`,
    `- [FAQ](${origin}/faq): prices, booking, payment, cancellation, visas and transfers`,
    `- [About](${origin}/about)`,
    `- [Contact](${origin}/contact)`,
    `- [Terms of service](${origin}/terms-of-service)`,
    "",
    ...faqGroups.flatMap((g) => [
      `## FAQ: ${g.title}`,
      "",
      ...g.items.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    ]),
  ];
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
