import React, { useState } from 'react';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';

interface Props {
  onSubmit: (text: string) => void;
  isSubmitting?: boolean;
  placeholder?: string;
  defaultValue?: string;
}

const CommentForm = ({
  onSubmit,
  isSubmitting,
  placeholder,
  defaultValue = '',
}: Props) => {
  const [text, setText] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
      <Textarea
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isSubmitting}
      />
      <Button
        type="submit"
        disabled={isSubmitting || !text.trim()}
        className="self-end bg-blue-500 hover:bg-blue-600"
      >
        {isSubmitting ? 'Posting...' : 'Post Comment'}
      </Button>
    </form>
  );
};

export default CommentForm;
