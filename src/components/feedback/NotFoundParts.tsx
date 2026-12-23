"use client";

import dynamic from "next/dynamic";

/** Next sends the 404 page along with every other page, so its scripts are split off and load only when it is shown. */
export const LostAtom = dynamic(() => import("./LostAtom").then((file) => file.LostAtom), {
  ssr: false,
  loading: () => <div className="mb-17 aspect-18/9 max-h-[46svh] w-full lg:max-h-none" />,
});
export const QuickSearch = dynamic(() => import("@/components/ui/QuickSearch").then((file) => file.QuickSearch));
