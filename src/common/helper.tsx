export const title = (str: string) => {
  if (!str) return "";

  return str
    .split(" ")
    .map((word) =>
      word.length === 1 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)
    )
    .join(" ");
};