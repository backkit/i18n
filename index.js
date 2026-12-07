class I18n {
  constructor({config}) {
    const settings = config?.get('i18n') ?? {};
    this.defaultLocale = Intl.getCanonicalLocales(settings.defaultLocale ?? 'en')[0];
    this.catalogs = new Map();
    for (const [locale, messages] of Object.entries(settings.messages ?? {})) {
      this.add(locale, messages);
    }
  }

  add(locale, messages) {
    const [canonical] = Intl.getCanonicalLocales(locale);
    this.catalogs.set(canonical, {...this.catalogs.get(canonical), ...messages});
  }

  translate(key, {locale = this.defaultLocale, values = {}} = {}) {
    const [canonical] = Intl.getCanonicalLocales(locale);
    const candidates = [canonical, new Intl.Locale(canonical).language, this.defaultLocale];
    for (const candidate of candidates) {
      const catalog = this.catalogs.get(candidate);
      if (catalog && Object.hasOwn(catalog, key)) {
        return catalog[key].replace(/\{([\w]+)\}/g, (original, name) =>
          Object.hasOwn(values, name) ? String(values[name]) : original);
      }
    }
    return key;
  }
}
module.exports = I18n;
