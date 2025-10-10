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

interface Props {
  post: Post;
  onCancel: () => void;
}

const EditPostForm = ({ post, onCancel }: Props) => {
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
        <div className="flex gap-2">
          <Button type="submit" disabled={isUpdating}>
            {isUpdating ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default EditPostForm;
