import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

import { useHomepageStore } from '@/store/homepageStore';
import { CommandLine } from '@/components/commandline';
import HomePage from '@/components/HomePage';

export default function Home() {
  const isCLI = useHomepageStore((s) => s.isCLI);
  const setIsCLI = useHomepageStore((s) => s.setIsCLI);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('UI') === 'GUI') setIsCLI(false);
  }, [searchParams, setIsCLI]);

  return (
    <main>
      {isCLI ? (
        <div className="cli-page">
          <CommandLine />
        </div>
      ) : (
        <div className="page">
          <HomePage />
        </div>
      )}
    </main>
  );
}
