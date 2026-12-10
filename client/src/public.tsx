import { render } from 'preact';
import { PublicHome } from './pages/PublicHome/PublicHome';
import '@styles/global.scss';

// Public landing page (`/`). A separate entry from the admin SPA, so it pulls
// in none of the admin code and calls only the unauthenticated endpoint.
const root = document.getElementById('app');
if (!root) throw new Error('#app root element not found');
render(<PublicHome />, root);
