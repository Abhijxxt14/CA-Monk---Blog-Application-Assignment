import { useState, useEffect, useCallback, useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBlog, CreateBlogData } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { validateBlogInput } from '@/lib/security';

interface CreateBlogFormProps {
  onSuccess?: () => void;
}

const CreateBlogForm = ({ onSuccess }: CreateBlogFormProps) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<CreateBlogData>({
    title: '',
    description: '',
    content: '',
    category: [],
    coverImage: '',
  });
  const [categoryInput, setCategoryInput] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitAttempted = useRef(false);

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        content: '',
        category: [],
        coverImage: '',
      });
      setCategoryInput('');
      setValidationErrors({});
      setIsSubmitting(false);
      submitAttempted.current = false;
      
      if (onSuccess) {
        onSuccess();
      }
    },
    onError: () => {
      setIsSubmitting(false);
    },
  });

  // Auto-dismiss success message after 5 seconds
  useEffect(() => {
    if (mutation.isSuccess) {
      const timer = setTimeout(() => {
        mutation.reset();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [mutation]);

  // Validate on input change after first submit attempt
  useEffect(() => {
    if (submitAttempted.current) {
      const validation = validateBlogInput({
        ...formData,
        category: categoryInput,
      });
      setValidationErrors(validation.errors);
    }
  }, [formData, categoryInput]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    submitAttempted.current = true;

    // Prevent double submission
    if (isSubmitting || mutation.isPending) {
      return;
    }

    // Validate all inputs
    const validation = validateBlogInput({
      ...formData,
      category: categoryInput,
    });

    setValidationErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    // Parse and sanitize categories
    const categories = categoryInput
      .split(',')
      .map(cat => cat.trim().toUpperCase())
      .filter(cat => cat.length > 0);

    setIsSubmitting(true);

    mutation.mutate({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      content: formData.content.trim(),
      coverImage: formData.coverImage.trim(),
      category: categories,
    });
  }, [formData, categoryInput, isSubmitting, mutation]);

  const handleChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Create New Blog Post</CardTitle>
        <CardDescription>
          Fill in the details below to create a new blog post
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title (5-200 characters)"
              required
              maxLength={200}
              aria-invalid={!!validationErrors.title}
              aria-describedby={validationErrors.title ? "title-error" : undefined}
            />
            {validationErrors.title && (
              <p id="title-error" className="text-sm text-destructive">
                {validationErrors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter a brief description (10-500 characters)"
              rows={3}
              required
              maxLength={500}
              aria-invalid={!!validationErrors.description}
              aria-describedby={validationErrors.description ? "description-error" : undefined}
            />
            {validationErrors.description && (
              <p id="description-error" className="text-sm text-destructive">
                {validationErrors.description}
              </p>
            )}
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Enter blog content (50-50,000 characters)"
              rows={8}
              required
              maxLength={50000}
              aria-invalid={!!validationErrors.content}
              aria-describedby={validationErrors.content ? "content-error" : undefined}
            />
            {validationErrors.content && (
              <p id="content-error" className="text-sm text-destructive">
                {validationErrors.content}
              </p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Categories *</Label>
            <Input
              id="category"
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
              placeholder="FINANCE, TECH (max 5 categories)"
              required
              aria-invalid={!!validationErrors.category}
              aria-describedby={validationErrors.category ? "category-error" : undefined}
            />
            <p className="text-xs text-muted-foreground">
              Separate categories with commas. Letters only, will be uppercase.
            </p>
            {validationErrors.category && (
              <p id="category-error" className="text-sm text-destructive">
                {validationErrors.category}
              </p>
            )}
          </div>

          {/* Cover Image */}
          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image URL *</Label>
            <Input
              id="coverImage"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              type="url"
              required
              aria-invalid={!!validationErrors.coverImage}
              aria-describedby={validationErrors.coverImage ? "image-error" : undefined}
            />
            <p className="text-xs text-muted-foreground">
              Must be HTTPS from: images.unsplash.com, images.pexels.com, cdn.pixabay.com
            </p>
            {validationErrors.coverImage && (
              <p id="image-error" className="text-sm text-destructive">
                {validationErrors.coverImage}
              </p>
            )}
          </div>

          {/* Success/Error Messages */}
          {mutation.isSuccess && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Blog post created successfully!
              </AlertDescription>
            </Alert>
          )}

          {mutation.isError && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>
                {mutation.error instanceof Error 
                  ? mutation.error.message 
                  : 'Failed to create blog post. Please try again.'}
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex-1"
            >
              {mutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              {mutation.isPending ? 'Creating...' : 'Create Blog Post'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CreateBlogForm;
