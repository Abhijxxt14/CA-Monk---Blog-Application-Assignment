import { useQuery } from '@tanstack/react-query';
import { getBlogById } from '@/services/api';
import BlogContent from '@/components/BlogContent';
import { Loader2, AlertCircle, ArrowLeft, RefreshCcw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface BlogDetailProps {
  blogId: string;
  onBack?: () => void;
}

const BlogDetail = ({ blogId, onBack }: BlogDetailProps) => {
  const { 
    data: blog, 
    isLoading, 
    isError, 
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['blog', blogId],
    queryFn: () => getBlogById(blogId),
    enabled: !!blogId,
    retry: 2,
    retryDelay: 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to load blog';
    const isOffline = !navigator.onLine;
    
    return (
      <div className="p-4">
        {onBack && (
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        )}
        <Alert variant="destructive" className="mb-3">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Blog</AlertTitle>
          <AlertDescription>
            {isOffline ? 'No internet connection' : errorMessage}
          </AlertDescription>
        </Alert>
        <Button
          onClick={() => refetch()}
          variant="outline"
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

  if (!blog) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Blog not found.</p>
        {onBack && (
          <Button
            variant="outline"
            onClick={onBack}
            className="mt-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Button>
        )}
      </div>
    );
  }

  return (
    <div>
      {onBack && (
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      )}
      <BlogContent post={blog} />
    </div>
  );
};

export default BlogDetail;
