import { useState } from "react";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import DemoBadge from "../common/DemoBadge";
import ImageWithFallback from "../common/ImageWithFallback";
import { formatDate } from "../../utils/formatters";

const StoryDetailHero = ({ story }) => {
  const [copied, setCopied] = useState(false);

  // Copy the page link
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", window.location.href);
    }
  };

  return (
    <section className="relative flex min-h-[520px] items-end bg-brand">
      {/* Background image */}
      {story.coverImage && (
        <>
          <ImageWithFallback
            src={story.coverImage}
            alt={story.title}
            name={story.title}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </>
      )}

      {/* Content */}
      <Container className="relative pb-12 pt-36 text-white">
        <Link
          to="/stories"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Stories
        </Link>

        <div className="max-w-3xl">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-wide">
            {story.category}
          </span>
          <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            {story.title}
          </h1>

          {/* Meta */}
          <p className="mt-4 text-sm text-white/80">
            {story.author} · {formatDate(story.date)} · {story.readTime}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-full border border-white px-5 py-2 text-sm transition hover:bg-white hover:text-brand"
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Share2 size={16} aria-hidden="true" />}
              {copied ? "Link copied" : "Share"}
            </button>
            {story.isDemo && <DemoBadge />}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default StoryDetailHero;
