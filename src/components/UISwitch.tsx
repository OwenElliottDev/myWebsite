import { useHomepageStore } from '@/store/homepageStore';
import { useCommandLineStore } from '@/store/commandlineStore';
import { routeToDirectory, directoryToRoute } from '@/commandLogic/mockFileSystem';
import { FiTerminal, FiMonitor } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router';

const UISwitch = () => {
  const isCLI = useHomepageStore((s) => s.isCLI);
  const setIsCLI = useHomepageStore((s) => s.setIsCLI);
  const dirBiscuitCrumbs = useCommandLineStore((s) => s.dirBiscuitCrumbs);
  const setDirBiscuitCrumbs = useCommandLineStore((s) => s.setDirBiscuitCrumbs);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function toggle() {
    const goingToCLI = !isCLI;
    if (goingToCLI) {
      const crumbs = routeToDirectory[pathname] || [''];
      setDirBiscuitCrumbs(crumbs);
      if (pathname !== '/') {
        navigate('/');
      }
    } else {
      const lastCrumb = dirBiscuitCrumbs[dirBiscuitCrumbs.length - 1];
      const route = directoryToRoute[lastCrumb] || '/';
      navigate(route);
    }
    setIsCLI(goingToCLI);
  }

  return (
    <button
      type="button"
      className={`ui-switch-container ${isCLI ? 'is-cli' : ''}`}
      onClick={toggle}
      aria-label={`Switch to ${isCLI ? 'GUI' : 'CLI'}`}
    >
      <span className="ui-switch-label">Switch to {`${isCLI ? 'GUI' : 'CLI'}`}</span>
      <div className="ui-switch">
        <div className={`icon-container ${isCLI ? 'active' : ''}`}>
          <div className={`icon ${isCLI ? 'active' : ''}`}>
            {isCLI ? <FiMonitor /> : <FiTerminal />}
          </div>
        </div>
      </div>
    </button>
  );
};

export default UISwitch;
