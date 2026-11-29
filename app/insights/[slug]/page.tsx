import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { MarketingPageLayout } from "@/components/marketing-page-layout"
import { ArticleBody } from "@/components/article-body"
import { getInsightArticle, getRelatedArticles, insightArticles } from "@/lib/insights"
import { buildArticleJsonLd } from "@/lib/structured-data"

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getInsightArticle(slug)
  if (!article) return {}

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url: `/insights/${article.slug}`,
      siteName: "GMG Visual",
      type: "article",
      locale: "en_US",
      images: [
        {
          url: article.featuredImage.src,
          width: 1200,
          height: 900,
          alt: article.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.metaDescription,
      images: [article.featuredImage.src],
    },
  }
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getInsightArticle(slug)
  if (!article) notFound()

  const relatedArticles = getRelatedArticles(article.slug)
  const jsonLd = buildArticleJsonLd({
    title: article.title,
    description: article.metaDescription,
    slug: article.slug,
    imagePath: article.featuredImage.src,
    datePublished: article.publishedAt,
    authorName: article.author,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MarketingPageLayout eyebrow={article.category} title={article.title} intro={article.excerpt}>
        <div className="max-w-3xl mx-auto mb-6 text-sm tracking-[0.05em] text-textMuted/80">
          By {article.author}, {article.authorRole} &middot;{" "}
          {new Date(article.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          &middot; {article.readingTime}
        </div>

        <div className="max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="aspect-[16/9] overflow-hidden rounded-lg">
            <Image
              src={article.featuredImage.src}
              alt={article.featuredImage.alt}
              width={1200}
              height={675}
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover w-full h-full"
              priority
              quality={85}
            />
          </div>
        </div>

        <ArticleBody content={article.content} />

        <div className="max-w-3xl mx-auto mt-12 md:mt-16 p-6 md:p-8 bg-white rounded-lg shadow-lg text-center">
          <p className="text-textMuted font-light leading-relaxed mb-4">
            Ready to discuss a project for your property?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={article.relatedService.href}
              className="group inline-flex items-center justify-center gap-2 text-sm tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 hover:border-textPrimary pb-1 transition-colors"
            >
              {article.relatedService.label}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#request-quote"
              className="group inline-flex items-center justify-center gap-2 text-sm tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 hover:border-textPrimary pb-1 transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <div className="max-w-5xl mx-auto mt-16 md:mt-20">
            <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
              RELATED ARTICLES
            </h2>
            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              {relatedArticles.map((related) => (
                <Link key={related.slug} href={`/insights/${related.slug}`} className="group block h-full">
                  <article className="h-full flex flex-col">
                    <div className="aspect-[16/9] overflow-hidden rounded-lg mb-4">
                      <Image
                        src={related.featuredImage.src}
                        alt={related.featuredImage.alt}
                        width={600}
                        height={338}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        quality={85}
                      />
                    </div>
                    <h3 className="font-heading text-lg font-light text-textPrimary mb-2 leading-snug">
                      {related.title}
                    </h3>
                    <p className="text-textMuted font-light leading-relaxed flex-1">{related.excerpt}</p>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
      </MarketingPageLayout>
    </>
  )
}
