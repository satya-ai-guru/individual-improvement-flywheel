import React from 'react';
import { Download, Printer, CalendarPlus, FolderArchive } from 'lucide-react';
import type { ChapterData } from '../data/types';
import { downloadIcsEvent, openPrintableHomework } from '../utils/exporters';

interface Props {
  chapter: ChapterData;
}

export const HomeworkCard: React.FC<Props> = ({ chapter }) => {
  const { homework } = chapter;
  return (
    <section className="homework-card" id={`homework-${chapter.slug}`} aria-label="Downloadable Homework and Habit Assignment">
      <div className="homework-top">
        <div>
          <div className="kicker" style={{ marginBottom: 4 }}>
            Skill &amp; Habit Assignment · {homework.duration}
          </div>
          <h3 className="homework-title">{homework.title}</h3>
          <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)' }}>
            <strong>Habit Goal:</strong> {homework.habitGoal}
          </p>
        </div>
      </div>

      <ul className="homework-deliverables">
        {homework.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <div className="homework-actions">
        <a
          href={homework.downloadFile}
          download
          className="btn btn-primary btn-sm"
          id={`download-md-${chapter.slug}`}
        >
          <Download size={15} /> Download Homework Pack (.md)
        </a>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => openPrintableHomework(chapter)}
          id={`print-pdf-${chapter.slug}`}
        >
          <Printer size={15} /> Open Printable Worksheet (PDF)
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => downloadIcsEvent(homework.calendarTitle, homework.calendarDescription)}
          id={`calendar-ics-${chapter.slug}`}
        >
          <CalendarPlus size={15} /> Add Habit Block (.ics)
        </button>
        {chapter.slug === 'chapter-09' && (
          <a
            href="./downloads/personal-os-starter-vault.zip"
            download
            className="btn btn-sage btn-sm"
            id="download-vault-zip"
          >
            <FolderArchive size={15} /> Download 7-Folder OS Vault (.zip)
          </a>
        )}
      </div>
    </section>
  );
};
