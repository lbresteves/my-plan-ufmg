import { useRef } from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@shared/components';
import { FileInput } from './styles/Settings.styled';

interface IFileButtonProps {
  label: string;
  accept: string;
  onSelect: (file: File) => void;
}

export const FileButton = ({ label, accept, onSelect }: IFileButtonProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button variant="outline" onClick={() => inputRef.current?.click()}>
        <Upload /> {label}
      </Button>
      <FileInput
        ref={inputRef}
        type="file"
        accept={accept}
        aria-label={label}
        tabIndex={-1}
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Cleared so the same file can be picked again after fixing it
          event.target.value = '';
          if (file) onSelect(file);
        }}
      />
    </>
  );
};
