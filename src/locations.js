import aluvaPhoto from './assets/images.jpeg'
import kakkanadPhoto from './assets/kkd.webp'
import edp2 from './assets/edp2.webp'

export const locations = [
  {
    name: 'Kakkanad',
    lines: ['CS Jerald Road, Rajagiri Valley', 'Kakkanad, Kochi, Kerala 682037'],
    mapUrl: 'https://maps.app.goo.gl/nYuNKNY9Vz4TNEUEA',
    phone: '+91 79943 44405',
    tone: 'yellow',
    photo: kakkanadPhoto,
    photoAlt: 'Shawarma Daddy storefront in Kakkanad',
    photoPosition: 'center 57%',
  },
  {
    name: 'Edappally',
    lines: ['NH Bypass Road, near Oberon Mall', 'Edappally, Kochi, Kerala 682024'],
    mapUrl: 'https://maps.app.goo.gl/11tHigpHYxry2iN56',
    phone: '+91 79943 33391',
    tone: 'red',
    photo: edp2,
    photoPosition: 'center 21%',
  },
  {
    name: 'Aluva',
    lines: ['Near Premam Bridge, Uliyannoor', 'Aluva, Kerala 683108'],
    mapUrl: 'https://maps.app.goo.gl/NjUSvPbRzexmadBD9',
    phone: '+91 99952 50153',
    tone: 'blue',
    photo: aluvaPhoto,
    photoAlt: 'Shawarma Daddy storefront in Aluva',
  },
  {
    name: 'MG Road',
    lines: ['Safa Complex, Pai Brothers Lane', 'MG Road, Kochi, Kerala 682035'],
    mapUrl: 'https://maps.app.goo.gl/MxT5JKNjt2zFh9mZ8',
    phone: '+91 99955 59650',
    tone: 'yellow',
    photo: aluvaPhoto,
  },
]

export function outletMapUrl(outlet) {
  if (outlet.mapUrl) return outlet.mapUrl

  const query = ['Shawarma Daddy', outlet.name, ...outlet.lines].join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function outletPhoneUrl(outlet) {
  return `tel:${outlet.phone.replace(/\s/g, '')}`
}
