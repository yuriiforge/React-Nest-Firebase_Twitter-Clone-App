import { postSchema, type PostSchema } from '@/lib/schemas/add-post-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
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
import { Button } from '@/components/ui/button';
import { handleAppError } from '@/lib/utils/handleAppError';
import { postService } from '@/services/post-service';
import { useMutation } from '@tanstack/react-query';
import { queryClient } from '@/config/query-client-config';
import toast from 'react-hot-toast';
import { QUERY_KEYS } from '@/lib/constants/query-keys';

const AddNewPost = () => {
  const form = useForm<PostSchema>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      description: '',
      photo: undefined,
    },
  });

  const [preview, setPreview] = useState<string | null>(null);

  const { mutate: createPost, isPending } = useMutation({
    mutationFn: (data: PostSchema) => postService.createPost(data),
    onSuccess: () => {
      toast.success('Post created successfully!');
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.POSTS] });
      form.reset();
      setPreview(null);
    },
    onError: (error) => {
      handleAppError(error, 'Failed to create post');
    },
  });

  const onSubmit = (data: PostSchema) => {
    createPost(data);
  };
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6 bg-gray-800 p-6 rounded-xl shadow-md"
      >
        {/* Title */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-300">Title</FormLabel>
              <FormControl>
                <Input
                  className="bg-gray-900 border-gray-700 text-white focus:border-blue-400 focus:ring-blue-400"
                  placeholder="Enter post title"
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-300">Description</FormLabel>
              <FormControl>
                <Textarea
                  className="bg-gray-900 border-gray-700 text-white focus:border-blue-400 focus:ring-blue-400 min-h-[100px]"
                  placeholder="Write your post details..."
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        {/* Photo */}
        <FormField
          control={form.control}
          name="photo"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-300">Photo </FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  className="bg-gray-900 border-gray-700 text-gray-300 file:text-gray-200 file:bg-gray-700 file:border-0 file:px-3 file:py-1 file:rounded-md file:hover:bg-gray-600"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    field.onChange(file);

                    if (file) {
                      const objectUrl = URL.createObjectURL(file);
                      setPreview(objectUrl);
                    } else {
                      setPreview(null);
                    }
                  }}
                />
              </FormControl>
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-3 rounded-md max-h-40 object-cover border border-gray-700"
                />
              )}

              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isPending}
          className="self-start bg-blue-500 hover:bg-blue-600 text-white"
        >
          Create Post
        </Button>
      </form>
    </Form>
  );
};

export default AddNewPost;
