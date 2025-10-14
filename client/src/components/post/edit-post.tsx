import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '../ui/button';
import type { Post } from '@/types/post';
import { postSchema, type PostSchema } from '@/lib/schemas/add-post-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { queryClient } from '@/config/query-client-config';
import { postService } from '@/services/post-service';
import ImagePicker from '../ui/image-picker';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';

interface Props {
  post: Post;
  onCancel: () => void;
}

const EditPostForm = ({ post, onCancel }: Props) => {
  const navigate = useNavigate();
  const form = useForm<PostSchema>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: post.title,
      description: post.description,
      photo: undefined,
    },
  });

  const { mutate: updatePost, isPending: isUpdating } = useMutation({
    mutationFn: (data: PostSchema) => postService.updatePost(post.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.SINGLE_POST, post.id],
      });
      onCancel();
    },
    onError: (error) => {
      console.error('Failed to update post:', error);
    },
  });

  const { mutate: deletePost, isPending: isDeleting } = useMutation({
    mutationFn: () => postService.deletePost(post.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ALL_POSTS] });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.SINGLE_POST, post.id],
      });
      onCancel();

      navigate(ROUTES.FEED);
    },
    onError: (error) => {
      console.error('Failed to delete post:', error);
    },
  });

  const onSubmit = (data: PostSchema) => {
    updatePost(data);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea rows={8} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="photo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Update Photo (Optional)</FormLabel>
              <FormControl>
                <ImagePicker onImageChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-between gap-2">
          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={isUpdating}
              className="bg-blue-500 hover:bg-blue-600"
            >
              {isUpdating ? 'Saving...' : 'Save Changes'}
            </Button>

            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          </div>
          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting}
            onClick={() => {
              if (confirm('Are you sure you want to delete this post?')) {
                deletePost();
              }
            }}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default EditPostForm;
