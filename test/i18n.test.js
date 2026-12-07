const test = require('node:test');
const assert = require('node:assert/strict');
const I18n = require('..');
test('resolves regional, language, and default messages', () => {
  const i18n = new I18n({config: {get: () => ({messages: {
    en: {hello: 'Hello {name}', bye: 'Goodbye'},
    fr: {hello: 'Bonjour {name}'},
    'fr-CA': {bye: 'Salut'}
  }})}});
  assert.equal(i18n.translate('hello', {locale: 'fr-CA', values: {name: 'Jo'} }), 'Bonjour Jo');
  assert.equal(i18n.translate('bye', {locale: 'fr-CA'}), 'Salut');
  assert.equal(i18n.translate('bye', {locale: 'fr-FR'}), 'Goodbye');
  assert.equal(i18n.translate('missing'), 'missing');
});
