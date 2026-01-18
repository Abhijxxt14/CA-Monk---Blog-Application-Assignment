import { memo, useState, useCallback } from "react";
import { BlogPost } from "@/data/blogPosts";
import { Calendar, ChevronRight, User, ImageOff } from "lucide-react";
import { formatDateSafe } from "@/lib/security";

interface BlogContentProps {
  post: BlogPost;
}

const BlogContent = memo(({ post }: BlogContentProps) => {
  const [imageError, setImageError] = useState(false);
  const paragraphs = post.content.split('\n\n').filter(p => p.trim());

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  // Defensive: Ensure category is always an array
  const categories = Array.isArray(post.category) 
    ? post.category 
    : typeof post.category === 'string' 
    ? [post.category] 
    : [];

  return (
    <article className="flex-1 min-w-0 animate-fade-in">
      {/* Hero Section with Cover Image */}
      <div className="relative h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden mb-8">
        {!imageError ? (
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
            onError={handleImageError}
            loading="lazy"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <ImageOff className="w-16 h-16 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 gradient-overlay" />
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 lg:p-10">
          {/* Category & Date */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {categories.map((cat, index) => (
              <span key={index} className="text-xs font-medium px-3 py-1.5 rounded-full bg-accent/30 text-accent-foreground backdrop-blur-sm">
                {cat}
              </span>
            ))}
            <span className="flex items-center gap-1.5 text-sm text-primary-foreground/80">
              <Calendar className="w-4 h-4" />
              {formatDateSafe(post.date)}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-primary-foreground/80">
              <div className="flex items-center justify-center w-5 h-5 rounded-full bg-accent/30 backdrop-blur-sm">
                <User className="w-3 h-3" />
              </div>
              {post.author}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl text-primary-foreground leading-tight max-w-3xl">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl">
        {/* Introduction/Description */}
        <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-medium">
          {post.description}
        </p>

        {/* Divider */}
        <div className="w-16 h-1 bg-accent/30 rounded-full mb-8" />

        {/* Main Content - Plain Text */}
        <div className="space-y-6">
          {paragraphs.map((paragraph, index) => (
            <p 
              key={index} 
              className="text-foreground/90 leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Read More CTA */}
        <div className="mt-8 p-6 rounded-xl gradient-hero">
          <h3 className="font-semibold text-primary-foreground mb-2">
            Continue Your Financial Education
          </h3>
          <p className="text-sm text-primary-foreground/70 mb-4">
            Explore more articles to build your knowledge and make smarter financial decisions.
          </p>
          <button className="inline-flex items-center gap-2 text-sm font-medium text-accent-foreground hover:text-accent-foreground/80 transition-colors">
            Browse All Articles
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
});

BlogContent.displayName = 'BlogContent';

export default BlogContent;
