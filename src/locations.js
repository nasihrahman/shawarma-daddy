import aluvaPhoto from './assets/images.jpeg'
import kakkanadPhoto from './assets/kkd.webp'
import edp2 from './assets/edp2.webp'
import wraps from './assets/special-sauce.webp'

function formatHour(hour) {
  return `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`
}

export const locations = [
  {
    name: 'Kakkanad',
    slug: 'kakkanad',
    street: 'CS Jerald Road, Rajagiri Valley',
    locality: 'Kakkanad, Kochi',
    postalCode: '682037',
    opens: 11,
    closes: 3,
    mapUrl: 'https://maps.app.goo.gl/nYuNKNY9Vz4TNEUEA',
    phone: '+91 79943 44405',
    tone: 'yellow',
    photo: kakkanadPhoto,
    photoAlt: 'Shawarma Daddy storefront in Kakkanad',
    photoPosition: 'center 57%',
  },
  {
    name: 'Edappally',
    slug: 'edappally',
    street: 'NH Bypass Road, near Oberon Mall',
    locality: 'Edappally, Kochi',
    postalCode: '682024',
    opens: 13,
    closes: 2,
    mapUrl: 'https://maps.app.goo.gl/11tHigpHYxry2iN56',
    phone: '+91 79943 33391',
    tone: 'red',
    photo: edp2,
    photoAlt: 'Shawarma Daddy in Edappally',
    photoPosition: 'center 21%',
  },
  {
    name: 'Aluva',
    slug: 'aluva',
    street: 'Near Premam Bridge, Uliyannoor',
    locality: 'Aluva',
    postalCode: '683108',
    opens: 12,
    closes: 0,
    mapUrl: 'https://www.google.com/maps/place/Shawarma+Daddy+Aluva/@10.1059094,76.3435086,17z/data=!3m1!4b1!4m6!3m5!1s0x3b080f7fdbeecf2f:0xff765ad097d1f47f!8m2!3d10.1059094!4d76.3460889!16s%2Fg%2F11zfj7577q',
    phone: '+91 99952 50153',
    tone: 'blue',
    photo: aluvaPhoto,
    photoAlt: 'Shawarma Daddy storefront in Aluva',
  },
  {
    name: 'MG Road',
    slug: 'mg-road',
    street: 'Safa Complex, Pai Brothers Lane',
    locality: 'MG Road, Kochi',
    postalCode: '682035',
    opens: 12,
    closes: 3,
    mapUrl: 'https://maps.app.goo.gl/MxT5JKNjt2zFh9mZ8',
    phone: '+91 99955 59650',
    tone: 'yellow',
    photo: wraps,
    photoAlt: 'Chicken shawarma wraps with garlic sauce',
  },
].map(outlet => ({
  ...outlet,
  path: `/locations/${outlet.slug}`,
  lines: [outlet.street, `${outlet.locality}, Kerala ${outlet.postalCode}`],
  hours: `Daily · ${formatHour(outlet.opens)} – ${formatHour(outlet.closes)}`,
}))

export function outletMapUrl(outlet) {
  if (outlet.mapUrl) return outlet.mapUrl

  const query = ['Shawarma Daddy', outlet.name, ...outlet.lines].join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function outletPhoneUrl(outlet) {
  return `tel:${outlet.phone.replace(/\s/g, '')}`
}
