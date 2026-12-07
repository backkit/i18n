# Backkit i18n

Register the service as `services/i18n.js` in your Backkit app. Set `defaultLocale` and a locale-keyed `messages` object in `config/i18n.yml`, or add catalogs with `i18n.add(locale, messages)`.

Pass the request, command, or job locale to `i18n.translate(key, {locale, values})`. Lookup uses the exact locale, then its language, then the configured default. A missing key returns the key itself. Each call chooses its locale independently, so concurrent jobs and requests can use different locales.
