import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { MarketingPageLayout } from "@/components/marketing-page-layout"
import { YouTubeVideo } from "@/components/youtube-video"
import { Card, CardContent } from "@/components/ui/card"
import { videoCategories } from "@/lib/videos"
import { buildServicePageJsonLd } from "@/lib/structured-data"

const title = "Commercial & Hotel Videographer in Vietnam"
const description =
  "Commercial and hotel videographer based in Hoi An and Da Nang. A video production company creating promotional videos, Reels and social content across Vietnam."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/videography",
  },
  openGraph: {
    title: "Commercial Videography, Reels & Social Media Video Production",
    description,
    url: "/videography",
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
    title: "Commercial Videography, Reels & Social Media Video Production",
    description,
    images: ["/gmgvisual-v02-assets/graphok.jpg"],
  },
}

const jsonLd = buildServicePageJsonLd({
  name: "Commercial Videography, Reels & Social Media Video Production",
  description,
  path: "/videography",
})

const selectedProjects = [
  {
    title: "Chops",
    description:
      "We've worked with Chops across several projects, including the Capichi & Chops and Chops Burger advertising videos and event coverage filmed in Hanoi — an example of the ongoing relationships we build over multiple productions.",
  },
  {
    title: "Em's Bakery",
    description:
      "A promotional video produced for Em's Bakery, part of our advertising and promotional work for food and hospitality brands.",
  },
  {
    title: "Syse Restaurant",
    description:
      "A promotional video produced for Syse Restaurant, part of our advertising and promotional work for restaurants and food businesses.",
  },
]

