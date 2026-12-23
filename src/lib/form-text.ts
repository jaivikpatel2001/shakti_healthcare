/** Turns a filled form into an email: one line per field, ticked boxes with the same name on one line, empty fields left out. */
export function formText(data: FormData, subject: string) {
  const lines = new Map<string, string>();
  for (const [name, value] of data) {
    const text = String(value).trim();
    if (text) lines.set(name, lines.has(name) ? `${lines.get(name)}, ${text}` : text);
  }
  const chosen = lines.get("Subject");
  lines.delete("Subject");
  return { subject: chosen ?? subject, body: [...lines].map(([name, text]) => `${name}: ${text}`).join("\n") };
}
