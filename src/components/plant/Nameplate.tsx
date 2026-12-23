
/** The plate on a machine, used for the plant's own figures. A figure the company has not confirmed stays on hold. */
export const Nameplate = ({ title, rows }: { title: string; rows: readonly (readonly [string, string])[] }) => (
  <div className="rounded-br-[2.75rem] border border-steel bg-floor p-7 sm:p-9">
    <h3 className="subhead">{title}</h3>
    <dl className="mt-4">
      {rows.map(([name, value]) => (
        <div key={name} className="grid items-baseline gap-x-6 gap-y-1 border-t border-steel py-3 sm:grid-cols-[1fr_1.15fr]">
          <dt className="text-muted">{name}</dt>
          <dd>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  </div>
);
