import { useState } from 'react';
import { useCourseStore } from '@features/Course';
import { readTextFile } from '../utils/readTextFile';
import type { IImportPreview, TImporter } from '../utils/importers';

/** Reads the file, shows what will change and only then applies it. */
export const useImport = () => {
  const [preview, setPreview] = useState<IImportPreview | null>(null);
  const [error, setError] = useState('');

  const read = async (file: File, importer: TImporter) => {
    setError('');
    try {
      setPreview(importer(await readTextFile(file), useCourseStore.getState().data));
    } catch (reason) {
      setError(`Nada foi alterado. ${reason instanceof Error ? reason.message : ''}`);
    }
  };

  const confirm = () => {
    if (preview) useCourseStore.getState().update(preview.change);
    setPreview(null);
  };

  return { preview, setPreview, error, read, confirm };
};
