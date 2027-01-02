# Content guidelines

## Who is speaking

**Shakti Healthcare manufactures pharmaceutical raw materials.** That is the whole business. Every page has to be true of a company that makes its own materials.

| Say | Never say |
| --- | --- |
| We make, manufacture, produce, release | We trade, source, distribute, resell or stock |
| Materials we manufacture | Our range, our principals, our partners' products |
| Send an enquiry, plan an audit | Request a quote, get the best price |
| The maker, the manufacturer | A supplier, a one-stop shop |

`npm test` fails if trading words, or the name of another company, appear in the source. Buying our own starting materials may be mentioned only as part of quality control.

## Facts

1. **Samples are for the review only.** Names, numbers, addresses and certificates were made up on 23 December 2026 so the site can be judged as a whole. The footer says so on every page, and search engines are kept out while `site.draft` is true.
2. A made-up value stands in `sample("…")`. Write the real one and take `sample()` away. Never add an unmarked guess.
3. Sample certificates start with SAMPLE, sample email ends in `.example`, and sample telephone numbers start with zeros, so nobody can take them for real or be disturbed by them. A real certificate is named only with its number, authority and date.
4. General statements about how such a plant works are allowed. They are not claims about our equipment. The page says so where it could be misread.
5. The 129 products come from two lists of the company, of 23 December 2026 and 2 January 2027. Names, CAS numbers and pharmacopoeias stand as printed, except for plain slips, which [catalogue.md](catalogue.md) lists. Two CAS numbers are shown as "to be confirmed". Formula and molecular weight come from PubChem.

**Before launch, someone from quality and production should read every page once.** The text describes good practice under ICH Q7. The company has to confirm that it works this way.

## Style

- Short sentences. One idea in each.
- Name the thing: vessel, drum, label, batch record. Not "solutions" or "excellence".
- Explain a technical word the first time, in the same sentence.
- Buttons say what happens: "Prepare email", "Plan an audit".
- No dashes to join sentences, no exclamation marks.

## What the company needs to send

Send them [the client list](client-details.md), also as a [Word file](Shakti-Healthcare-client-details.docx) they can type into. `npm run check:content` shows what is still open.
