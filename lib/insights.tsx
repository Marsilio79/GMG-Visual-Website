import type React from "react"
import Link from "next/link"

export type ContentBlock =
  | { type: "paragraph"; content: React.ReactNode }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: React.ReactNode[] }

export interface InsightArticle {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  excerpt: string
  category: string
  publishedAt: string
  author: string
  authorRole: string
  readingTime: string
  featuredImage: { src: string; alt: string }
  relatedService: { href: string; label: string }
  content: ContentBlock[]
}

export const insightArticles: InsightArticle[] = [
  {
    slug: "hotel-photography-in-vietnam",
    title: "Hotel Photography in Vietnam: How Professional Images Help Your Property Stand Out",
    metaTitle: "Hotel Photography in Vietnam",
    metaDescription:
      "Why professional hotel and resort photography matters in Vietnam, what a hotel photographer should capture, and how to prepare for a successful shoot.",
    excerpt:
      "Why professional hotel photography matters, what a hotel photographer should capture, and how to prepare your property for a successful shoot.",
    category: "Photography",
    publishedAt: "2026-11-29",
    author: "Gianmarco Maccabruno Giometti",
    authorRole: "Creative Director, GMG Visual",
    readingTime: "6 min read",
    featuredImage: {
      src: "/images/food/8Garden-hotel.webp",
      alt: "Hotel garden and pool area captured by a professional hotel photographer in Vietnam",
    },
    relatedService: { href: "/photography", label: "Explore our hotel and resort photography services" },
    content: [
      {
        type: "paragraph",
        content:
          "Before a guest ever sets foot in your hotel or resort, they have already formed an impression of it. That impression is built almost entirely from images: the photos on your website, your Google Business Profile, your Instagram feed and the booking platforms where travellers compare dozens of properties in a matter of minutes. In a market as competitive as Vietnam's hospitality sector, the quality of those images can be the difference between a guest clicking \"book now\" or moving on to the next listing.",
      },
      { type: "heading", level: 2, text: "Why Hotel Photography Matters More Than Ever" },
      {
        type: "paragraph",
        content:
          "Travellers researching hotels in Hoi An, Da Nang or anywhere else in Vietnam rarely read every line of a property description. They scroll through photos. Professional hotel photography communicates quality, cleanliness, atmosphere and attention to detail far faster than words can, and it does so consistently across every channel where your property appears. A commercial photographer who understands hospitality knows how to frame a room so it feels spacious and inviting, how to capture natural light at the right time of day, and how to represent a property honestly while still showing it at its best.",
      },
      {
        type: "paragraph",
        content:
          "This is also where hospitality photography differs from general photography. A resort photographer is not simply taking attractive pictures; they are building a visual story that helps a potential guest imagine their own stay, from the moment they arrive to the view from their balcony.",
      },
      { type: "heading", level: 2, text: "What Professional Hotel Photography Should Capture" },
      { type: "heading", level: 3, text: "Exterior and Architecture" },
      {
        type: "paragraph",
        content:
          "The first photos most guests see are usually exterior shots: the facade, the pool area, gardens and outdoor common spaces. These images set expectations for the overall style and quality of the property, so they deserve careful composition, the right time of day for natural light, and often a wide-angle perspective that still feels natural rather than distorted.",
      },
      { type: "heading", level: 3, text: "Rooms and Interiors" },
      {
        type: "paragraph",
        content:
          "Room photography is where small details matter most: tidy styling, balanced lighting between the window and the interior, and angles that show the real size and layout of the space. Guests use these images to decide whether a room matches what they are paying for, so accuracy matters as much as aesthetics.",
      },
      { type: "heading", level: 3, text: "Food, Amenities and Guest Experience" },
      {
        type: "paragraph",
        content:
          "Restaurants, spas, pools and shared spaces help tell the full story of what it is like to stay at your property. Food and hospitality photography in particular benefits from a photographer who understands plating, steam, texture and the fast-moving environment of a working kitchen or restaurant.",
      },
      { type: "heading", level: 2, text: "Choosing a Hotel Photographer in Vietnam" },
      {
        type: "paragraph",
        content: (
          <>
            Working with a photographer who is based locally in Central Vietnam, and familiar with the light,
            architecture and pace of hotels in Hoi An and Da Nang, makes a practical difference. A commercial
            photographer who regularly shoots hospitality projects already understands how to work around guests,
            staff and operating hours without disrupting your property. At GMG Visual, our{" "}
            <Link href="/photography" className="underline hover:text-primary transition-colors">
              hotel and resort photography services
            </Link>{" "}
            are built specifically around this kind of hospitality-focused shoot.
          </>
        ),
      },
      { type: "heading", level: 2, text: "Practical Tips for a Successful Shoot" },
      {
        type: "list",
        items: [
          "Schedule the shoot during a quieter period so rooms and common areas can be properly prepared and styled.",
          "Agree on a shot list in advance, covering exteriors, rooms, amenities and food, so nothing important is missed.",
          "Plan for the best natural light: early morning and late afternoon usually give the most flattering results outdoors.",
          "Brief your photographer on your brand positioning so the images reflect how you want the property to be perceived.",
          "Keep the images consistent across your website, OTAs and social media so your property is instantly recognisable.",
        ],
      },
      {
        type: "paragraph",
        content: (
          <>
            Professional photography is rarely a one-off expense; it is a long-term asset that supports your website,
            advertising, social media and every booking platform you use. If your property also needs consistent{" "}
            <Link href="/videography" className="underline hover:text-primary transition-colors">
              video content
            </Link>{" "}
            or a{" "}
            <Link href="/google-maps-tours" className="underline hover:text-primary transition-colors">
              360° virtual tour
            </Link>
            , these formats work best when planned together rather than separately. Our{" "}
            <Link href="/packages" className="underline hover:text-primary transition-colors">
              all-in-one creative packages
            </Link>{" "}
            are designed for exactly this kind of coordinated hotel content production.
          </>
        ),
      },
      {
        type: "paragraph",
        content: (
          <>
            If you are planning a photography project for your hotel or resort in Vietnam,{" "}
            <Link href="/#request-quote" className="underline hover:text-primary transition-colors">
              get in touch with GMG Visual
            </Link>{" "}
            to discuss your property and your goals.
          </>
        ),
      },
    ],
  },
  {
    slug: "hotel-video-production-vietnam",
    title: "Hotel Video Production in Vietnam: Creating Content That Showcases Your Property",
    metaTitle: "Hotel Video Production in Vietnam",
    metaDescription:
      "How hotel video production helps resorts and hotels in Vietnam showcase their property, attract guests and build a consistent library of content.",
    excerpt:
      "How a hotel videographer builds content that showcases your property, supports marketing and gives you a consistent library of footage over time.",
    category: "Videography",
    publishedAt: "2026-11-29",
    author: "Gianmarco Maccabruno Giometti",
    authorRole: "Creative Director, GMG Visual",
    readingTime: "6 min read",
    featuredImage: {
      src: "/images/food/7Hotel-room.webp",
      alt: "Hotel room interior filmed as part of a hotel video production project in Vietnam",
    },
    relatedService: { href: "/videography", label: "Explore our hotel video production services" },
    content: [
      {
        type: "paragraph",
        content:
          "Photography tells a guest what your property looks like. Video tells them what it feels like to be there. As more travellers research hotels through Instagram Reels, TikTok and YouTube before they ever visit a booking site, video has become one of the most effective ways for hotels and resorts in Vietnam to stand out and build an emotional connection before a guest arrives.",
      },
      { type: "heading", level: 2, text: "Why Hotel Video Production Matters" },
      {
        type: "paragraph",
        content:
          "A short, well-produced video can communicate the atmosphere of a property in a way that photography alone cannot: the sound of the pool, the movement of a chef plating a dish, the view unfolding as a drone moves across the grounds. For a hotel videographer, the goal is not simply to film the property, but to capture a sequence of moments that, together, make a guest want to be there.",
      },
      {
        type: "paragraph",
        content:
          "This is particularly valuable for commercial videography used across multiple channels: a longer brand film for your website, shorter cuts for social media, and B-roll that can be reused for future campaigns without needing a new shoot every time.",
      },
      { type: "heading", level: 2, text: "What a Hotel Video Production Project Usually Includes" },
      {
        type: "list",
        items: [
          "A brand or promotional film introducing the property, its setting and its style of hospitality.",
          "Short-form content formatted for Instagram Reels and TikTok, built around quick, visually striking moments.",
          "Room and suite walkthroughs that give guests a realistic sense of space and layout.",
          "Food, drink and amenity footage covering restaurants, spas, pools and signature experiences.",
          "Drone footage of the property and surrounding landscape, where relevant and permitted.",
        ],
      },
      { type: "heading", level: 2, text: "Planning for Consistent Content, Not Just One Video" },
      {
        type: "paragraph",
        content: (
          <>
            Many hotels treat video as a single annual project, but the properties that build the strongest online
            presence tend to treat it as an ongoing part of their marketing. A consistent flow of monthly video
            content keeps social media channels active and gives your marketing team fresh material to work with
            throughout the year, rather than relying on the same handful of clips. Our{" "}
            <Link href="/videography" className="underline hover:text-primary transition-colors">
              video production services
            </Link>{" "}
            are built around this kind of ongoing collaboration, from a single promotional video to a full content
            production plan.
          </>
        ),
      },
      { type: "heading", level: 2, text: "Working with a Video Production Company in Vietnam" },
      {
        type: "paragraph",
        content:
          "Filming in a working hotel or resort requires a production approach that respects guests and daily operations. A commercial videographer experienced in hospitality content knows how to schedule around check-in and check-out times, coordinate with staff, and work efficiently so filming never becomes disruptive to the guest experience. Based in Hoi An and Da Nang, our team is familiar with the practical realities of filming across Central Vietnam's hotels and resorts.",
      },
      {
        type: "paragraph",
        content: (
          <>
            Video, photography and{" "}
            <Link href="/google-maps-tours" className="underline hover:text-primary transition-colors">
              360° virtual tours
            </Link>{" "}
            work best as part of one coordinated project rather than three separate ones. If you are planning a
            complete visual refresh for your property, our{" "}
            <Link href="/packages" className="underline hover:text-primary transition-colors">
              all-in-one creative packages
            </Link>{" "}
            bring these services together under a single, coordinated plan.
          </>
        ),
      },
      {
        type: "paragraph",
        content: (
          <>
            If you would like to discuss a video production project for your hotel or resort,{" "}
            <Link href="/#request-quote" className="underline hover:text-primary transition-colors">
              get in touch with GMG Visual
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    slug: "360-virtual-tours-for-hotels",
    title: "Why Hotels and Resorts Need a 360° Virtual Tour",
    metaTitle: "360° Virtual Tours for Hotels & Resorts",
    metaDescription:
      "Why a 360° virtual tour and Google Maps 360 photography help hotels and resorts build trust, improve their Google Business Profile and let guests explore before they arrive.",
    excerpt:
      "How a 360° virtual tour and Google Street View photography help hotels and resorts build trust and let guests explore a property before they arrive.",
    category: "Virtual Tours",
    publishedAt: "2026-11-29",
    author: "Gianmarco Maccabruno Giometti",
    authorRole: "Creative Director, GMG Visual",
    readingTime: "5 min read",
    featuredImage: {
      src: "/images/360/3Hill-station-new.webp",
      alt: "360° panoramic view of a hillside property used in a hotel virtual tour",
    },
    relatedService: { href: "/google-maps-tours", label: "Explore our Google Maps & 360° virtual tour services" },
    content: [
      {
        type: "paragraph",
        content:
          "Choosing a hotel is as much an emotional decision as a practical one. Guests want to know what it actually feels like to walk through the lobby, sit by the pool or step onto their balcony, and a handful of static photos can only tell part of that story. A 360° virtual tour lets a potential guest explore your property at their own pace, long before they arrive, which is exactly why Google Maps 360 photography and custom virtual tours have become such a valuable tool for hotels and resorts.",
      },
      { type: "heading", level: 2, text: "What a 360° Virtual Tour Actually Does" },
      {
        type: "paragraph",
        content:
          "A 360 photographer captures a series of interconnected panoramic images that visitors can navigate through online, moving from room to room or space to space as if they were walking through the property themselves. Unlike a video, a virtual tour is self-directed: the viewer chooses where to look and how long to spend in each space, which tends to build a stronger sense of trust and familiarity before they ever book.",
      },
      { type: "heading", level: 2, text: "Google Street View and Your Google Business Profile" },
      {
        type: "paragraph",
        content:
          "One of the most practical benefits of working with a Google Street View photographer is that the resulting 360° photography is published directly to Google Maps and integrated with your Google Business Profile. This means potential guests searching for a hotel in your area can explore your property directly from their search results, without needing to visit your website first. For many travellers, this is the first real look they get at a property, which makes accurate, high-quality Google Maps 360 photography an important part of your online presence.",
      },
      { type: "heading", level: 2, text: "Custom Virtual Tours Beyond Google Maps" },
      {
        type: "paragraph",
        content: (
          <>
            Beyond Google Street View, a custom virtual tour built specifically for your property can go further:
            branded navigation, interactive hotspots, floor plans and multimedia content layered into the tour
            itself. This is particularly useful for larger resorts, restaurants and venues that want a dedicated,
            fully branded experience rather than a standard Google listing. Our{" "}
            <Link href="/google-maps-tours" className="underline hover:text-primary transition-colors">
              Google Maps and 360° virtual tour services
            </Link>{" "}
            cover both approaches, from Google Business Profile integration to fully custom hotel virtual tours.
          </>
        ),
      },
      { type: "heading", level: 2, text: "Who Benefits Most From a Hotel Virtual Tour" },
      {
        type: "list",
        items: [
          "Hotels and resorts that want to stand out in local Google Maps search results.",
          "Properties with distinctive architecture, grounds or amenities that are hard to fully capture in static photos.",
          "Restaurants and venues that want guests to see the atmosphere of a space before booking a table or event.",
          "Any business that wants to build trust with international guests who cannot visit in person before booking.",
        ],
      },
      {
        type: "paragraph",
        content: (
          <>
            A virtual tour works best as part of a complete visual presence, alongside professional{" "}
            <Link href="/photography" className="underline hover:text-primary transition-colors">
              photography
            </Link>{" "}
            and{" "}
            <Link href="/videography" className="underline hover:text-primary transition-colors">
              video content
            </Link>
            . If you are planning a full content project for your property, our{" "}
            <Link href="/packages" className="underline hover:text-primary transition-colors">
              all-in-one creative packages
            </Link>{" "}
            bring all three together.
          </>
        ),
      },
      {
        type: "paragraph",
        content: (
          <>
            To discuss a 360° virtual tour for your hotel, resort or restaurant in Vietnam,{" "}
            <Link href="/#request-quote" className="underline hover:text-primary transition-colors">
              get in touch with GMG Visual
            </Link>
            .
          </>
        ),
      },
    ],
  },
]

export function getInsightArticle(slug: string): InsightArticle | undefined {
  return insightArticles.find((article) => article.slug === slug)
}

export function getRelatedArticles(slug: string): InsightArticle[] {
  return insightArticles.filter((article) => article.slug !== slug)
}
