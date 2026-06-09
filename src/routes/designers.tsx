import { createFileRoute, Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { SiteNav, SiteFooter } from "@/components/site-chrome";
import { HabittMark } from "@/components/habitt-mark";
import { CmsImage } from "@/components/cms-image";
import { listPublicDesigners } from "@/lib/cms.functions";

const DESIGNERS_URL = "https://habittdesign.com.br/designers";
const DESIGNERS_DESC =
  "Conheça os designers e estúdios que compõem a curadoria da HABITT, um estúdio curatorial dedicado ao mobiliário assinado brasileiro.";
const DESIGNERS_OG_DESC =
  "Autores que traduzem matéria, design e permanência em peças de mobiliário contemporâneo brasileiro.";

export const Route = createFileRoute("/designers")({
  loader: async () => {
    const designers = await listPublicDesigners();
    return { designers };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: "Designers | HABITT" },
      { name: "description", content: DESIGNERS_DESC },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Designers | HABITT" },
      { property: "og:description", content: DESIGNERS_OG_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: DESIGNERS_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Designers | HABITT" },
      { name: "twitter:description", content: DESIGNERS_OG_DESC },
    ],
    links: [{ rel: "canonical", href: DESIGNERS_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Designers | HABITT",
          description: DESIGNERS_DESC,
          url: DESIGNERS_URL,
          isPartOf: {
            "@type": "WebSite",
            name: "HABITT",
            url: "https://habittdesign.com.br",
          },
          hasPart: ((loaderData?.designers ?? []) as Array<{ name: string; slug: string; short: string | null }>).map((d) => ({
            "@type": "Person",
            name: d.name,
            url: `https://habittdesign.com.br/designers/${d.slug}`,
            description: d.short ?? undefined,
          })),
        }),
      },
    ],
  }),
  errorComponent: ({ reset }) => (
    <main className="bg-paper px-6 pt-40 text-center">
      <p className="text-[11px] uppercase tracking-jn-sm text-ink-soft">
        Não foi possível carregar os designers.
      </p>
      <button
        onClick={reset}
        className="mt-8 border border-ink px-8 py-3 text-[11px] uppercase tracking-jn-sm text-ink"
      >
        Tentar novamente
      </button>
    </main>
  ),
  notFoundComponent: () => (
    <main className="bg-paper px-6 pt-40 text-center">
      <p className="text-[11px] uppercase tracking-jn-sm text-ink-soft">404</p>
    </main>
  ),
  component: DesignersPage,
});

type DesignerRow = Awaited<ReturnType<typeof listPublicDesigners>>[number];

const DESIGNER_LABELS: Record<string, string> = {
  "ye-design": "ESTÚDIO",
  "azo-collab": "COLETIVO",
  "leo-ferreiro": "DESIGNER",
  "norling-design": "ESTÚDIO",
  "tiago-gresele": "DESIGNER",
};

function DesignersPage() {
  useReveal();
  const { designers } = Route.useLoaderData();

  return (
    <main className="bg-paper text-ink">
      <SiteNav variant="transparent" />

      {/* HERO */}
      <section
        id="top"
        className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden bg-navy"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(13,33,77,0.55),_#000834_85%)]" />
        <div className="relative z-10 px-6 text-center text-paper">
          <p
            className="animate-habitt-ghost text-[10px] uppercase text-paper/80 md:text-[11px]"
            style={{
              animationDelay: "0.6s",
              letterSpacing: "0.55em",
              paddingLeft: "0.55em",
            }}
          >
            Curadoria HABITT
          </p>
          <h1
            className="animate-habitt-rise mt-10 font-sans font-extralight uppercase leading-[1.2] text-paper"
            style={{
              animationDelay: "0.9s",
              fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
              letterSpacing: "1.1em",
              paddingLeft: "1.1em",
            }}
          >
            Designers
          </h1>
          <p
            className="animate-habitt-fade mx-auto mt-14 max-w-[520px] text-[13px] font-light italic leading-[2] text-paper/85"
            style={{ animationDelay: "1.4s", letterSpacing: "0.06em" }}
          >
            Autores que compartilham nossa busca pela matéria, pelo design e
            pela permanência.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-paper px-6 py-[10rem] md:py-[14rem]">
        <div className="mx-auto max-w-[680px] text-center">
          <HabittMark className="reveal mx-auto h-[26px] w-[26px] text-ink-soft" />
          <h2
            className="reveal mt-12 font-sans font-extralight uppercase leading-[1.4] text-ink tracking-[0.25em] md:tracking-[0.55em] md:pl-[0.55em]"
            style={{ fontSize: "clamp(0.95rem, 1.9vw, 1.6rem)" }}
          >
            Os Autores da Curadoria
          </h2>
          <p
            className="reveal mx-auto mt-14 max-w-[560px] text-[14px] font-light leading-[1.95] text-ink-soft"
            style={{ letterSpacing: "0.04em" }}
          >
            A HABITT reúne designers brasileiros cujas obras traduzem uma
            relação consistente entre matéria, desenho e tempo. Profissionais
            que entendem o mobiliário como cultura, permanência e expressão da
            vida cotidiana.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="bg-paper px-6 pb-[12rem] md:px-14">
        {designers.length === 0 ? (
          <p className="mx-auto max-w-[560px] text-center text-[13px] font-light text-ink-soft">
            Em breve, os autores da curadoria.
          </p>
        ) : (
          <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-x-10 gap-y-24 sm:grid-cols-2 lg:grid-cols-3">
            {designers.map((d: DesignerRow, i: number) => (
              <DesignerCard key={d.slug} designer={d} index={i} />
            ))}
          </div>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}

function DesignerCard({
  designer,
  index,
}: {
  designer: DesignerRow;
  index: number;
}) {
  const initials = designer.name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <Link
      to="/designers/$slug"
      params={{ slug: designer.slug }}
      className="reveal group block text-left"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone">
        {designer.photo_url ? (
          <CmsImage
            path={designer.photo_url}
            alt={designer.photo_alt || `Retrato — ${designer.name}`}
            width={400}
            height={500}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0 transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
              style={{
                background:
                  "linear-gradient(160deg, var(--stone) 0%, color-mix(in oklab, var(--sand) 60%, var(--stone)) 60%, color-mix(in oklab, var(--ink) 8%, var(--stone)) 100%)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="font-sans text-[64px] font-extralight uppercase text-ink/30 transition-opacity duration-1000 group-hover:text-ink/45 md:text-[88px]"
                style={{ letterSpacing: "0.2em", paddingLeft: "0.2em" }}
              >
                {initials}
              </span>
            </div>
          </>
        )}
        <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-jn-xs text-ink-soft">
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>
      <div className="mt-8">
        {DESIGNER_LABELS[designer.slug] && (
          <p className="text-[10px] uppercase tracking-jn-sm text-ink-soft">
            {DESIGNER_LABELS[designer.slug]}
          </p>
        )}
        <h3
          className="mt-3 font-sans text-[13px] font-extralight uppercase leading-[1.4] text-ink"
          style={{ letterSpacing: "0.35em", paddingLeft: "0.35em" }}
        >
          {designer.name}
        </h3>
        {designer.short && (
          <p
            className="mt-5 max-w-[42ch] text-[13px] font-light italic leading-[1.95] text-ink-soft"
            style={{ letterSpacing: "0.04em" }}
          >
            {designer.short}
          </p>
        )}
        <span className="mt-7 inline-block text-[10px] uppercase tracking-jn-sm text-ink transition-opacity duration-700 group-hover:opacity-60">
          Ver Designer →
        </span>
      </div>
    </Link>
  );
}
