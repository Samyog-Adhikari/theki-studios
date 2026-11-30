import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Footer from './components/Footer';
import { TopLevelErrorBoundary } from './components/ErrorBoundary';
import { WHATSAPP_BASE, WHATSAPP_NUMBER } from './content/booking';
import { founder } from './content/founder';
import { contact, PRODUCTIONS_URL } from './content/site';
import './index.css';
import './studio.css';
import './founder.css';

const greeting = "Hello Theki Studios! I'd like to get in touch.";
const whatsappUrl = `${WHATSAPP_BASE}${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;

function FounderPage() {
  return (
    <div className="theki-founder-shell">
      <a href="#founder-main" className="skip-link">Skip to content</a>
      <Header page="founder" />
      <main id="founder-main" className="theki-studio theki-founder-page" tabIndex={-1}>
        <div className="theki-wrap theki-founder-grid">
          <a className="theki-founder-back" href="/"><span aria-hidden="true">←</span> Back to home</a>
          <div className="theki-founder-copy">
            <p className="theki-badge">The Founder</p>
            <p className="theki-founder-eyebrow">The creative behind Theki</p>
            <h1>{founder.name}</h1>
            <p className="theki-founder-title">{founder.title} · Founder and MD, {founder.organization}</p>
            <div className="theki-founder-bio">
              <p>Nabin is the founder and managing director of Theki Productions and the creative mind behind Theki Studios. Based in Kathmandu, he works across graphic design, photography, cinematography, and frontend development.</p>
              <p>His work pairs visual storytelling with digital design. He pays the same attention to framing a photograph as he does to making a website feel intuitive to use.</p>
            </div>
            <ul className="theki-founder-roles" aria-label="Creative disciplines">
              {founder.roles.map((role) => <li key={role}>{role}</li>)}
            </ul>
            <p className="theki-founder-meta">Based in {founder.city}, {founder.country}</p>
            <div className="theki-founder-actions">
              <a className="theki-button" href={founder.portfolio} target="_blank" rel="noopener noreferrer">
                Go to his portfolio <span aria-hidden="true">↗</span>
              </a>
              <a className="theki-button theki-founder-secondary" href="/#contact">Book a shoot</a>
              {PRODUCTIONS_URL.startsWith('https://REPLACE-') ? (
                <button type="button" className="theki-button theki-founder-secondary" disabled title="Website coming soon">
                  Contact Theki Productions
                </button>
              ) : (
                <a className="theki-button theki-founder-secondary" href={PRODUCTIONS_URL} target="_blank" rel="noopener noreferrer">
                  Contact Theki Productions <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <address className="theki-founder-contacts" aria-label="Founder contact">
              <a href={`mailto:${founder.email}`}>{founder.email}</a>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
            </address>
          </div>
        </div>
      </main>
      <Footer page="founder" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <TopLevelErrorBoundary><FounderPage /></TopLevelErrorBoundary>
);
