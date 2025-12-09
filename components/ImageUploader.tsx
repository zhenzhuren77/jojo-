import React, { useRef } from 'react';
import { Upload, Camera, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  selectedImage: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      onImageSelect(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="w-full h-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`
          relative overflow-hidden cursor-pointer transition-all duration-300 group
          h-full w-full
          ${selectedImage ? '' : 'border-4 border-dashed border-neutral-700 hover:border-purple-500'}
          bg-neutral-900 jojo-border
        `}
      >
        {selectedImage ? (
          <>
            <img 
              src={selectedImage} 
              alt="Preview" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-opacity"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <p className="font-jojo text-3xl text-yellow-400 drop-shadow-md mb-2">更换主体</p>
                 <Upload size={32} className="text-white" />
            </div>
            <div className="absolute bottom-0 left-0 bg-yellow-400 text-black px-4 py-1 font-bold transform -skew-x-12 -ml-2 mb-4 shadow-lg">
                原图 (ORIGINAL)
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 bg-neutral-800 rounded-full flex items-center justify-center mb-6 border-4 border-neutral-700 group-hover:border-purple-500 group-hover:scale-110 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)]">
               <Camera size={32} className="text-neutral-400 group-hover:text-purple-400" />
            </div>
            <h3 className="font-jojo text-3xl text-white mb-2 tracking-wide group-hover:text-yellow-400 transition-colors">
                上传照片
            </h3>
            <p className="text-neutral-500 max-w-xs">
                拖拽或点击选择要觉醒替身的对象
            </p>
            
            {/* Corner decors */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-purple-600"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-purple-600"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-purple-600"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-purple-600"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;