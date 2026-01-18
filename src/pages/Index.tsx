import { useState } from "react";
import Navbar from "@/components/Navbar";
import BlogSidebar from "@/components/BlogSidebar";
import BlogContent from "@/components/BlogContent";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogPosts";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [activePost, setActivePost] = useState(blogPosts[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex w-full">
        {/* Sidebar */}
        <BlogSidebar
          posts={blogPosts}
          activePostId={activePost.id}
          onPostSelect={setActivePost}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {/* Mobile Sidebar Toggle */}
          <div className="lg:hidden flex items-center gap-3 p-4 border-b border-border bg-card">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              className="gap-2"
            >
              <Menu className="w-4 h-4" />
              Browse Articles
            </Button>
            <span className="text-sm text-muted-foreground">
              {blogPosts.length} articles
            </span>
          </div>

          {/* Blog Content */}
          <div className="p-6 md:p-8 lg:p-10">
            <BlogContent post={activePost} />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Index;
