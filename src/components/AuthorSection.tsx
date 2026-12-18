import React from 'react';
import { Mail, Globe, ExternalLink, HeartHandshake, Building2 } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/chapters';

interface Props {
  compact?: boolean;
}

export const AuthorSection: React.FC<Props> = ({ compact = false }) => {
  return (
    <section className="author-band" aria-label="About the Author" id="about-author">
      <img
        src={AUTHOR_PROFILE.photo}
        alt={`${AUTHOR_PROFILE.name} — ${AUTHOR_PROFILE.role}`}
        className="author-photo"
        loading="lazy"
      />
      <div>
        <div className="kicker" style={{ marginBottom: 4 }}>
          About the Author
        </div>
        <h2 className="author-name">{AUTHOR_PROFILE.name}</h2>
        <p className="author-role">{AUTHOR_PROFILE.role}</p>
        <p className="author-bio-text">{compact ? AUTHOR_PROFILE.shortBio : AUTHOR_PROFILE.extendedBio}</p>
        <div className="author-links">
          <a href={`mailto:${AUTHOR_PROFILE.email}`} id="author-email-link">
            <Mail size={15} /> {AUTHOR_PROFILE.email}
          </a>
          <a href={AUTHOR_PROFILE.profileUrl} target="_blank" rel="noreferrer">
            <Globe size={15} /> Executive Profile
          </a>
          <a href={AUTHOR_PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> LinkedIn
          </a>
          <a href={AUTHOR_PROFILE.g5Url} target="_blank" rel="noreferrer">
            <Building2 size={15} /> G5InfoTech
          </a>
          <a href={AUTHOR_PROFILE.sunriseUrl} target="_blank" rel="noreferrer">
            <HeartHandshake size={15} /> Sunrise Foundation
          </a>
        </div>
      </div>
    </section>
  );
};
