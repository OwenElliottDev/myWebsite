import { lazy, Suspense, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';

import AppBar from '@/components/appBar';
import { findRouteMeta } from '@/routeMeta';
import Home from '@/pages/index';
import Articles from '@/pages/articles';
import Papers from '@/pages/papers';
import About from '@/pages/about';
import Links from '@/pages/links';
import Music from '@/pages/music';
import NotFound from '@/pages/notFound';

const Article = lazy(() => import('@/pages/article'));
const Chat = lazy(() => import('@/pages/chat'));
const SwatchThis = lazy(() => import('@/pages/swatchthis'));

const usePageSetup = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const meta = findRouteMeta(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [pathname]);
};

const App = () => {
  usePageSetup();

  return (
    <>
      <AppBar hidden={false} />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<Article />} />
          <Route path="/papers" element={<Papers />} />
          <Route path="/about" element={<About />} />
          <Route path="/links" element={<Links />} />
          <Route path="/music" element={<Music />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/swatchthis" element={<SwatchThis />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
