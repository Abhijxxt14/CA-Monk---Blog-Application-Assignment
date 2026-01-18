import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import BlogList from '@/components/BlogList';
import BlogDetail from '@/components/BlogDetail';
import CreateBlogForm from '@/components/CreateBlogForm';
import Footer from '@/components/Footer';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const BlogsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(
    searchParams.get('id') || null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(
    searchParams.get('action') === 'create'
  );

  // Sync URL with state
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedBlogId) {
      params.set('id', selectedBlogId);
    }
    if (showCreateForm) {
      params.set('action', 'create');
    }
    
    // Only update if params actually changed
    const currentParams = searchParams.toString();
    const newParams = params.toString();
    if (currentParams !== newParams) {
      setSearchParams(params, { replace: true });
    }
  }, [selectedBlogId, showCreateForm]);

  const handleBlogSelect = (blogId: string) => {
    setSelectedBlogId(blogId);
    setShowCreateForm(false);
    setMobileMenuOpen(false);
  };

  const handleCreateSuccess = () => {
    setShowCreateForm(false);
  };

  const handleCreateClick = () => {
    setShowCreateForm(true);
    setSelectedBlogId(null);
  };

  const handleCancelCreate = () => {
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onMenuClick={() => setMobileMenuOpen(true)} />

      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-20 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Blog Posts</h2>
                <Button
                  size="sm"
                  onClick={handleCreateClick}
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New
                </Button>
              </div>
              <div className="max-h-[calc(100vh-180px)] overflow-y-auto pr-2">
                <BlogList
                  onSelectBlog={handleBlogSelect}
                  activeBlogId={selectedBlogId || undefined}
                />
              </div>
            </div>
          </aside>

          {/* Sidebar - Mobile */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetContent side="left" className="w-80 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Blog Posts</h2>
                <Button
                  size="sm"
                  onClick={() => {
                    handleCreateClick();
                    setMobileMenuOpen(false);
                  }}
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New
                </Button>
              </div>
              <BlogList
                onSelectBlog={handleBlogSelect}
                activeBlogId={selectedBlogId || undefined}
              />
            </SheetContent>
          </Sheet>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {showCreateForm ? (
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <h1 className="text-2xl font-bold">Create New Blog</h1>
                  <Button
                    variant="outline"
                    onClick={handleCancelCreate}
                  >
                    Cancel
                  </Button>
                </div>
                <CreateBlogForm onSuccess={handleCreateSuccess} />
              </div>
            ) : selectedBlogId ? (
              <BlogDetail 
                blogId={selectedBlogId}
                onBack={() => setSelectedBlogId(null)}
              />
            ) : (
              <div className="text-center py-20">
                <h2 className="text-2xl font-semibold mb-4">Welcome to CA MONK Blog</h2>
                <p className="text-muted-foreground mb-6">
                  Select a blog post from the sidebar to start reading, or create a new one.
                </p>
                <Button
                  onClick={handleCreateClick}
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create Your First Blog
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogsPage;
