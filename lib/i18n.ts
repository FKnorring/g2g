/** Minimal i18n until a library is chosen: all static text lives in messages/en_US.json. */
export function format(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}
