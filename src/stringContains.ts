export function stringContains(
  value: string,
  subString: string,
  ignoreCase: boolean = true,
): boolean {
  if (ignoreCase) {
    return value.toLowerCase().includes(subString.toLowerCase());
  }
  return value.includes(subString);
}
