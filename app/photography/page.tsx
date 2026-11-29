import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MarketingPageLayout } from "@/components/marketing-page-layout"
import { getPhotoCategories } from "@/lib/photo-categories"
import { buildServicePageJsonLd } from "@/lib/structured-data"

const description =
  "Commercial and hotel photographer based in Hoi An and Da Nang. Resort, restaurant and hospitality photography for brands across Vietnam."

export const metadata: Metadata = {
  title: "Commercial & Hotel Photographer in Vietnam",
  description,
  alternates: {
    canonical: "/photography",
  },
  openGraph: {
    title: "Commercial & Hospitality Photography",
    description,
    url: "/photography",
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
    title: "Commercial & Hospitality Photography",
    description,
    images: ["/gmgvisual-v02-assets/graphok.jpg"],
  },
}

const jsonLd = buildServicePageJsonLd({
  name: "Commercial & Hospitality Photography",
  description,
  path: "/photography",
})

export default function PhotographyPage() {
  const photoCategories = getPhotoCategories()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MarketingPageLayout
        eyebrow="Photography"
        title="Commercial & Hospitality Photography"
        intro={
          <>
            <p>
              Great photography helps people understand the value of a place, a product or a brand before they
              experience it themselves.
            </p>
            <p>
              GMG Visual is a commercial photographer providing professional photography for hotels, resorts,
              restaurants, events and businesses. As a hotel photographer, resort photographer, restaurant
              photographer and food photographer, we create visual content designed to showcase your identity,
              communicate quality and strengthen your digital presence.
            </p>
            <p>
              Based in Hoi An and Da Nang, Central Vietnam, we work with businesses and brands across different
              industries and destinations on hospitality photography, hotel photography, resort photography,
              restaurant photography, event photography and portrait photography.
            </p>
            <p>
              For more on how imagery helps a property stand out, read our guide to{" "}
              <Link href="/insights/hotel-photography-in-vietnam" className="underline hover:text-primary transition-colors">
                hotel photography in Vietnam
              </Link>
              .
            </p>
          </>
        }
      >
        {/* Food & Hospitality */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            FOOD &amp; HOSPITALITY
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {photoCategories.food.map((photo) => (
              <div key={photo.id} className="group">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    width={400}
                    height={400}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    quality={85}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            EVENTS
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {photoCategories.events.map((photo) => (
              <div key={photo.id} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-lg">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    width={400}
                    height={500}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    quality={85}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portraits */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            PORTRAITS
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {photoCategories.portraits.map((photo) => (
              <div key={photo.id} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-lg">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    width={400}
                    height={533}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    quality={85}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Iris Photography */}
        <div>
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            IRIS PHOTOGRAPHY
          </h2>
          <div className="text-center mb-8">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              Unique and personalized iris photography, capturing the intricate details and colors of the human eye.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {photoCategories.iris.map((photo) => (
              <div key={photo.id} className="group">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    width={400}
                    height={400}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    quality={85}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="https://bookwhen.com/oxoirisphotography" target="_blank" rel="noopener noreferrer">
              <Button className="bg-textPrimary text-white hover:bg-textPrimary/90 py-3 px-8 font-light tracking-wide rounded-lg transition-colors">
                Book Your Session
              </Button>
            </Link>
          </div>
        </div>
      </MarketingPageLayout>
    </>
  )
}
