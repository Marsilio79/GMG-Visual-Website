import type { ContentBlock } from "@/lib/insights"

export function ArticleBody({ content }: { content: ContentBlock[] }) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {content.map((block, index) => {
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3"
          return (
            <Tag
              key={index}
              className={
                block.level === 2
                  ? "font-heading text-2xl md:text-3xl font-medium tracking-wide text-textPrimary mt-10 mb-2"
                  : "font-heading text-xl md:text-2xl font-medium tracking-wide text-textPrimary mt-8 mb-2"
              }
            >
              {block.text}
            </Tag>
          )
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-2 text-textMuted font-light leading-relaxed list-disc list-inside">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          )
        }

        return (
          <p key={index} className="text-textMuted font-light leading-relaxed">
            {block.content}
          </p>
        )
      })}
    </div>
  )
}
