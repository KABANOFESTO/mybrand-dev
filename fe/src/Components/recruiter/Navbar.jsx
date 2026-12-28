import PropTypes from 'prop-types';
import { useTheme } from '../../contexts/ThemeContext';

const RecruiterNavbar = ({ activeItem, sidebarOpen, onMenuToggle }) => {
    const { theme } = useTheme();
    const light = theme === 'light';
    return <header className={`dashboard-topbar sticky top-0 z-30 border-b backdrop-blur ${light ? 'border-[#dce3df] bg-white text-[#26332b]' : 'border-[#262a38] bg-[#10121a]/95 text-[#f0f3f1]'}`}>
        <div className="flex items-center justify-between gap-3 px-4 py-3 lg:px-6">
            <div className="flex min-w-0 items-center gap-3"><button type="button" onClick={onMenuToggle} aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={sidebarOpen} aria-controls="recruiter-sidebar" className={`flex h-9 w-9 items-center justify-center rounded-md border lg:hidden ${light ? 'border-[#d9e1dc] bg-[#f5f7f6] text-[#526359]' : 'border-[#302c42] bg-[#171522] text-[#a7a1bd]'}`}><i className={`bi ${sidebarOpen ? 'bi-x-lg' : 'bi-list'} text-lg`} /></button><div className="min-w-0"><p className={`font-mono text-[11px] ${light ? 'text-[#68756c]' : 'text-[#6f7186]'}`}>recruiter/{activeItem?.id || 'overview'}</p><h1 className={`truncate text-[15px] font-semibold sm:text-[17px] ${light ? 'text-[#202722]' : 'text-[#f0eeff]'}`}>{activeItem?.title || 'Recruiter workspace'}</h1></div></div>
            <div className="flex items-center gap-2"><span className={`hidden rounded-full border px-3 py-1.5 font-mono text-[11px] sm:block ${light ? 'border-[#dce3df] bg-[#f4f7f5] text-[#526359]' : 'border-[#8b7bff]/30 bg-[#8b7bff]/10 text-[#c2b9ff]'}`}>Candidate review</span><button type="button" aria-label="Notifications" className={`relative flex h-9 w-9 items-center justify-center rounded-md border ${light ? 'border-[#d9e1dc] bg-[#f5f7f6] text-[#526359]' : 'border-[#302c42] bg-[#171522] text-[#b9b2ce]'}`}><i className="bi bi-bell" /><span className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 ${light ? 'border-white bg-[#347653]' : 'border-[#10121a] bg-[#a99aff]'}`} /></button></div>
        </div>
    </header>;
};

RecruiterNavbar.propTypes = { activeItem: PropTypes.object, sidebarOpen: PropTypes.bool.isRequired, onMenuToggle: PropTypes.func.isRequired };
export default RecruiterNavbar;
