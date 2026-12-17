import ImageWithFallback from "../common/ImageWithFallback";

const StoryContent = ({ blocks }) => {
  return (
    <article className="mx-auto max-w-[800px] px-6 py-16">
      {blocks.map((block, index) => {
        // Heading
        if (block.type === "heading") {
          return (
            <h2 key={index} className="mb-4 mt-12 font-serif text-3xl text-brand">
              {block.text}
            </h2>
          );
        }

        // Quote
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="my-10 border-l-4 border-accent pl-6 font-serif text-2xl leading-snug text-brand"
            >
              {block.text}
            </blockquote>
          );
        }

        // Image
        if (block.type === "image") {
          return (
            <figure key={index} className="my-10">
              <ImageWithFallback
                src={block.image}
                alt={block.caption || ""}
                name={block.caption}
                width={800}
                height={450}
                className="aspect-video w-full rounded-2xl object-cover"
              />
              {block.caption && (
                <figcaption className="mt-3 text-center text-sm text-gray-600">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        // Paragraph
        return (
          <p key={index} className="mb-6 text-lg leading-relaxed text-gray-700">
            {block.text}
          </p>
        );
      })}
    </article>
  );
};

export default StoryContent;
