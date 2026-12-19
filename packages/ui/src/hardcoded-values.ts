const hexColour = /#[0-9a-fA-F]{3,8}\b/;
const colourFunction = /\b(?:rgba?|hsla?)\(/;
const tailwindArbitraryValue = /[\w-]+-\[[^\]\s]+\]/;

const patterns = [hexColour, colourFunction, tailwindArbitraryValue];

export function hasHardcodedValue(source: string): boolean {
  return patterns.some((pattern) => pattern.test(source));
}
