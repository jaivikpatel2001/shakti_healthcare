/** The part of page-flip 2.0.7 that components/catalogue/book.ts uses. The package ships no types of its own. */
declare module "page-flip" {
  export class PageFlip {
    constructor(box: HTMLElement, settings: object);
    loadFromHTML(pages: HTMLElement[]): void;
    on(event: "flip" | "changeState", then: (event: { data: unknown }) => void): void;
    getRender(): { render(time: number): void; animation: object | null };
    getSettings(): { width: number; height: number; minWidth: number };
    getState(): "read" | "fold_corner" | "user_fold" | "flipping";
    getCurrentPageIndex(): number;
    update(): void;
    flip(page: number): void;
    flipNext(): void;
    flipPrev(): void;
    turnToPage(page: number): void;
    turnToNextPage(): void;
    turnToPrevPage(): void;
    destroy(): void;
  }
}
