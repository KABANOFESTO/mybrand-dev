import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const GROUPS = {
  portfolio: { label: 'Portfolio', icon: 'bi-collection-fill' },
  ai: { label: 'AI tools', icon: 'bi-stars' },
};

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const SidebarLink = ({ item, onClose, nested = false, theme }) => (
  <NavLink to={item.path} onClick={onClose} className="block no-underline decoration-transparent">
    {({ isActive }) => (
      <span
        aria-current={isActive ? 'page' : undefined}
        className={`dashboard-nav-item relative flex items-center gap-3 rounded-lg py-2.5 pr-3 text-[15px] font-medium
          transition-colors duration-150 ${focusRing}
          ${nested ? 'pl-3' : 'pl-3'}
          ${theme === 'light'
            ? isActive ? 'bg-[#e8efeb] text-[#183727] is-active' : 'text-[#435149] hover:bg-[#edf3ef]'
            : isActive ? 'bg-white/[0.16] text-white is-active' : 'text-white hover:bg-white/[0.08]'}`}
      >
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#8fe3d1]"
          />
        )}
        <i
          className={`bi ${item.icon} w-5 flex-shrink-0 text-center text-[17px] ${isActive ? 'text-[#347653]' : theme === 'light' ? 'text-[#526359]' : 'text-white/90'}`}
          aria-hidden="true"
        />
        <span className="flex-1 truncate">{item.label}</span>
      </span>
    )}
  </NavLink>
);

const OwnerSidebar = ({ items, isOpen, onClose, onLogout, loggingOut }) => {
  const { theme } = useTheme();
  const location = useLocation();
  const activeItem = items.find((item) => item.path === location.pathname);
  const [expandedGroup, setExpandedGroup] = useState(() => activeItem?.group || null);
  const standaloneItems = items.filter((item) => !item.group);

  useEffect(() => {
    if (activeItem?.group) setExpandedGroup(activeItem.group);
  }, [activeItem?.group]);

  // Close the mobile drawer with Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const toggleGroup = (group) => {
    setExpandedGroup((current) => (current === group ? null : group));
  };

  return (
    <>
      <button
        type="button"
        aria-label="Close sidebar"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
      />

      <aside
        id="owner-sidebar"
        className={`dashboard-sidebar-panel fixed inset-y-0 left-0 z-50 flex h-dvh w-[86vw] max-w-[300px] flex-col
          ${theme === 'light' ? 'bg-white text-[#202722]' : 'bg-[#101211] text-white'} shadow-2xl lg:shadow-none font-sans
          transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          lg:sticky lg:top-0 lg:h-screen lg:w-[264px] lg:max-w-none ${isOpen ? 'is-open' : ''}`}
      >
        {/* brand */}
        <div className={`flex items-center gap-3 border-b px-5 py-5 ${theme === 'light' ? 'border-[#e0e6e2]' : 'border-white/15'}`}>
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-[#1a2342]">
            F
          </span>
          <div className="min-w-0 flex-1">
            <p className={`truncate text-base font-semibold leading-tight ${theme === 'light' ? 'text-[#202722]' : 'text-white'}`}>Owner panel</p>
            <p className={`truncate text-[13px] ${theme === 'light' ? 'text-[#637168]' : 'text-white/75'}`}>Manage your site</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className={`flex h-9 w-9 items-center justify-center rounded-lg lg:hidden ${focusRing} ${theme === 'light' ? 'text-[#435149] hover:bg-[#edf3ef]' : 'text-white hover:bg-white/10'}`}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>

        {/* nav */}
        <nav
          aria-label="Owner navigation"
          className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-3 py-4"
        >
          {standaloneItems[0] && <SidebarLink item={standaloneItems[0]} onClose={onClose} theme={theme} />}

          {Object.entries(GROUPS).map(([group, details]) => {
            const groupItems = items.filter((item) => item.group === group);
            const isExpanded = expandedGroup === group;
            if (!groupItems.length) return null;

            return (
              <section key={group} className="mt-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(group)}
                  aria-expanded={isExpanded}
                  aria-controls={`${group}-owner-menu`}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] font-semibold
                    transition-colors duration-150 ${focusRing}
                    ${theme === 'light' ? 'text-[#35443a] hover:bg-[#edf3ef]' : 'text-white hover:bg-white/[0.08]'}
                    ${isExpanded ? (theme === 'light' ? 'bg-[#f1f5f2]' : 'bg-white/[0.08]') : ''}`}
                >
                  <i className={`bi ${details.icon} w-5 flex-shrink-0 text-center text-[17px] ${theme === 'light' ? 'text-[#526359]' : 'text-white/90'}`} aria-hidden="true" />
                  <span className="flex-1">{details.label}</span>
                  <i
                    className={`bi bi-chevron-down text-xs transition-transform duration-300 ease-out motion-reduce:transition-none ${theme === 'light' ? 'text-[#526359]' : ''} ${isExpanded ? 'rotate-180' : ''
                      }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`${group}-owner-menu`}
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="min-h-0">
                    <div className={`ml-[22px] mt-1 flex flex-col gap-0.5 border-l pl-2 ${theme === 'light' ? 'border-[#d8e1da]' : 'border-white/25'}`}>
                      {groupItems.map((item) => (
                        <SidebarLink key={item.id} item={item} onClose={onClose} nested theme={theme} />
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}

          <div className="mt-1 flex flex-col gap-1">
            {standaloneItems.slice(1).map((item) => (
              <SidebarLink key={item.id} item={item} onClose={onClose} theme={theme} />
            ))}
          </div>
        </nav>

        {/* footer */}
        <div className={`border-t px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 ${theme === 'light' ? 'border-[#e0e6e2]' : 'border-white/15'}`}>
          <button
            type="button"
            onClick={onLogout}
            disabled={loggingOut}
            aria-busy={loggingOut}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium
              transition-colors duration-150 ${focusRing} ${theme === 'light' ? 'text-[#35443a] hover:bg-[#edf3ef]' : 'text-white hover:bg-white/10'}`}
          >
            <i className="bi bi-box-arrow-right w-5 flex-shrink-0 text-center text-[17px]" aria-hidden="true" />
            <span>{loggingOut ? 'Logging out…' : 'Log out'}</span>
          </button>
        </div>
      </aside>
    </>
  );
};

SidebarLink.propTypes = {
  item: PropTypes.shape({
    icon: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    path: PropTypes.string.isRequired,
  }).isRequired,
  nested: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  theme: PropTypes.oneOf(['dark', 'light']).isRequired,
};

OwnerSidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
      group: PropTypes.string,
    })
  ).isRequired,
  onClose: PropTypes.func.isRequired,
  onLogout: PropTypes.func,
  loggingOut: PropTypes.bool,
};

export default OwnerSidebar;
