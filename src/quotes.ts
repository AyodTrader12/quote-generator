
interface iQuote {
  id:string,
  quote:string,
  author:string,
  tags:string[],
  authorSlug:string,
  dateAdded:string,

}

export type TagName =
  | "action"        | "change"        | "character"
  | "confidence"    | "courage"       | "creativity"
  | "dreams"        | "education"     | "excellence"
  | "failure"       | "fear"          | "forgiveness"
  | "friendship"    | "gratitude"     | "growth"
  | "happiness"     | "hope"          | "humor"
  | "identity"      | "inspirational" | "kindness"
  | "life"          | "love"          | "mindset"
  | "motivational"  | "optimism"      | "peace"
  | "perseverance"  | "philosophy"    | "purpose"
  | "regret"        | "resilience"    | "responsibility"
  | "self-worth"    | "service"       | "sports"
  | "stoicism"      | "strength"      | "success"
  | "truth"         | "wisdom"        | "work";
 

  
 
export type SortOrder = "random" | "alpha" | "date";

import quotesData from "./quote.json"

export const allquotes:iQuote[] = quotesData as iQuote[]
