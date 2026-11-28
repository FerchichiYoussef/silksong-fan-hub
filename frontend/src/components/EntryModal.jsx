// Detail dialog shared by characters and bosses.
import { MapPin } from 'lucide-react';
import Modal from './Modal.jsx';
import FavButton from './FavButton.jsx';
import Pips from './Pips.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { ROLE_LABELS } from '../config/site.js';

export default function EntryModal({ entry, kind, onClose }) {
  const open = Boolean(entry);
  return (
    <Modal open={open} onClose={onClose} labelledBy="entry-title" size="lg">
      {entry && (
        <div className={`entry entry--${kind}`}>
          <div className="entry__art">
            <Emblem name={entry.emblem} size={260} />
          </div>
          <div className="entry__body">
            <h2 id="entry-title" className="entry__name">{entry.name}</h2>
            {entry.title && <p className="entry__title">{entry.title}</p>}
            <div className="entry__tags">
              {kind === 'characters' && <span className="tag">{ROLE_LABELS[entry.role]}</span>}
              {kind === 'bosses' && <Pips tier={entry.difficulty} />}
              {entry.spoiler && <span className="tag tag--spoiler">Spoiler</span>}
            </div>
            <p className="entry__region"><MapPin aria-hidden="true" /> {entry.region}</p>
            <p className="entry__summary">{entry.summary}</p>
            <h3 className="label entry__subhead">{kind === 'bosses' ? 'How to face it' : 'From the archive'}</h3>
            <ul className="entry__details">
              {entry.details.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <FavButton kind={kind} id={entry.id} name={entry.name} withLabel />
          </div>
        </div>
      )}
    </Modal>
  );
}
