# Being found by answer engines

**Status on 22 December 2026:** the technical part is built: consistent names, other names and CAS numbers on every product, structured data, and pages that read fully without JavaScript. New articles, company facts and outside listings wait for the company and a chemist.

This covers two related things: search results that answer a question directly (AEO), and AI assistants that write an answer from several sources (GEO).

**No one can promise a place in an AI answer.** This plan makes our facts easy to find, read and quote. Google says its AI features need [no special files or markup](https://developers.google.com/search/docs/appearance/ai-features), only pages that are open to search and useful. So we do not make an `llms.txt` or hidden text for robots.

## 1. One set of facts

An assistant trusts a company more when every source says the same thing. These facts live once in [site.ts](../src/config/site.ts) and appear the same everywhere: website, Google Business Profile, trade directories and company registers.

| Fact | State |
| --- | --- |
| Full legal name, and the short name we use | To confirm |
| What we do, in one sentence | Draft below |
| Registered address and plant address | Missing |
| Year founded | Missing |
| Company and tax numbers | Missing |
| Which materials we make and which we trade | Missing |
| Certificates, with number, issuer and expiry date | Missing. Never written without the document |

Draft sentence, true only once the product list is confirmed: "Shakti Pharma & Chemicals supplies active ingredients, excipients, intermediates and solvents to pharmaceutical manufacturers."

## 2. How a page answers

1. **A question as the heading**, in the words a buyer uses.
2. **The answer in the first 40 to 60 words**, complete without the rest of the page.
3. **Then the detail:** a table, a list of steps or a worked example.
4. **The limits:** when the answer does not hold.
5. **Sources**, linked, with official ones first.
6. **Who wrote it and who checked it**, with the date.

Everything is ordinary text in the page. Nothing important sits only in a picture, an animation or a closed panel that needs JavaScript.

Example for "What is the difference between an API and an intermediate?":

> An active pharmaceutical ingredient (API) is the substance that gives a medicine its effect. An intermediate is a material made on the way to an API, and it needs at least one more chemical step before it becomes one. Paracetamol is an API. Para-aminophenol, from which it can be made, is an intermediate.

A chemist must approve every technical answer before it is published.

## 3. Where the answers go

| Page | Questions |
| --- | --- |
| Product | What is it? What is it used for? Which grades do you supply? How is it stored and packed? |
| Category | What are excipients? How do I choose between grades? |
| Quality | Which documents will I receive? What does a certificate of analysis show? |
| Manufacturing | How is an API made? What happens at each stage? |
| About | Who owns the company? Where are the plants? |

A question appears only if buyers ask it and we can answer it. No page gets a list of questions added for search engines.

## 4. New articles, in order

| Order | Article | Supports |
| --- | --- | --- |
| 1 | What is the difference between an API and an intermediate? | Intermediates |
| 2 | How are pharmaceutical raw materials tested? | Quality |
| 3 | What do IP, BP and USP grades mean? | Solvents |
| 4 | What are pharmaceutical excipients? | Excipients |
| 5 | What does GMP require from an API maker? | Manufacturing |
| 6 | What are active pharmaceutical ingredients? | APIs |

One a month is enough. "What does a certificate of analysis show?" becomes a heading in the existing article, not a new page. Article 5 explains the rules and says nothing about our own approvals.

## 5. What makes a page worth quoting

- **Something first hand:** a photograph of the real plant, a real particle size curve, a sample document with the private parts removed.
- **Exact identifiers:** CAS number, molecular formula, synonyms, and the pharmacopoeia names buyers search for.
- **Tables** for comparisons, with a sentence above that says what the table shows.
- **A date** when facts can change.

## 6. Presence elsewhere

| Place | Action | Who |
| --- | --- | --- |
| Google Business Profile | Create with the real address | Company |
| LinkedIn company page | The same name, sentence and address | Company |
| Trade directories already used by buyers | Correct the details, link to the site | Company |
| Industry associations | List only real memberships | Company |

**Never:** invented listings, bought reviews, reviews by staff, copied articles, or claims that an AI recommends us.

## 7. Checking progress

Every three months, ask the same ten buyer questions in Google and in the main assistants. Note whether we are mentioned, whether the facts are right and which page is linked. Wrong facts are corrected at their source first. This shows a direction and is not an exact measure, because answers change from one day to the next.
