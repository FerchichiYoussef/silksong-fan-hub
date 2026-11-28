import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Page from '../components/Page.jsx';
import { ErrorState } from '../components/States.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { useApi } from '../hooks/useApi.js';
import { NEWS_CATEGORIES } from '../config/site.js';

const CAT = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c.id, c.label]));
const long = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Article() {
  const { id } = useParams();
  const { data: a, loading, error, retry } = useApi(`/news/${encodeURIComponent(id)}`);

  return (
    <Page title={a?.title ?? 'News'} className="article-page">
      <article className="wrap article">
        <Link to="/news" className="btn btn--quiet article__back"><ArrowLeft /> All news</Link>
        {loading && (
          <div aria-busy="true">
            <div className="skeleton" style={{ height: 64, maxWidth: 640 }} />
            <div className="skeleton" style={{ height: 220, marginTop: 24, maxWidth: 640 }} />
          </div>
        )}
        {error && (
          error.status === 404 ? (
            <div className="state">
              <h2>That article isn’t in the archive</h2>
              <p>It may have been renamed or removed.</p>
              <Link to="/news" className="btn btn--small">Back to news</Link>
            </div>
          ) : <ErrorState error={error} onRetry={retry} />
        )}
        {a && (
          <Reveal>
            <header className="article__head">
              <h1>{a.title}</h1>
              <p className="news-meta">
                <time dateTime={a.date} className="article__date tnum">{long.format(new Date(a.date))}</time>
                <span className="tag">{CAT[a.category]}</span>
                {a.sample && <span className="tag tag--sample">Sample content, not real news</span>}
              </p>
            </header>
            <p className="article__lede">{a.summary}</p>
            <div className="article__body">
              {a.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <p className="article__source"><span className="label">Source</span> {a.source}</p>
          </Reveal>
        )}
      </article>
    </Page>
  );
}
