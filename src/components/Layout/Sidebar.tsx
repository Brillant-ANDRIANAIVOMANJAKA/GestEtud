import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Dashboard as DashboardIcon, People as PeopleIcon, FileUpload as FileUploadIcon, Description as DescriptionIcon, SupervisorAccount as AdminIcon, FormatListBulleted as ListIcon, Menu as MenuIcon, ChevronLeft as ChevronLeftIcon } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
interface SidebarLinkProps {
  to: string;
  icon: React.ReactNode;
  text: string;
  expanded: boolean;
}
const SidebarLink: React.FC<SidebarLinkProps> = ({
  to,
  icon,
  text,
  expanded
}) => {
  return <NavLink to={to} className={({
    isActive
  }) => `sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-primary-blue ${isActive ? 'active text-primary-blue font-medium' : ''} ${expanded ? 'justify-start' : 'justify-center'}`}>
      <div className="flex items-center">
        <span className="text-xl">{icon}</span>
        {expanded && <span className="ml-3">{text}</span>}
      </div>
    </NavLink>;
};
export const Sidebar: React.FC = () => {
  const [expanded, setExpanded] = useState(true);
  const {
    user
  } = useAuth();
  const isAdmin = user?.role === 'admin';
  return <div className={`bg-white shadow-md h-full flex flex-col transition-all ${expanded ? 'w-64' : 'w-16'}`}>
      <div className="flex items-center justify-between p-4 border-b border-border-color">
        {expanded && <div className="text-xl font-bold text-primary-blue">GestEtud</div>}
        <button onClick={() => setExpanded(!expanded)} className="p-1 rounded-full hover:bg-gray-100">
          {expanded ? <ChevronLeftIcon /> : <MenuIcon />}
        </button>
      </div>
      <div className="flex flex-col flex-1 py-4">
        <SidebarLink to="/dashboard" icon={<DashboardIcon />} text="Tableau de bord" expanded={expanded} />
        <SidebarLink to="/etudiants" icon={<PeopleIcon />} text="Étudiants" expanded={expanded} />
        <SidebarLink to="/import" icon={<FileUploadIcon />} text="Import Excel" expanded={expanded} />
        <SidebarLink to="/certificats" icon={<DescriptionIcon />} text="Certificats" expanded={expanded} />
        <SidebarLink to="/boursiers" icon={<ListIcon />} text="Liste Boursiers" expanded={expanded} />
        <SidebarLink to="/non-boursiers" icon={<ListIcon />} text="Liste Non-Boursiers" expanded={expanded} />
        {isAdmin && <SidebarLink to="/admin" icon={<AdminIcon />} text="Administration" expanded={expanded} />}
      </div>
      {expanded && <div className="p-4 text-xs text-gray-500 border-t border-border-color">
          Version 1.0.0
        </div>}
    </div>;
};