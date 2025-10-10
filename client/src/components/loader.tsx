import React from 'react';

interface LoaderProps {
  size?: number;
  color?: string;
}

export const Loader: React.FC<LoaderProps> = ({
  size = 40,
  color = '#3b82f6',
}) => {
  return (
    <div className="flex justify-center items-center py-8">
      <div
        style={{
          width: size,
          height: size,
          borderColor: `${color} transparent transparent transparent`,
        }}
        className="animate-spin rounded-full border-4 border-solid"
      />
    </div>
  );
};

export default Loader;
