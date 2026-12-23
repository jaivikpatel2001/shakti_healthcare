import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/components/common/Logo";
import { site } from "@/config/site";
import { catalogue, pageOf } from "@/content/catalogue";
import { principles } from "@/content/company";
import { opening } from "@/content/launch";
import { photos } from "@/content/photos";
import { steps } from "@/content/process";
import { families, inFamily, meets, parentOf, products, standards, type Family, type Product, type Standard } from "@/content/products";
import { gates } from "@/content/quality";
import css from "./Sheets.module.css";

/** A page is an A4 sheet, or a taller one with larger type on a phone. Every size in it follows its width: see Sheets.module.css. */
const Sheet = ({ page, className = "", children }: { page?: number; className?: string; children: ReactNode }) => (
  <article className={css.sheet} data-theme="light" aria-label={page ? `Page ${page}` : undefined}>
    <div className={`${css.inside} ${className}`}>
      {children}
      {page && page > 1 && page < 12 && (
        <div className={css.foot} data-left={page % 2 ? undefined : ""}>
          <span>{page}</span>
          <span>{`${site.name} ${catalogue.title.toLowerCase()}`}</span>
        </div>
      )}
    </div>
  </article>
);

const Picture = ({ src, alt = "", className }: { src: string; alt?: string; className: string }) => (
  <div className={`${css.picture} ${className}`}>
    <Image src={src} alt={alt} fill sizes="(min-width: 64rem) 45vw, 95vw" />
  </div>
);

/** Also stands on the homepage, where the page already has its main heading. */
export const Cover = ({ heading: Heading = "p", page }: { heading?: "h1" | "p"; page?: number }) => (
  <Sheet page={page} className={css.cover}>
    <Logo className={css.logo} />
    <Heading className={css.name}>{catalogue.title}</Heading>
    <p className={css.under}>Active ingredients from our own reactors: steroids and vitamin B12</p>
    <Picture src={photos.steroids.src} className={css.lens} />
    <p className={css.edition}>{catalogue.edition}</p>
  </Sheet>
);

const count = (many: number) => (many === 1 ? "1 product" : `${many} products`);
const NOTE = "To be confirmed: this number stands as our list prints it, and we are checking it.";

