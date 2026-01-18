import { memo, useCallback } from "react";
import { BlogPost } from "@/data/blogPosts";
import { Calendar, User } from "lucide-react";
import { formatDateSafe } from "@/lib/security";

interface BlogCardProps {
  post: BlogPost;
  isActive: boolean;
  onClick: () => void;
}

const BlogCard = memo(({ post, isActive, onClick }: BlogCardProps) => {
  const handleClick = useCallback(() => {
    onClick();
  }, [onClick]);

  // Defensive: Ensure category is always an array
  const categories = Array.isArray(post.category) 
    ? post.category 
    : typeof post.category === 'string' 
    ? [post.category] 
    : [];

  return (
    <article
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      className={`
        group cursor-pointer p-4 rounded-lg border transition-all duration-200
        ${isActive 
          ? "bg-accent/10 border-accent/30 shadow-card-hover" 
          : "bg-card border-border hover:border-accent/20 hover:shadow-card"
        }
      `}
    >
      {/* Category Badges */}
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        {categories.map((cat, index) => (
          <span key={index} className={`
            text-xs font-medium px-2.5 py-1 rounded-full transition-colors
            ${isActive 
              ? "bg-accent/20 text-accent" 
              : "bg-muted text-muted-foreground group-hover:bg-accent/10 group-hover:text-accent"
            }
          `}>
            {cat}
          </span>
        ))}
      </div>

      {/* Date */}
      <div className="flex items-center gap-1.5 mb-2">
        <Calendar className="w-3 h-3 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          {formatDateSafe(post.date)}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-1.5 mb-2">
        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-accent/20">
          <User className="w-3 h-3 text-accent" />
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {post.author}
        </span>
      </div>

      {/* Title */}
      <h3 className={`
        font-semibold text-sm leading-snug mb-2 transition-colors line-clamp-2
        ${isActive 
          ? "text-foreground" 
          : "text-foreground/90 group-hover:text-foreground"
        }
      `}>
        {post.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
        {post.description}
      </p>
    </article>
  );
});

BlogCard.displayName = 'BlogCard';

export default BlogCard;