export default function VideographyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MarketingPageLayout
        eyebrow="Video Production"
        title="Commercial Videography, Reels & Social Media Video Production"
        intro={
          <>
            <p>
              GMG Visual is a commercial videographer and video production company creating professional video
              content for hotels, resorts, restaurants, businesses and brands. From corporate films and promotional
              video production to Instagram Reels, TikTok videos, short-form social content and music videos, we
              turn ideas, places and experiences into engaging visual stories.
            </p>
            <p>
              Whether you need a brand film, a promotional campaign or a consistent flow of monthly video content for
              your social media channels, we handle the production from concept to final edit.
            </p>
            <p>
              Based in Hoi An and Da Nang, Central Vietnam, we work as a hotel videographer for local and
              international clients across Vietnam, producing corporate films, promotional videos and event coverage
              that capture attention, communicate your identity and help your business connect with its audience.
            </p>
            <p>
              For more on how video content supports hotel marketing, read our guide to{" "}
              <Link href="/insights/hotel-video-production-vietnam" className="underline hover:text-primary transition-colors">
                hotel video production in Vietnam
              </Link>
              .
            </p>
          </>
        }
      >
        {/* Showreels */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            SHOWREELS
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              Our showreels bring together highlights from recent commercial projects, giving you a quick overview
              of our style, pacing and production quality across different industries. They are a good starting
              point if you want to see the range of work we produce before looking at a specific category, from
              hospitality and advertising to events and short-form content.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {videoCategories.showreels.map((video) => (
              <Card key={video.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <YouTubeVideo embedId={video.embedId} title={video.title} />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-xl font-light text-textPrimary">{video.title}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Advertising & Promotionals */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            ADVERTISING &amp; PROMOTIONAL
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              This selection features promotional and advertising videos produced for restaurants, bars, products
              and local businesses. Each project is built around a clear message and a defined audience, using
              concise storytelling and dynamic visuals to generate attention on social media, websites and
              advertising campaigns across different platforms and formats.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {videoCategories.advertising.map((video) => (
              <Card key={video.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <YouTubeVideo embedId={video.embedId} title={video.title} customThumbnail={video.customThumbnail} />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-xl font-light text-textPrimary">{video.title}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Selected Projects */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            SELECTED PROJECTS
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              A closer look at a few projects from our advertising and promotional work.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {selectedProjects.map((project) => (
              <Card key={project.title} className="border-0 shadow-lg h-full">
                <CardContent className="p-6">
                  <h3 className="text-xl font-light text-textPrimary mb-2">{project.title}</h3>
                  <p className="text-textMuted font-light">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Events */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            EVENTS
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              From national day celebrations to brand launches and private parties, this category covers our event
              videography work in Vietnam and beyond. We focus on capturing genuine moments, atmosphere and key
              highlights as they happen, delivering coverage that works both as a standalone recap and as content
              for future marketing.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {videoCategories.events.map((video) => (
              <Card key={video.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <YouTubeVideo embedId={video.embedId} title={video.title} customThumbnail={video.customThumbnail} />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-xl font-light text-textPrimary">{video.title}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Short Films */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            SHORT FILMS
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              Alongside commercial work, we also produce short narrative films, created independently or for
              festivals and competitions. These projects let us explore storytelling, character and pacing in more
              depth, and the same approach to visual language and editing carries over into the commercial videos
              we produce for hotels, brands and businesses.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {videoCategories.shortFilms.map((video) => (
              <Card key={video.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <YouTubeVideo embedId={video.embedId} title={video.title} />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-xl font-light text-textPrimary mb-2">{video.title}</h3>
                    <p className="text-textMuted font-light">{video.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Music Videos */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            MUSIC VIDEOS
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              This category includes music videos produced for artists and bands in Vietnam and Italy, spanning
              different genres from pop and rock to classical performance. Each video is built around the song
              itself, using location, lighting and movement to match its mood and support the artist&apos;s visual
              identity.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {videoCategories.musicVideos.map((video) => (
              <Card key={video.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <YouTubeVideo embedId={video.embedId} title={video.title} customThumbnail={video.customThumbnail} />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-xl font-light text-textPrimary">{video.title}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stock Footage */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
            STOCK FOOTAGE
          </h2>
          <div className="text-center mb-8 md:mb-12">
            <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
              We create high-quality stock footage for leading platforms such as Shutterstock, Pond5, and Adobe Stock.
              Our work spans cinematic visuals, dynamic scenes, and versatile content designed to meet the needs of
              agencies, brands, and content creators worldwide.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {videoCategories.stockFootage.map((video) => (
              <Card key={video.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <YouTubeVideo embedId={video.embedId} title={video.title} />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-base sm:text-xl font-light text-textPrimary mb-2 whitespace-nowrap overflow-hidden text-ellipsis">
                      {video.title}
                    </h3>
                    <p className="text-textMuted font-light">{video.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12">
            <div className="flex justify-center gap-6 max-w-2xl mx-auto">
              <Link
                href="https://www.shutterstock.com/g/Lafresia"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 order-2 md:order-1"
              >
                <Card className="border-0 shadow-lg h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0 h-full flex flex-col">
                    <div className="aspect-[2.5/1] bg-white rounded-lg overflow-hidden flex items-center justify-center p-3">
                      <Image
                        src="/images/platforms/shutterstock-logo-new.webp"
                        alt="Shutterstock - View Lafresia's Portfolio"
                        width={160}
                        height={64}
                        className="w-full max-w-[160px] h-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 text-center">
                      <h3 className="text-sm font-light text-textPrimary">View on Shutterstock</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link
                href="https://stock.adobe.com/it/contributor/206582126/Gianmarco"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 order-1 md:order-2"
              >
                <Card className="border-0 shadow-lg h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0 h-full flex flex-col">
                    <div className="aspect-[2.5/1] bg-white rounded-lg overflow-hidden flex items-center justify-center p-3">
                      <Image
                        src="/images/platforms/adobe-stock-logo-new.webp"
                        alt="Adobe Stock - View Gianmarco's Portfolio"
                        width={160}
                        height={64}
                        className="w-full max-w-[160px] h-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 text-center">
                      <h3 className="text-sm font-light text-textPrimary">View on Adobe Stock</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link
                href="https://www.pond5.com/artist/lafresiastockvideo"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 order-3"
              >
                <Card className="border-0 shadow-lg h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0 h-full flex flex-col">
                    <div className="aspect-[2.5/1] bg-white rounded-lg overflow-hidden flex items-center justify-center p-3">
                      <Image
                        src="/images/platforms/pond5-logo-new.webp"
                        alt="Pond5 - View Lafresia Stock Video's Portfolio"
                        width={160}
                        height={64}
                        className="w-full max-w-[160px] h-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 text-center">
                      <h3 className="text-sm font-light text-textPrimary">View on Pond5</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-20 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-6 sm:gap-12">
          <Link
            href="https://www.youtube.com/@GMGVisualVN/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm md:text-base tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 hover:border-textPrimary pb-1 transition-colors"
          >
            Explore the Portfolio
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="https://www.youtube.com/@GMGVisualVN/shorts"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm md:text-base tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 hover:border-textPrimary pb-1 transition-colors"
          >
            View Short-Form Content
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-16 md:mt-20 max-w-2xl mx-auto text-center">
          <p className="text-textMuted font-light text-lg leading-relaxed">
            Video often works best alongside other content. If you&apos;re also looking for photography, virtual
            tours or a new website, take a look at our{" "}
            <Link href="/photography" className="underline hover:text-primary transition-colors">
              photography
            </Link>
            ,{" "}
            <Link href="/google-maps-tours" className="underline hover:text-primary transition-colors">
              Google Maps virtual tours
            </Link>{" "}
            and{" "}
            <Link href="/websites" className="underline hover:text-primary transition-colors">
              website design
            </Link>{" "}
            services, or explore our{" "}
            <Link href="/packages" className="underline hover:text-primary transition-colors">
              content packages
            </Link>{" "}
            for a combined solution.
          </p>
        </div>

        <div className="text-center mt-12 md:mt-16 max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-light text-textPrimary mb-4">
            Ready to create video content for your business?
          </h2>
          <p className="text-textMuted font-light text-lg leading-relaxed mb-8">
            Tell us about your project, and we&apos;ll prepare a proposal tailored to your goals.
          </p>
          <Link
            href="/#request-quote"
            className="group inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 hover:border-textPrimary pb-1 transition-colors"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </MarketingPageLayout>
    </>
  )
}
