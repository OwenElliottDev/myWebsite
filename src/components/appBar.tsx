import { Link, useLocation } from 'react-router';
import React, { useEffect, useState } from 'react';
import { useHomepageStore } from '@/store/homepageStore';
import UISwitch from './UISwitch';

interface AppBarElementData {
  text: string;
  link: string;
}

const appBarElements: AppBarElementData[] = [
  { text: 'Home', link: '/' },
  { text: 'Articles', link: '/articles' },
  { text: 'Papers', link: '/papers' },
];

const ARTICLE_SCROLL_THRESHOLD = 24;

type AppBarProps = {
  hidden: boolean;
};

const AppBar = ({ hidden }: AppBarProps) => {
  const { pathname } = useLocation();
  const isCLI = useHomepageStore((s) => s.isCLI);
  const [scrolled, setScrolled] = useState(false);

  const isArticle = pathname.startsWith('/articles/');

  useEffect(() => {
    if (!isArticle) return;
    const onScroll = () => setScrolled(window.scrollY > ARTICLE_SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isArticle]);

  const classes = [
    'app-bar',
    hidden ? 'app-bar-hide' : 'app-bar-show',
    isArticle && !isCLI ? 'app-bar-article' : '',
    isArticle && scrolled ? 'app-bar-scrolled' : '',
    isCLI ? 'app-bar-cli' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={classes}>
      <nav className="app-bar-inner">
        {!isCLI && (
          <>
            <div className="app-bar-links">
              {appBarElements.map((el) => {
                const active =
                  el.link === '/'
                    ? pathname === '/'
                    : pathname === el.link || pathname.startsWith(el.link + '/');
                return (
                  <Link
                    key={el.link}
                    to={el.link}
                    className={`app-bar-element ${active ? 'active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {el.text}
                  </Link>
                );
              })}
            </div>
          </>
        )}
        <UISwitch />
      </nav>
    </header>
  );
};

export default AppBar;
