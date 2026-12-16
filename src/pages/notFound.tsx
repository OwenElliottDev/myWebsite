import { Link } from 'react-router';

const NotFound = () => (
  <div className="page">
    <div className="page-inner">
      <header className="page-header">
        <h1>Page not found</h1>
        <p>
          There&apos;s nothing at this address. <Link to="/">Go home</Link>
        </p>
      </header>
    </div>
  </div>
);

export default NotFound;
