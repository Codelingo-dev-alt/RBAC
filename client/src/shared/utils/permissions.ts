export const hasAnyAccess = (
  permissions: string[] = [],
  pages: string[] = [],
  required: string[] = []
) => {
  if (required.length === 0) return true;

  const granted = new Set([...permissions, ...pages]);
  return required.some((key) => granted.has(key));
};
