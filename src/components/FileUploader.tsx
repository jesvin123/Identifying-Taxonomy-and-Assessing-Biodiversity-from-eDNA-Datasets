import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import Card from './Card';
import Button from './Button';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  onFileRemove: () => void;
  selectedFile?: File | null;
  acceptedFileTypes?: string[];
}

const FileUploader = ({
  onFileSelect,
  onFileRemove,
  selectedFile,
  acceptedFileTypes = ['.fasta', '.csv', '.xlsx'],
}: FileUploaderProps) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes,
    maxFiles: 1,
  });

  return (
    <div className="w-full">
      {!selectedFile ? (
        <div
          {...getRootProps()}
          className="w-full cursor-pointer transition-all duration-300"
        >
          <Card
            variant="glass"
            className="flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed border-glass hover:border-primary"
          >
            <input {...getInputProps()} />
            <Upload size={40} className="text-primary mb-4" />
            {isDragActive ? (
              <p className="text-center text-white/70">Drop your file here</p>
            ) : (
              <div className="text-center">
                <p className="text-white/70">
                  Drag & drop your file here, or{' '}
                  <span className="text-primary">browse</span>
                </p>
                <p className="text-sm text-white/50 mt-2">
                  Supported formats: {acceptedFileTypes.join(', ')}
                </p>
              </div>
            )}
          </Card>
        </div>
      ) : (
        <Card variant="glass" className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Upload size={24} className="text-primary" />
            </div>
            <div>
              <p className="font-medium">{selectedFile.name}</p>
              <p className="text-sm text-white/50">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          </div>
          <Button
            variant="glass"
            size="sm"
            onClick={onFileRemove}
            className="hover:text-red-500"
          >
            <X size={20} />
          </Button>
        </Card>
      )}
    </div>
  );
};

export default FileUploader;