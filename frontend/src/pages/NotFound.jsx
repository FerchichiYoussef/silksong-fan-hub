import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Page from '../components/Page.jsx';
import { Emblem } from '../art/Emblem.jsx';

export default function NotFound() {
  return (
    <Page title="Lost" className="notfound">
      <div className="wrap notfound__inner">
        <Emblem name="thread" size={180} />
        <h1>The thread runs out here</h1>
        <p className="lede">This page isn’t in the archive. It may have moved, or the path was mistyped.</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--silk">Back to the start <ArrowRight /></Link>
          <Link to="/world" className="btn">Explore Pharloom</Link>
        </div>
      </div>
    </Page>
  );
}
