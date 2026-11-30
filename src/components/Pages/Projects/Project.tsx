import { ArrowUpRight, Layers } from 'lucide-react';
import { sitePath } from '../../../config';

type Props = {
  url?: string;
  title: string;
  description: string;
  img?: string;
  category: string;
  heading: 'h2' | 'h3';
};

export default function Project({
  url,
  title,
  description,
  img,
  category,
  heading: Heading,
}: Props) {
  return (
    <li className="project">
      <div className={`project-image${img ? ' project-image--artwork' : ''}`}>
        {img ? <img src={sitePath(img)} alt="" loading="lazy" /> : <Layers aria-hidden="true" size={48} />}
      </div>
      <div className="project-copy">
        <p className="eyebrow">{category}</p>
        <Heading>{url ? <a href={url} aria-label={title}>{title} <ArrowUpRight aria-hidden="true" size={18} /></a> : title}</Heading>
        <p>{description}</p>
      </div>
    </li>
  );
}
