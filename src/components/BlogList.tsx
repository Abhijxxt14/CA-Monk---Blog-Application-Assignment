import { useQuery } from '@tanstack/react-query';
import { getAllBlogs } from '@/services/api';
import BlogCard from '@/components/BlogCard';
import { Loader2, AlertCircle, RefreshCcw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface BlogListProps {
  onSelectBlog: (blogId: string) => void;
  activeBlogId?: string;
}

const BlogList = ({ onSelectBlog, activeBlogId }: BlogListProps) => {
  const { 
    data: blogs, 
    isLoading, 
    isError, 
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['blogs'],
    queryFn: getAllBlogs,
    retry: 2,
    retryDelay: 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Loading blogs...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to load blogs';
    const isOffline = !navigator.onLine;
    
    return (
      <div className="p-4 space-y-3">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Blogs</AlertTitle>
          <AlertDescription>
            {isOffline ? 'No internet connection' : errorMessage}
          </AlertDescription>
        </Alert>
        <Button
          onClick={() => refetch()}
          variant="outline"
          size="sm"
          className="w-full"
          disabled={isRefetching}
        >
          {isRefetching ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Retrying...
            </>
          ) : (
            <>
              <RefreshCcw className="w-4 h-4 mr-2" />
              Try Again
            </>
          )}
        </Button>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No blogs found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          post={blog}
          isActive={activeBlogId === blog.id}
          onClick={() => onSelectBlog(blog.id)}
        />
      ))}
    </div>
  );
};

export default BlogList;
