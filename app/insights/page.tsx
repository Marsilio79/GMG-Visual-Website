import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { MarketingPageLayout } from "@/components/marketing-page-layout"
import { insightArticles } from "@/lib/insights"
import { buildInsightsIndexJsonLd } from "@/lib/structured-data"

const title = "Hospitality Photography, Video & Virtual Tour Insights"
const description =
  "Articles on hospitality photography, hotel video production and 360° virtual tours, written for hotel and resort owners across Vietnam."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title,
    description,
    url: "/insights",
    siteName: "GMG Visual",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/gmgvisual-v02-assets/graphok.jpg",
        width: 1200,
        height: 630,
        alt: "GMG Visual: Video Production, Photography & Virtual Tours in Hội An, Da Nang and across Vietnam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/gmgvisual-v02-assets/graphok.jpg"],
  },
}

const jsonLd = buildInsightsIndexJsonLd()

export default function InsightsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MarketingPageLayout
        eyebrow="Insights"
        title="Insights for Hotels, Resorts & Hospitality Brands"
        intro="Practical, honest articles on hotel photography, video production and 360° virtual tours, written for hotel and resort owners and managers across Vietnam."
      >
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {insightArticles.map((article) => (
            <Link key={article.slug} href={`/insights/${article.slug}`} className="group block h-full">
              <article className="h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden rounded-lg mb-5">
                  <Image
                    src={article.featuredImage.src}
                    alt={article.featuredImage.alt}
                    width={600}
                    height={450}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    quality={85}
                  />
                </div>
                <p className="text-sm tracking-[0.15em] uppercase font-medium text-textPrimary mb-2">
                  {article.category}
                </p>
                <h2 className="font-heading text-xl font-light text-textPrimary mb-3 leading-snug">
                  {article.title}
                </h2>
                <p className="text-textMuted font-light leading-relaxed flex-1">{article.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 group-hover:border-textPrimary pb-1 transition-colors self-start">
                  Read Article
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </MarketingPageLayout>
    </>
  )
}
