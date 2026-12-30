/** Excel in Portuguese often saves CSV in the old Windows encoding, which breaks accents when read as UTF-8. */
export const readTextFile = async (file: File) => {
  const bytes = await file.arrayBuffer();
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1252').decode(bytes);
  }
};
