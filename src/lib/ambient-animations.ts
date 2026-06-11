export const ambientCodeSnippets = [
  { text: "const product = await build();", top: "8%", left: "4%", size: 13, delay: 0 },
  { text: "export default function App()", top: "18%", left: "72%", size: 12, delay: 1.2 },
  { text: "interface Product {", top: "32%", left: "12%", size: 11, delay: 2.4 },
  { text: "  scale: 'infinite',", top: "35%", left: "14%", size: 10, delay: 2.6 },
  { text: "}", top: "38%", left: "12%", size: 10, delay: 2.8 },
  { text: "return <Experience />", top: "52%", left: "78%", size: 12, delay: 0.8 },
  { text: "await deploy(prod);", top: "62%", left: "6%", size: 11, delay: 3.1 },
  { text: ".map(transform)", top: "70%", left: "65%", size: 10, delay: 1.8 },
  { text: "type Props = {", top: "82%", left: "22%", size: 11, delay: 2.2 },
  { text: "useState<Product>()", top: "88%", left: "58%", size: 10, delay: 3.5 },
  { text: "git push origin main", top: "14%", left: "42%", size: 10, delay: 4 },
  { text: "npm run ship", top: "46%", left: "48%", size: 11, delay: 1.5 },
  { text: "className={cn(", top: "58%", left: "38%", size: 10, delay: 2.9 },
  { text: "async () => {", top: "76%", left: "84%", size: 11, delay: 0.4 },
];

export const ambientSymbols = [
  { kind: "bracket" as const, text: "{ }", top: "12%", left: "88%", size: 28, delay: 0 },
  { kind: "bracket" as const, text: "</>", top: "28%", left: "3%", size: 24, delay: 1.5 },
  { kind: "bracket" as const, text: "=>", top: "44%", left: "92%", size: 22, delay: 2.8 },
  { kind: "bracket" as const, text: "[ ]", top: "68%", left: "8%", size: 20, delay: 1.1 },
  { kind: "bracket" as const, text: "( )", top: "80%", left: "72%", size: 26, delay: 3.2 },
  { kind: "ring" as const, top: "22%", left: "55%", size: 64, delay: 0.6 },
  { kind: "ring" as const, top: "55%", left: "18%", size: 48, delay: 2.1 },
  { kind: "square" as const, top: "38%", left: "82%", size: 40, delay: 1.7 },
  { kind: "square" as const, top: "72%", left: "45%", size: 56, delay: 3.8 },
  { kind: "dot" as const, top: "16%", left: "28%", size: 8, delay: 0.3 },
  { kind: "dot" as const, top: "48%", left: "8%", size: 6, delay: 2.5 },
  { kind: "dot" as const, top: "64%", left: "92%", size: 10, delay: 1.9 },
  { kind: "cross" as const, top: "86%", left: "38%", size: 24, delay: 4.2 },
  { kind: "hex" as const, top: "8%", left: "62%", size: 36, delay: 2.4 },
];

export type AmbientSymbol = (typeof ambientSymbols)[number];
