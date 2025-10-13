import type { PostSortOptions } from '@/types/post-sort-options';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface PostFilterSelectProps {
  filter: PostSortOptions;
  onChange: (val: PostSortOptions) => void;
}

export const PostFilterSelect = ({
  filter,
  onChange,
}: PostFilterSelectProps) => (
  <div className="flex justify-end mb-4">
    <label className="text-sm font-medium text-muted-foreground mb-1 mt-2 mr-3">
      Filter by
    </label>
    <Select
      value={filter}
      onValueChange={(val) => onChange(val as PostSortOptions)}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Filter posts" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="createdAt">Most Recent</SelectItem>
        <SelectItem value="likes">Most Liked</SelectItem>
        <SelectItem value="comments">Most Commented</SelectItem>
        <SelectItem value="dislikes">Most Disliked</SelectItem>
      </SelectContent>
    </Select>
  </div>
);
