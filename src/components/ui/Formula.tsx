/** Sets the counts in a chemical formula as subscripts: C8H9NO2, (C6H10O5)n. */
export function Formula({ children }: { children: string }) {
  return children.split(/(\d+|n$)/).map((part, i) =>
    i % 2 ? (
      <sub key={i} className="text-[0.62em] leading-none">
        {part}
      </sub>
    ) : (
      part
    ),
  );
}
