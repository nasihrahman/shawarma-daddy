import Image from 'next/image'

export default function OutletPhoto({ outlet }) {
  return (
    <div className={`loc-img ${outlet.tone}`}>
      <Image
        className="loc-outlet-photo"
        src={outlet.photo}
        alt={outlet.photoAlt}
        fill
        sizes="(max-width: 730px) 88vw, 640px"
        style={{ objectPosition: outlet.photoPosition }}
      />
    </div>
  )
}
