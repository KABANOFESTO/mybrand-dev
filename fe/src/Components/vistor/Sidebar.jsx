import PropTypes from 'prop-types';
import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const VisitorSidebar = ({ items, isOpen, onClose, onLogout, loggingOut }) => {
    const location = useLocation();
    const { theme } = useTheme();
    const light = theme === 'light';
    const activeItem = items.find((item) => item.path === location.pathname);

    return (
        <>
            <button
                type="button"
                aria-label="Close sidebar"
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            />

            <aside
                id="visitor-sidebar"
                className={`dashboard-sidebar-panel fixed inset-y-0 left-0 z-50 flex h-dvh w-[86vw] max-w-[300px] flex-col
          border-r font-sans ${light ? 'border-[#dce3df] bg-white text-[#202722]' : 'border-[#262a38] bg-[#101211] text-white'}
          transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          lg:sticky lg:top-0 lg:h-screen lg:w-[264px] lg:max-w-none ${isOpen ? 'is-open' : ''}`}
            >
                <div className="flex min-h-0 flex-1 flex-col">
                    <div className={`border-b px-5 pb-4 pt-6 ${light ? 'border-[#e0e6e2]' : 'border-white/[0.06]'}`}>
                        <div className="flex items-center gap-3">
                            <span className={`flex-shrink-0 rounded-md border px-2 py-1.5 font-mono text-[15px] font-semibold tracking-tight ${light ? 'border-[#dce3df] bg-[#f4f7f5] text-[#47574d]' : 'border-[#262a38] bg-[#15171f] text-[#aab3ad]'}`}>
                                &lt;<em className={`${light ? 'text-[#347653]' : 'text-[#f2b84b]'} not-italic`}>F</em>/&gt;
                            </span>
                            <div>
                                <p className={`mb-0.5 font-mono text-[11px] ${light ? 'text-[#65736a]' : 'text-[#8b91a6]'}`}>{'// visitor-workspace'}</p>
                            </div>
                        </div>

                        <div className={`mt-3.5 inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-[11.5px] ${light ? 'border-[#dce3df] bg-[#f4f7f5] text-[#526359]' : 'border-[#262a38] bg-[#15171f] text-[#8b91a6]'}`}>
                            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#57e0c2] shadow-[0_0_0_3px_rgba(87,224,194,0.15)]" />
                            <span>{activeItem ? activeItem.id : 'dashboard'}.jsx</span>
                        </div>
                    </div>

                    {/* nav */}
                    <nav
                        aria-label="Dashboard navigation"
                        className={`flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-3.5 ${light ? 'bg-white' : 'bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:100%_100%] bg-[position:27px_0] bg-no-repeat'}`}
                    >
                        <p className={`mb-1.5 mt-1 flex items-center gap-2 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${light ? 'text-[#65736a]' : 'text-[#8b91a6]'}`}>
                            <i className={`bi bi-grid-1x2-fill ${light ? 'text-[#347653]' : 'text-[#f2b84b]/80'}`} aria-hidden="true" />
                            Dashboard
                        </p>
                        {items.map((item) => (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                onClick={onClose}
                                end={item.path === '/'}
                                className="block no-underline decoration-transparent"
                            >
                                {({ isActive }) => (
                                    <span
                                        className={`dashboard-nav-item flex items-center gap-2.5 rounded-lg border-l-2 py-2.5 pl-5 pr-2.5
                      text-sm font-medium transition-colors duration-150
                      focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b84b]
                      ${isActive
                                                ? light ? 'border-l-[#347653] bg-[#e8efeb] text-[#183727]' : 'border-l-[#f2b84b] bg-[#f2b84b]/10 text-[#e7e9f2]'
                                                : light ? 'border-l-transparent text-[#58665d] hover:bg-[#edf3ef] hover:text-[#202722]' : 'border-l-transparent text-[#8b91a6] hover:bg-[#1b1e29] hover:text-[#e7e9f2]'
                                            } ${isActive ? 'is-active' : ''}`}
                                    >
                                        <span
                                            aria-hidden="true"
                            className={`w-2.5 font-mono text-[13px] ${light ? 'text-[#347653]' : 'text-[#f2b84b]'} transition-all duration-150 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1'
                                                }`}
                                        >
                                            &gt;
                                        </span>
                                        <span
                                            className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border text-sm ${isActive
                                                    ? light ? 'border-[#347653]/30 bg-white text-[#347653]' : 'border-[#f2b84b]/35 bg-transparent text-[#f2b84b]'
                                                    : light ? 'border-[#dce3df] bg-[#f4f7f5] text-[#526359]' : 'border-[#262a38] bg-[#15171f] text-[#8b91a6]'
                                                }`}
                                        >
                                            <i className={`bi ${item.icon}`}></i>
                                        </span>
                                        <span className="flex-1 truncate">{item.label}</span>
                                    </span>
                                )}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* footer */}
                <div className={`border-t px-4 pb-4.5 pt-3.5 ${light ? 'border-[#e0e6e2] bg-white' : 'border-white/[0.06] bg-[#15171f]'}`}>
                    <button
                        type="button"
                        onClick={onLogout}
                        disabled={loggingOut}
                        aria-busy={loggingOut}
                        className={`flex w-full items-center justify-between gap-2.5 rounded-lg border px-2.5 py-2.5
              font-mono text-[13px] transition-colors duration-150 ${light ? 'border-[#dce3df] bg-[#f4f7f5] text-[#34443a] hover:border-[#a9c7b4] hover:bg-[#edf3ef] hover:text-[#183727]' : 'border-[#262a38] bg-[#181d2a] text-[#e7e9f2] hover:border-[#f2b84b]/30 hover:bg-[#1f2636] hover:text-[#f2b84b]'}
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b84b]`}
                    >
                        <span className="flex items-center gap-2.5">
                            <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border text-sm ${light ? 'border-[#dce3df] bg-white text-[#347653]' : 'border-[#262a38] bg-[#15171f] text-[#f2b84b]'}`}>
                                <i className="bi bi-box-arrow-right"></i>
                            </span>
                            <span>{loggingOut ? 'logging out…' : 'logout()'}</span>
                        </span>
                        <span
                            aria-hidden="true"
                            className="h-3.5 w-[7px] bg-current opacity-80 animate-pulse motion-reduce:animate-none"
                        />
                    </button>
                </div>
            </aside>
        </>
    );
};

VisitorSidebar.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    items: PropTypes.arrayOf(
        PropTypes.shape({
            icon: PropTypes.string.isRequired,
            id: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            path: PropTypes.string.isRequired,
        })
    ).isRequired,
    onClose: PropTypes.func.isRequired,
    onLogout: PropTypes.func.isRequired,
    loggingOut: PropTypes.bool,
};

export default VisitorSidebar;
