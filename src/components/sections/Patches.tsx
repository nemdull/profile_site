import type { CSSProperties } from 'react'

import { ExternalLink } from '@/components/ui/ExternalLink'
import { Room } from '@/components/ui/Room'
import { profile } from '@/content'
import { useInView } from '@/lib/hooks'

// ワッペンの傾き（度）。縫い付けたように、少しずつばらつかせる
const TILTS = [-7, 5, -3, 8, -6, 4, -8, 3, -4]

/** 資格。宇宙服に縫い付けるワッペンに見立てて並べる（取った年月は載せない） */
export function Patches() {
  const { certifications } = profile
  const [ref, inView] = useInView<HTMLUListElement>('0px 0px -12% 0px')

  return (
    <Room
      id="certifications"
      title={certifications.title}
      lead={
        <p>
          {certifications.lead}{' '}
          <ExternalLink href={certifications.articleUrl}>{certifications.articleLabel}</ExternalLink>
        </p>
      }
    >
      <ul ref={ref} className="patches" data-inview={inView}>
        {certifications.items.map((item, index) => (
          <li
            key={item.name}
            data-tone={item.tone}
            style={{ '--i': index, '--tilt': `${TILTS[index % TILTS.length]}deg` } as CSSProperties}
          >
            <div className="patch" aria-hidden="true">
              <span className="patch-mark">{item.mark}</span>
            </div>
            <p className="patch-name">{item.name}</p>
          </li>
        ))}
      </ul>
    </Room>
  )
}
