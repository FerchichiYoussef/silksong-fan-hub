import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Page from '../components/Page.jsx';
import FilterBar from '../components/FilterBar.jsx';
import { EmptyState, ErrorState, LoadingGrid } from '../components/States.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { useCatalog } from '../hooks/useCatalog.js';
import { NEWS_CATEGORIES, EASE_OUT } from '../config/site.js';

const CAT = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c.id, c.label]));
const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit' });
const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' });

export default function News() {
  const cat = useCatalog('/news', 'category');
  const [lead, ...rest] = cat.data ?? [];

  return (
    <Page title="News" className="news-page">
      <header className="page-head wrap">
        <SplitHeading as="h1" text="News and updates" onLoad />
        <Reveal as="p" className="lede" delay={0.2}>
          Milestones from the reveal to the release, each dated and sourced. Entries marked Sample are placeholders
          waiting for verified stories.
        </Reveal>
      </header>
      <div className="wrap">
        <FilterBar
          id="news"
          query={cat.query}
          onQuery={cat.onQuery}
          placeholder="Search news"
          options={NEWS_CATEGORIES}
          value={cat.filter}
          onChange={cat.setFilter}
          groupLabel="Filter by category"
          count={cat.data?.length}
          spoilerSwitch={false}
        />
        <div className="catalog">
          {cat.error && <ErrorState error={cat.error} onRetry={cat.retry} />}
          {cat.loading && !cat.data && <LoadingGrid count={4} height={150} className="news-list" />}
          {cat.data && cat.data.length === 0 && <EmptyState title="No news matches" onReset={cat.reset} />}
          {lead && (
            <div className={`news-layout ${cat.loading ? 'is-refreshing' : ''}`}>
              <Link to={`/news/${lead.id}`} className="news-lead">
                <span className="news-lead__date">
                  <span className="news-lead__day tnum">{day.format(new Date(lead.date))}</span>
                  <span className="tnum">{monthYear.format(new Date(lead.date))}</span>
                </span>
                <span className="news-lead__body">
                  <span className="news-lead__title">{lead.title}</span>
                  <span className="news-meta">
                    <span className="tag">{CAT[lead.category]}</span>
                    {lead.sample && <span className="tag tag--sample">Sample content</span>}
                  </span>
                  <span className="news-lead__summary">{lead.summary}</span>
                  <span className="news-lead__more">Read the article <ArrowRight aria-hidden="true" /></span>
                </span>
              </Link>
              <ol className="news-list">
                {rest.map((n, i) => (
                  <motion.li
                    key={n.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.45, ease: EASE_OUT }}
                  >
                    <Link to={`/news/${n.id}`} className="news-item">
                      <time dateTime={n.date} className="news-item__date tnum">
                        {day.format(new Date(n.date))} {monthYear.format(new Date(n.date))}
                      </time>
                      <span className="news-item__body">
                        <span className="news-item__title">{n.title}</span>
                        <span className="news-item__summary">{n.summary}</span>
                        <span className="news-meta">
                          <span className="tag">{CAT[n.category]}</span>
                          {n.sample && <span className="tag tag--sample">Sample content</span>}
                        </span>
                      </span>
                      <ArrowRight className="news-item__arrow" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}
