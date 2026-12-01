import { Room } from '@/components/ui/Room'
import { profile } from '@/content'

/** 仕事の経歴。「いま」「まえ」を大きく置いて、その横に中身を書く（年は載せない） */
export function Experience() {
  const { experience } = profile

  return (
    <Room id="experience" title={experience.title}>
      <ol className="jobs">
        {experience.items.map((job) => (
          <li key={job.title} className="job">
            <div className="job-when">
              <p className="job-mark" aria-hidden="true">
                {job.mark}
              </p>
              <p className="job-period">
                {job.period}
                {job.now ? <span className="now">いまここ</span> : null}
              </p>
            </div>
            <div className="job-body">
              <h3 className="job-title">{job.title}</h3>
              <p className="job-org">{job.org}</p>
              <p className="job-summary">{job.summary}</p>
              <ul className="job-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="chips" aria-label="使った技術">
                {job.tech.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Room>
  )
}
