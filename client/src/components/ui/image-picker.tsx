import { useState } from 'react';
import { Button } from './button';

interface Props {
  value?: File;
  onImageChange: (file?: File) => void;
}

const ImagePicker = ({ onImageChange }: Props) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('File too big! Max 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      onImageChange(file);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full ">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="border border-gray-700 px-2 py-1 rounded-md bg-gray-900 hover:bg-gray-700 text-white w-full cursor-pointer"
      />
      {selectedImage && (
        <>
          <img
            src={selectedImage}
            alt="Preview"
            className="w-32 h-32 object-cover rounded-full"
          />
          <Button
            className="px-4 py-2 rounded bg-blue-500 hover:bg-blue-600 text-white"
            onClick={() => setSelectedImage(null)}
          >
            Remove my choice
          </Button>
        </>
      )}
    </div>
  );
};

export default ImagePicker;
