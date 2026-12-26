const phone = '+7 963 123 0396'

const postalAddress = {
  postalCode: '422605',
  addressCountry: 'RU',
  addressRegion: 'Республика Татарстан (Татарстан)',
  addressLocality: 'м.р-н Лаишевский, г.п. город Лаишево, д. Старая Пристань',
  streetAddress: 'ул. Строителей, д. 7А, кв. 1',
}

export const contacts = {
  phone,
  phoneHref: 'tel:' + phone.replaceAll(' ', ''),
  email: 'kuznetsov358881@yandex.ru',
  postalAddress,
  address: [
    postalAddress.postalCode,
    'Россия',
    postalAddress.addressRegion,
    postalAddress.addressLocality,
    postalAddress.streetAddress,
  ].join(', ').toUpperCase(),
}