const Table = ({ items }: { items: Product[] }) => (
  <>
    {/* The rows are laid out as grids, and Safari forgets what a table is once its rows are not table rows. Hence the roles. */}
    <table role="table" className={css.table}>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader">Product</th>
          <th role="columnheader">CAS number</th>
          <th role="columnheader">Pharmacopoeia</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {items.map(({ id, name, cas, pharmacopoeia, check }) => (
          <tr key={id} role="row">
            <th role="rowheader">{name}</th>
            <td role="cell">
              {cas}
              {check && <small> to be confirmed</small>}
            </td>
            <td role="cell">{pharmacopoeia}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {items.some(({ check }) => check) && <p className={css.note}>{NOTE}</p>}
  </>
);

const steroids = inFamily("steroids");
const developing = inFamily("steroids-under-development");
const vitamins = inFamily("vitamins");
const third = Math.ceil(steroids.length / 3);

/** Molecules the list holds in more than one form: { Betamethasone: ["Dipropionate", ...] }. */
const forms = Object.entries(Object.groupBy(steroids, parentOf))
  .map(([parent, group]) => ({ parent, names: group!.map(({ name }) => name.slice(parent.length + 1)).filter(Boolean).sort() }))
  .filter(({ names }) => names.length > 1);

/** The four rings every steroid shares, drawn to their real angles. */
const Rings = () => (
  <svg viewBox="-98 -262 612 374" className={css.rings} role="img" aria-label="The four joined rings of a steroid, lettered A to D">
    <path d="M0-100 86.6-50V50L0 100-86.6 50V-50ZM86.6-50 173.2-100 259.8-50V50L173.2 100 86.6 50M173.2-100V-200L259.8-250 346.4-200V-100L259.8-50M346.4-200 441.5-230.9 500.3-150 441.5-69.1 346.4-100" />
    {([["A", 0, 0], ["B", 173.2, 0], ["C", 259.8, -150], ["D", 416, -150]] as const).map(([letter, x, y]) => (
      <text key={letter} x={x} y={y}>
        {letter}
      </text>
    ))}
  </svg>
);

const inside: [string, Family][] = [["Steroids", "steroids"], ["Steroids under development", "steroids-under-development"], ["Vitamins", "vitamins"]];

export const Sheets = () => (
  <>
    <Cover heading="h1" page={1} />

    <Sheet page={2} className={css.about}>
      <Picture src={photos.tanks.src} alt={photos.tanks.alt} className={css.top} />
      <h2>Manufacturing is the whole business</h2>
      <p>{site.name} makes active pharmaceutical ingredients, the substances that do the work in a medicine. We run the reactions, grow the crystals, dry the powder, test it and pack it.</p>
      <p>So when your quality team asks how a material was made, the people who answer are the people who made it.</p>
      <h3>In this catalogue</h3>
      <dl className={css.lines}>
        {inside.map(([name, family]) => (
          <div key={family}>
            <dt>{name}</dt>
            <dd>{count(inFamily(family).length)}</dd>
            <dd>page {pageOf(name)}</dd>
          </div>
        ))}
      </dl>
    </Sheet>

    <Sheet page={3} className={css.making}>
      <h2>From raw material to sealed drum</h2>
      <ol>
        {steps.map(({ id, name, does }) => (
          <li key={id}>
            <Picture src={`/images/scope/step-${id}.webp`} className={css.view} />
            <h3>{name}</h3>
            <p>{does}</p>
          </li>
        ))}
      </ol>
    </Sheet>

    <Sheet page={4} className={css.quality}>
      <Picture src={photos.analyst.src} alt={photos.analyst.alt} className={css.corner} />
      <h2>Nobody releases their own work</h2>
      <p>Production makes the batch. A separate quality unit decides whether it may leave. Every batch passes four gates.</p>
      <ol className={css.gates}>
        {gates.map(({ title, when, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>
              <b>{when}.</b> <span>{text}</span>
            </p>
          </li>
        ))}
      </ol>
      <h3>Standards named in this catalogue</h3>
      <dl className={css.lines}>
        {(Object.keys(standards) as Standard[]).map((standard) => (
          <div key={standard}>
            <dt>{standard}</dt>
            <dd>{standards[standard]}</dd>
            <dd>{count(products.filter((product) => meets(product, standard)).length)}</dd>
          </div>
        ))}
      </dl>
    </Sheet>

    <Sheet page={5} className={css.rings4}>
      <h2>Four rings, {steroids.length + developing.length} products</h2>
      <Rings />
      <p>Every product on the next four pages is built on one skeleton: three rings of six atoms and one of five. Chemists letter them A to D.</p>
      <p>What hangs on the rings makes the difference. A fluorine atom can make a steroid act more strongly. An ester such as valerate helps it pass into the skin. A phosphate salt lets it dissolve in water.</p>
      <h3>One molecule, several forms</h3>
      <dl className={css.lines}>
        {forms.map(({ parent, names }) => (
          <div key={parent}>
            <dt>{parent}</dt>
            <dd>{names.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Sheet>

    <Sheet page={6} className={css.list}>
      <header>
        <h2>{families.steroids.name}</h2>
        <p>{steroids.length} products in our current range, with the pharmacopoeias we list for each.</p>
      </header>
      <Table items={steroids.slice(0, third)} />
    </Sheet>

    <Sheet page={7} className={css.list}>
      <Picture src={photos.powder.src} alt={photos.powder.alt} className={css.band} />
      <h2 className="sr-only">{families.steroids.name}, continued</h2>
      <Table items={steroids.slice(third, 2 * third)} />
    </Sheet>

    <Sheet page={8} className={css.list}>
      <h2 className={css.again}>{families.steroids.name}, continued</h2>
      <Table items={steroids.slice(2 * third)} />
    </Sheet>

    <Sheet page={9} className={`${css.list} ${css.developing}`}>
      <header>
        <p className={css.tag}>Under development. Not available yet.</p>
        <h2>{families["steroids-under-development"].name}</h2>
        <p>We are still developing these {developing.length} products. This page shows what we are working on. It is not an offer.</p>
      </header>
      <Table items={developing} />
    </Sheet>

    <Sheet page={10} className={`${css.list} ${css.vitamins}`}>
      <Picture src={photos.cobalamin.src} alt={photos.cobalamin.alt} className={css.top} />
      <header>
        <h2>{families.vitamins.name}</h2>
        <p>{families.vitamins.text}</p>
      </header>
      <Table items={vitamins} />
    </Sheet>

    <Sheet page={11} className={css.promise}>
      <Picture src={photos.drums.src} alt={photos.drums.alt} className={css.side} />
      <h2>What stands behind each drum</h2>
      <dl>
        {principles.map(({ title, text }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </Sheet>

    <Sheet page={12} className={`${css.back} on-deep`}>
      <Logo className={css.logo} />
      <h2>Ask about a product</h2>
      <p>Send us the name or the CAS number and the limits you need.</p>
      <dl>
        <div>
          <dt>Phone and WhatsApp</dt>
          <dd>
            <a href={`tel:${opening.phone.replace(/\s/g, "")}`}>{opening.phone}</a>
          </dd>
        </div>
        <div>
          <dt>Website</dt>
          <dd>
            <a href="https://www.shaktihealthcare.com">www.shaktihealthcare.com</a>
          </dd>
        </div>
      </dl>
      <p className={css.small}>We confirm specification, documents and availability in writing for each enquiry. Products under development are listed for information only.</p>
    </Sheet>
  </>
);
