import PropTypes from 'prop-types';
import { NavLink, useLocation } from 'react-router-dom';

const RecruiterSidebar = ({ items, isOpen, onClose, onLogout, loggingOut }) => {
    const location = useLocation();
    const activeItem = items.find((item) => location.pathname.startsWith(item.path));

    return (
        <>
            <button type="button" aria-label="Close sidebar" onClick={onClose} className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity lg:hidden ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} />
            <aside id="recruiter-sidebar" className={`dashboard-sidebar-panel fixed inset-y-0 left-0 z-50 flex h-dvh w-[86vw] max-w-[300px] flex-col border-r border-[#262a38] bg-[#101211] font-sans transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:h-screen lg:w-[264px] lg:max-w-none ${isOpen ? 'is-open' : ''}`}>
                <div className="border-b border-white/[0.06] px-5 pb-4 pt-6">
                    <div className="flex items-center gap-3"><span className="rounded-md border border-[#3a3351] bg-[#1b1828] px-2 py-1.5 font-mono text-[15px] font-semibold text-[#b9a7ff]">&lt;R/&gt;</span><p className="font-mono text-[11px] text-[#6f7186]">{'// recruiter-space'}</p></div>
                    <div className="mt-3.5 inline-flex items-center gap-2 rounded-md border border-[#302c42] bg-[#171522] px-2.5 py-1.5 font-mono text-[11.5px] text-[#a7a1bd]"><span className="h-1.5 w-1.5 rounded-full bg-[#8b7bff] shadow-[0_0_0_3px_rgba(139,123,255,0.15)]" />{activeItem?.id || 'overview'}.view</div>
                </div>
                <nav aria-label="Recruiter navigation" className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-3.5">
                    <p className="mb-1.5 flex items-center gap-2 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6f7186]"><i className="bi bi-person-workspace text-[#a99aff]" />Recruiter</p>
                    {items.map((item) => <NavLink key={item.id} to={item.path} onClick={onClose} className="block no-underline">
                        {({ isActive }) => <span className={`dashboard-nav-item flex items-center gap-2.5 rounded-lg border-l-2 py-2.5 pl-5 pr-2.5 text-sm font-medium transition-colors ${isActive ? 'border-l-[#8fe3d1] bg-white/[0.10] text-white is-active' : 'border-l-transparent text-[#a7aaa8] hover:bg-white/[0.06] hover:text-white'}`}><span className={`w-2.5 font-mono text-[#8fe3d1] transition-all ${isActive ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`}>&gt;</span><span className={`flex h-7 w-7 items-center justify-center rounded-md border text-sm ${isActive ? 'border-[#8fe3d1]/35 text-[#8fe3d1]' : 'border-[#303331] bg-[#171918] text-[#a7aaa8]'}`}><i className={`bi ${item.icon}`} /></span><span className="flex-1">{item.label}</span></span>}
                    </NavLink>)}
                </nav>
                <div className="border-t border-white/[0.06] bg-[#15131e] p-4"><button type="button" onClick={onLogout} disabled={loggingOut} aria-busy={loggingOut} className="flex w-full items-center gap-2 rounded-lg border border-[#302c42] bg-[#1a1726] px-3 py-2.5 text-sm text-[#d8d1ea] transition hover:bg-[#282238] disabled:cursor-wait disabled:opacity-60"><i className="bi bi-box-arrow-right" aria-hidden="true" />{loggingOut ? 'Logging out…' : 'Log out'}</button></div>
            </aside>
        </>
    );
};

RecruiterSidebar.propTypes = { isOpen: PropTypes.bool.isRequired, items: PropTypes.array.isRequired, onClose: PropTypes.func.isRequired };
RecruiterSidebar.propTypes = { isOpen: PropTypes.bool.isRequired, items: PropTypes.array.isRequired, onClose: PropTypes.func.isRequired, onLogout: PropTypes.func.isRequired, loggingOut: PropTypes.bool };
export default RecruiterSidebar;
