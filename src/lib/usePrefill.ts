import { useEffect, type RefObject } from "react";

/** Fills the "about" and "product" fields from the address, as in /contact?about=visit. */
export function usePrefill(form: RefObject<HTMLFormElement | null>) {
  // Runs again whenever the visitor returns to the page, because Next keeps earlier pages alive.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    for (const name of ["about", "product"]) {
      const value = params.get(name);
      const field = form.current!.elements.namedItem(name);
      if (!value) continue;
      if (field instanceof HTMLInputElement) field.value = value;
      if (field instanceof HTMLSelectElement && [...field.options].some((option) => option.value === value)) field.value = value;
    }
  }, [form]);
}
