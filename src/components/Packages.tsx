import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { weddingPackages, type WeddingPackage } from '../content/site';
import { ADVANCE_PERCENT, formatPrice } from '../content/booking';
import { studioToday } from '../lib/whatsapp';
import { lockScroll, unlockScroll } from '../lib/scrollLock';
import { scrollToSlide, slideOffset } from '../lib/studioCarousel';
import { useStudioReveal } from '../lib/useStudioReveal';
import StudioPhoto from './StudioPhoto';
import { PackageBooking } from './WhatsAppActions';

const initialFilters = { search: '', category: '', price: '', date: '' };
const featuredIndex = weddingPackages.findIndex((plan) => plan.featured);

function matchesPrice(price: number, bracket: string) {
  switch (bracket) {
    case 'under': return price < 30000;
    case 'middle': return price >= 30000 && price <= 55000;
    case 'above': return price > 55000;
    default: return true;
  }
}

function matchesPackage(plan: WeddingPackage, { search, category, price }: typeof initialFilters) {
  return (!category || category === 'Wedding') &&
    `${plan.name} ${plan.tagline}`.toLowerCase().includes(search) &&
    matchesPrice(plan.price, price);
}

export default function Packages() {
  const section = useStudioReveal();
  const [filters, setFilters] = useState(initialFilters);
  const [date, setDate] = useState('');
  const [active, setActive] = useState(featuredIndex);
  const [expanded, setExpanded] = useState<WeddingPackage | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const matches = weddingPackages.map((plan) => matchesPackage(plan, filters));
  const found = matches.filter(Boolean).length;
  const hasFilters = Boolean(filters.search || filters.category || filters.price || filters.date);

  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    const mobile = window.matchMedia('(max-width: 767px)');
    const placeFeatured = () => {
      if (!mobile.matches) return;
      scrollToSlide(track, featuredIndex, true, true);
      setActive(featuredIndex);
    };
    const frame = requestAnimationFrame(placeFeatured);
    mobile.addEventListener('change', placeFeatured);
    return () => {
      cancelAnimationFrame(frame);
      mobile.removeEventListener('change', placeFeatured);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    closeButton.current?.focus();
  }, [expanded]);

  function discover(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const search = String(fields.get('search')).trim().toLowerCase();
    const category = String(fields.get('category'));
    const price = String(fields.get('price'));
    const nextFilters = { search, category, price, date };
    setFilters(nextFilters);
    const first = weddingPackages.findIndex((plan) => matchesPackage(plan, nextFilters));
    if (first >= 0 && first !== active && rail.current && window.matchMedia('(max-width: 767px)').matches) {
      scrollToSlide(rail.current, first, true);
    }
  }

  function updateActive(track: HTMLDivElement) {
    if (track.clientWidth >= track.scrollWidth) return;
    const offsets = Array.from(track.children, (slide) => Math.abs(slideOffset(track, slide as HTMLElement, true) - track.scrollLeft));
    setActive(offsets.indexOf(Math.min(...offsets)));
  }

  function openDetails(plan: WeddingPackage, button: HTMLButtonElement) {
    if (!dialog.current) return;
    opener.current = button;
    setExpanded(plan);
    dialog.current.showModal();
    lockScroll('packageDetails');
  }

  function closeDetails() {
    unlockScroll('packageDetails');
    setExpanded(null);
    opener.current?.focus({ preventScroll: true });
  }

  function endDrag(event: PointerEvent<HTMLButtonElement>) {
    const start = dragStart.current;
    dragStart.current = null;
    const sheet = dialog.current;
    if (!sheet) return;
    sheet.style.translate = '';
    if (event.type === 'pointerup' && start !== null && event.clientY - start > 65) sheet.close();
  }

  return (
    <section ref={section} id="packages" className="theki-studio theki-section theki-packages" aria-labelledby="packages-title">
      <div className="theki-wrap">
        <div className="theki-section-head" data-studio-reveal>
          <div>
            <p className="theki-badge">Wedding Packages</p>
            <h2 id="packages-title">Pick the Package</h2>
          </div>
          <p>Three ways to keep your day, from the essentials to the complete story.</p>
        </div>
        <form
          id="package-filters"
          className="theki-filter-bar"
          aria-label="Filter packages"
          onSubmit={discover}
          onReset={(event) => {
            setFilters(initialFilters);
            setDate('');
            event.currentTarget.querySelector('input')?.focus({ preventScroll: true });
            if (rail.current && window.matchMedia('(max-width: 767px)').matches) scrollToSlide(rail.current, featuredIndex, true);
          }}
          data-studio-reveal
        >
          <label className="theki-field">
            <span>Package</span>
            <input type="search" name="search" placeholder="Find a package..." />
          </label>
          <label className="theki-field">
            <span>Category</span>
            <select name="category" defaultValue="">
              <option value="">Select type</option>
              {['Wedding', 'Engagement', 'Pre-wedding', 'Event'].map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label className="theki-field">
            <span>Price</span>
            <select name="price" defaultValue="">
              <option value="">Select price range</option>
              <option value="under">Under NPR 30,000</option>
              <option value="middle">NPR 30,000 - 55,000</option>
              <option value="above">Above NPR 55,000</option>
            </select>
          </label>
          <label className="theki-field">
            <span id="package-date-label">Date</span>
            <input type="date" name="date" aria-labelledby="package-date-label" min={studioToday()} max="9999-12-31" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <button type="submit" className="theki-button">Discover</button>
        </form>
        <div className="theki-filter-feedback">
          <div className="theki-filter-result" role="status">
            {hasFilters && (
              <p>{found ? `${found} matching ${found === 1 ? 'package' : 'packages'}` : 'No matches. Try a different filter or ask about a custom shoot.'}</p>
            )}
            {filters.date && <p>We’ll confirm availability when you enquire.</p>}
          </div>
          {hasFilters && (
            <button className="theki-clear-filters" type="reset" form="package-filters">Clear filters</button>
          )}
        </div>
        <div
          id="package-cards"
          className="theki-package-grid"
          ref={rail}
          role="region"
          aria-label="Wedding package cards"
          tabIndex={0}
          onScroll={(event) => updateActive(event.currentTarget)}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
            if (!window.matchMedia('(max-width: 767px)').matches) return;
            event.preventDefault();
            scrollToSlide(event.currentTarget, active + (event.key === 'ArrowLeft' ? -1 : 1), true);
          }}
        >
          {weddingPackages.map((plan, index) => (
            <article
              id={`package-${plan.id}`}
              className={`theki-plan${plan.featured ? ' theki-plan-featured' : ''}`}
              data-match={matches[index]}
              key={plan.name}
            >
              <header className="theki-plan-header">
                <div><h3>{plan.name}</h3><p>{plan.tagline}</p></div>
                <p className="theki-badge theki-badge-amber">{plan.badge}</p>
              </header>
              <div className="theki-plan-image">
                <StudioPhoto image={plan.image} />
                <span className="theki-plan-ghost">Wedding</span>
                <ul className="theki-plan-chips" aria-label="Coverage and delivery">
                  <li><span aria-hidden="true">◷</span> {plan.hours} hrs</li>
                  <li><span aria-hidden="true">▤</span> {plan.delivery} days</li>
                </ul>
              </div>
              <p className="theki-plan-price"><span>NPR</span> {formatPrice.format(plan.price)}</p>
              <dl>
                <div><dt>Crew</dt><dd>{plan.crew}</dd></div>
                <div><dt>Photos</dt><dd>{plan.photos}</dd></div>
                <div><dt>Film</dt><dd>{plan.film}</dd></div>
              </dl>
              <div className="theki-plan-actions">
                <button className="theki-plan-details" type="button" aria-label={`See what’s included in ${plan.name}`} onClick={(event) => openDetails(plan, event.currentTarget)}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7" />
                  </svg>
                  See what’s included
                </button>
                <PackageBooking plan={plan} date={date} />
              </div>
            </article>
          ))}
        </div>
        <div className="theki-package-dots" role="group" aria-label="Show package card">
          {weddingPackages.map((plan, index) => (
            <button key={plan.name} type="button" aria-label={`Show ${plan.name}`} aria-controls="package-cards" aria-current={active === index || undefined} onClick={() => {
              if (rail.current) scrollToSlide(rail.current, index, true);
            }} />
          ))}
        </div>
        <div className="theki-package-note">
          <p>{ADVANCE_PERCENT}% advance to confirm your date</p>
          <p>Preserving Moments. Celebrating Forever.</p>
        </div>
      </div>
      <dialog
        className="theki-package-dialog"
        ref={dialog}
        aria-labelledby="package-dialog-title"
        onClose={closeDetails}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="theki-package-sheet" data-lenis-prevent>
          <button
            className="theki-sheet-handle"
            type="button"
            aria-label="Dismiss package details"
            onClick={(event) => { if (!dragged.current || event.detail === 0) dialog.current?.close(); }}
            onPointerDown={(event) => {
              dragStart.current = event.clientY;
              dragged.current = false;
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (dragStart.current !== null && dialog.current) {
                const distance = event.clientY - dragStart.current;
                if (Math.abs(distance) > 8) dragged.current = true;
                dialog.current.style.translate = `0 ${Math.max(0, distance)}px`;
              }
            }}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          />
          <button ref={closeButton} type="button" className="theki-expand" aria-label="Close package details" onClick={() => dialog.current?.close()}>×</button>
          <h3 id="package-dialog-title">{expanded?.name} includes</h3>
          {expanded && (
            <>
              <ul>{expanded.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="theki-modal-booking"><PackageBooking plan={expanded} date={date} /></div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
