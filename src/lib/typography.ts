/**
 * Converts a plaintext string with spaces into a "slug" with no spaces, replaced by dashes
 * @param str A string with whitespace in it
 * @returns A string where all whitespace has been converted to dashes
 */
export const stringToSlug = (str: string) => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
