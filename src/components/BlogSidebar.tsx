import { BlogPost } from "@/data/blogPosts";
import BlogCard from "./BlogCard";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogSidebarProps {
  posts: BlogPost[];
  activePostId: string;
  onPostSelect: (post: BlogPost) => void;
  isOpen: boolean;
  onClose: () => void;
}

const BlogSidebar = ({ posts, activePostId, onPostSelect, isOpen, onClose }: BlogSidebarProps) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-16 lg:top-16 left-0 z-50 lg:z-0
        h-[calc(100vh-4rem)] w-80 lg:w-80
        bg-card border-r border-border
        transform transition-transform duration-300 ease-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Latest Articles</h2>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-muted-foreground hover:text-foreground"
            onClick={onClose}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </div>

        {/* Posts List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {posts.map((post, index) => (
            <div
              key={post.id}
              className="animate-slide-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <BlogCard
                post={post}
                isActive={post.id === activePostId}
                onClick={() => {
                  onPostSelect(post);
                  onClose();
                }}
              />
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default BlogSidebar;
