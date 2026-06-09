import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { SiteNav, SiteFooter } from "@/components/site-chrome";
import { CmsImage } from "@/components/cms-image";
import { getPublicDesigner, listPublicDesigners } from "@/lib/cms.functions";

const DESIGNER_LABELS: Record<string, string> = {
  "ye-design": "ESTÚDIO",
  "azo-collab": "COLETIVO",
  "leo-ferreiro": "DESIGNER",
  "norling-design": "ESTÚDIO",
  "tiago-gresele": "DESIGNER",
};

export const Route = createFileRoute("/designers/$slug")({
  loader: async ({ params }) => {
    const [designer, all] = await Promise.all([
      getPublicDesigner({ data: { slug: params.slug } }),
      listPublicDesigners(),
    ]);
    if (!designer) throw notFound();
    return { designer, all };
  },
  head: ({ params, loaderData }) => {
    const d = loaderData?.designer;
    const title = d ? `${d.seo_title || d.name} | HABITT` : "Designer | HABITT";
    const desc = d?.seo_description ?? d?.short ?? "Designer da curadoria HABITT.";
    const url = d?.seo_canonical || `https://habittdesign.com.br/designers/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "profile" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: d
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: d.name,
                description: d.bio ?? d.short ?? undefined,
                url,
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <main className="bg-paper text-ink">
      <SiteNav variant="solid" />
      <section className="flex min-h-[80svh] items-center justify-center px-6 pt-40 text-center">
        <div className="max-w-md">
          <p className="text-[10px] uppercase tracking-jn-sm text-ink-soft">404</p>
          <h1
            className="mt-8 font-sans text-[16px] font-extralight uppercase text-ink"
            style={{ letterSpacing: "0.55em", paddingLeft: "0.55em" }}
          >
            Designer não encontrado
          </h1>
          <Link
            to="/designers"
            className="mt-12 inline-block border border-ink px-8 py-3 text-[11px] uppercase tracking-jn-sm text-ink transition-colors duration-700 hover:bg-ink hover:text-paper"
          >
            Voltar aos Designers
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  ),
  errorComponent: ({ reset }) => (
    <main className="bg-paper px-6 pt-40 text-center">
      <p className="text-[11px] uppercase tracking-jn-sm text-ink-soft">
        Algo não carregou.
      </p>
      <button
        onClick={reset}
        className="mt-8 border border-ink px-8 py-3 text-[11px] uppercase tracking-jn-sm text-ink"
      >
        Tentar novamente
      </button>
    </main>
  ),
  component: DesignerPage,
});

function DesignerPage() {
  useReveal();
  const { designer, all } = Route.useLoaderData();

  const idx = all.findIndex((d: { slug: string }) => d.slug === designer.slug);
  const next = all.length > 0 ? all[(idx + 1) % all.length] : null;
  const heroPath = designer.banner_url || designer.photo_url;

  const initials = designer.name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w: string) => w[0])
    .join("");

  return (
    <main className="bg-paper text-ink">
      <SiteNav variant="transparent" />

      {/* HERO */}
      <section
        id="top"
        className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
      >
        {heroPath ? (
          <>
            <CmsImage
              path={heroPath}
              alt={
                (designer.banner_url ? designer.banner_alt : designer.photo_alt) ||
                `Retrato — ${designer.name}`
              }
              width={1600}
              height={1000}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-black/45" />
          </>
        ) : (
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, #0D214D 0%, #000834 65%, #033242 100%)",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/45" />
        <div className="relative z-10 flex flex-col items-center px-6 text-center text-paper">
          <span
            className="font-sans text-[120px] font-extralight uppercase text-paper/15 md:text-[180px]"
            style={{ letterSpacing: "0.2em", paddingLeft: "0.2em", lineHeight: 1 }}
          >
            {heroPath ? "" : initials}
          </span>
          <p className="mt-10 text-[10px] uppercase tracking-jn-sm text-paper/75">
            {DESIGNER_LABELS[designer.slug] ?? "Designer"} · Curadoria HABITT
          </p>
          <h1
            className="mt-8 font-sans font-extralight uppercase leading-[1.2] text-paper"
            style={{
              fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)",
              letterSpacing: "0.75em",
              paddingLeft: "0.75em",
            }}
          >
            {designer.name}
          </h1>
        </div>
      </section>

      {/* BIO */}
      {designer.bio && (
        <section className="bg-paper px-6 py-[10rem] md:py-[14rem]">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="reveal text-[10px] uppercase tracking-jn-md text-ink-soft">
              Biografia
            </p>
            <p
              className="reveal mt-12 text-[14px] font-light leading-[2] text-ink"
              style={{ letterSpacing: "0.05em" }}
            >
              {designer.bio}
            </p>
          </div>
        </section>
      )}

      {/* PHILOSOPHY */}
      {designer.philosophy && (
        <section className="bg-stone px-6 py-[10rem]">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="reveal text-[10px] uppercase tracking-jn-md text-ink-soft">
              Filosofia
            </p>
            <p
              className="reveal mt-12 font-sans text-[18px] font-light italic leading-[1.95] text-ink md:text-[20px]"
              style={{ letterSpacing: "0.06em" }}
            >
              "{designer.philosophy}"
            </p>
          </div>
        </section>
      )}

      {/* NEXT DESIGNER */}
      {next && next.slug !== designer.slug && (
        <section className="border-t border-rule bg-paper px-6 py-[8rem]">
          <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-10 md:flex-row">
            <Link
              to="/designers"
              className="text-[10px] uppercase tracking-jn-sm text-ink-soft transition-opacity duration-700 hover:opacity-60"
            >
              ← Todos os Designers
            </Link>
            <Link
              to="/designers/$slug"
              params={{ slug: next.slug }}
              className="group text-right"
            >
              <p className="text-[10px] uppercase tracking-jn-sm text-ink-soft">
                Próximo Designer
              </p>
              <p
                className="mt-4 font-sans text-[14px] font-extralight uppercase text-ink transition-opacity duration-700 group-hover:opacity-60"
                style={{ letterSpacing: "0.4em", paddingLeft: "0.4em" }}
              >
                {next.name} →
              </p>
            </Link>
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
