import React, { useState } from 'react';
import { NotificationsNone as NotificationsIcon, Person as PersonIcon, ExitToApp as LogoutIcon } from '@mui/icons-material';
import { Badge, Avatar, Menu, MenuItem, Divider } from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';
export const Header: React.FC = () => {
  const {
    user,
    logout
  } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState<null | HTMLElement>(null);
  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleNotificationMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const handleNotificationMenuClose = () => {
    setNotificationAnchorEl(null);
  };
  const handleLogout = () => {
    handleMenuClose();
    logout();
  };
  return <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center">
        <h1 className="text-xl font-bold text-primary-blue hidden md:block">
          Gestion des Inscriptions Étudiantes et Bourses
        </h1>
        <h1 className="text-xl font-bold text-primary-blue md:hidden">
          GestEtud
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <div>
          <Badge badgeContent={3} color="error">
            <button className="p-2 rounded-full hover:bg-gray-100" onClick={handleNotificationMenuOpen}>
              <NotificationsIcon />
            </button>
          </Badge>
          <Menu anchorEl={notificationAnchorEl} open={Boolean(notificationAnchorEl)} onClose={handleNotificationMenuClose} PaperProps={{
          style: {
            width: 320,
            maxHeight: 400
          }
        }}>
            <div className="px-4 py-2 font-medium border-b border-border-color">
              Notifications
            </div>
            <MenuItem onClick={handleNotificationMenuClose}>
              <div className="py-1">
                <div className="font-medium">Nouvel étudiant inscrit</div>
                <div className="text-sm text-gray-500">Il y a 5 minutes</div>
              </div>
            </MenuItem>
            <MenuItem onClick={handleNotificationMenuClose}>
              <div className="py-1">
                <div className="font-medium">Import Excel terminé</div>
                <div className="text-sm text-gray-500">Il y a 30 minutes</div>
              </div>
            </MenuItem>
            <MenuItem onClick={handleNotificationMenuClose}>
              <div className="py-1">
                <div className="font-medium">Mise à jour système</div>
                <div className="text-sm text-gray-500">Il y a 2 heures</div>
              </div>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleNotificationMenuClose} className="justify-center">
              <div className="text-sm text-primary-blue font-medium">
                Voir toutes les notifications
              </div>
            </MenuItem>
          </Menu>
        </div>
        <div className="flex items-center">
          <button className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100" onClick={handleProfileMenuOpen}>
            <Avatar src={user?.avatar} alt={user?.fullName} sx={{
            width: 32,
            height: 32
          }} />
            <span className="hidden md:block text-sm font-medium">
              {user?.fullName}
            </span>
          </button>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
            <div className="px-4 py-2 flex items-center space-x-3">
              <Avatar src={user?.avatar} alt={user?.fullName} />
              <div>
                <div className="font-medium">{user?.fullName}</div>
                <div className="text-xs text-gray-500 capitalize">
                  {user?.role}
                </div>
              </div>
            </div>
            <Divider />
            <MenuItem onClick={handleMenuClose}>
              <PersonIcon fontSize="small" className="mr-2" />
              Mon profil
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <LogoutIcon fontSize="small" className="mr-2" />
              Déconnexion
            </MenuItem>
          </Menu>
        </div>
      </div>
    </header>;
};