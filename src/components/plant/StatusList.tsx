import { statuses } from "@/content/quality";

/** The four labels a container can carry. The dot has the colour of the real sticker. */
export const StatusList = ({ className = "" }: { className?: string }) => (
  <ol className={className}>
    {statuses.map(({ name, colour, text }) => (
      <li key={name} className="grid gap-x-6 gap-y-1 border-t border-steel py-4 sm:grid-cols-[10rem_1fr]">
        <h3 className="flex items-center gap-3 self-start font-plate text-lg font-semibold">
          <span className="size-3.5 shrink-0 rounded-full" style={{ background: colour }} aria-hidden />
          {name}
        </h3>
        <p className="text-muted">{text}</p>
      </li>
    ))}
  </ol>
);
