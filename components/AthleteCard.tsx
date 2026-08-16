import Image from "next/image";

export type AthleteProfile = {
  photo: string;
  photoAlt: string;
  number: number | string;
  name: string;
  fullName: string;
  position: string;
  age?: number;
  nationality?: string;
};

type AthleteCardProps = {
  athlete: AthleteProfile;
};

export function AthleteCard({ athlete }: AthleteCardProps) {
  const details = [athlete.age ? `${athlete.age} anos` : null, athlete.nationality]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="athlete-card">
      <span className="athlete-number" aria-hidden="true">{athlete.number}</span>
      <div className="athlete-photo">
        <Image
          alt={athlete.photoAlt}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 1050px) 50vw, 25vw"
          src={athlete.photo}
        />
      </div>
      <div className="athlete-info">
        <p>{athlete.position}</p>
        <h3>{athlete.name}</h3>
        <span>{athlete.fullName}</span>
        {details ? <small>{details}</small> : null}
      </div>
    </article>
  );
}
