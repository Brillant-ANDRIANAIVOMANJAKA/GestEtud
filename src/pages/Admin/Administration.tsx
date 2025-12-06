import React, { useEffect, useState } from 'react';
import { Paper, Typography, Tabs, Tab, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem, Chip, CircularProgress } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Person as PersonIcon, School as SchoolIcon } from '@mui/icons-material';
import { User, Faculty, UserRole } from '../../types';
import { mockFacultyUsers, mockFaculties } from '../../services/mockData';
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
function TabPanel(props: TabPanelProps) {
  const {
    children,
    value,
    index,
    ...other
  } = props;
  return <div role="tabpanel" hidden={value !== index} id={`admin-tabpanel-${index}`} {...other}>
      {value === index && <Box sx={{
      py: 3
    }}>
          {children}
        </Box>}
    </div>;
}
export const Administration: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [users, setUsers] = useState<User[]>([]);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [openUserDialog, setOpenUserDialog] = useState(false);
  const [openFacultyDialog, setOpenFacultyDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [userForm, setUserForm] = useState({
    username: '',
    fullName: '',
    email: '',
    role: 'faculty' as UserRole,
    facultyId: ''
  });
  const [facultyForm, setFacultyForm] = useState({
    name: '',
    code: '',
    description: ''
  });
  useEffect(() => {
    const fetchData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        setUsers(mockFacultyUsers);
        setFaculties(mockFaculties);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };
  const handleOpenUserDialog = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setUserForm({
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        facultyId: user.facultyId || ''
      });
    } else {
      setEditingUser(null);
      setUserForm({
        username: '',
        fullName: '',
        email: '',
        role: 'faculty',
        facultyId: ''
      });
    }
    setOpenUserDialog(true);
  };
  const handleOpenFacultyDialog = (faculty?: Faculty) => {
    if (faculty) {
      setEditingFaculty(faculty);
      setFacultyForm({
        name: faculty.name,
        code: faculty.code,
        description: faculty.description || ''
      });
    } else {
      setEditingFaculty(null);
      setFacultyForm({
        name: '',
        code: '',
        description: ''
      });
    }
    setOpenFacultyDialog(true);
  };
  const handleSaveUser = () => {
    console.log('Saving user:', userForm);
    setOpenUserDialog(false);
  };
  const handleSaveFaculty = () => {
    console.log('Saving faculty:', facultyForm);
    setOpenFacultyDialog(false);
  };
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>;
  }
  return <div className="space-y-4">
      <Typography variant="h5" component="h1" className="font-bold text-primary-blue">
        Administration
      </Typography>
      <Paper>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab icon={<PersonIcon />} label="Utilisateurs" />
          <Tab icon={<SchoolIcon />} label="Facultés" />
        </Tabs>
        <TabPanel value={tabValue} index={0}>
          <div className="px-4">
            <div className="flex justify-between items-center mb-4">
              <Typography variant="h6">Gestion des Utilisateurs</Typography>
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenUserDialog()} sx={{
              backgroundColor: '#1E4D8A',
              '&:hover': {
                backgroundColor: '#173d6e'
              }
            }}>
                Ajouter un utilisateur
              </Button>
            </div>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Nom complet</TableCell>
                    <TableCell>Nom d'utilisateur</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Rôle</TableCell>
                    <TableCell>Faculté</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map(user => <TableRow key={user.id} hover>
                      <TableCell>{user.fullName}</TableCell>
                      <TableCell>{user.username}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Chip label={user.role === 'admin' ? 'Administrateur' : 'Faculté'} size="small" color={user.role === 'admin' ? 'primary' : 'default'} />
                      </TableCell>
                      <TableCell>
                        {user.facultyId ? faculties.find(f => f.id === user.facultyId)?.name : '-'}
                      </TableCell>
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => handleOpenUserDialog(user)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          <div className="px-4">
            <div className="flex justify-between items-center mb-4">
              <Typography variant="h6">Gestion des Facultés</Typography>
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenFacultyDialog()} sx={{
              backgroundColor: '#1E4D8A',
              '&:hover': {
                backgroundColor: '#173d6e'
              }
            }}>
                Ajouter une faculté
              </Button>
            </div>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Code</TableCell>
                    <TableCell>Nom</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {faculties.map(faculty => <TableRow key={faculty.id} hover>
                      <TableCell>{faculty.code}</TableCell>
                      <TableCell>{faculty.name}</TableCell>
                      <TableCell>{faculty.description}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => handleOpenFacultyDialog(faculty)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </TabPanel>
      </Paper>
      <Dialog open={openUserDialog} onClose={() => setOpenUserDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingUser ? "Modifier l'utilisateur" : 'Ajouter un utilisateur'}
        </DialogTitle>
        <DialogContent>
          <div className="space-y-4 mt-2">
            <TextField fullWidth label="Nom d'utilisateur" value={userForm.username} onChange={e => setUserForm({
            ...userForm,
            username: e.target.value
          })} />
            <TextField fullWidth label="Nom complet" value={userForm.fullName} onChange={e => setUserForm({
            ...userForm,
            fullName: e.target.value
          })} />
            <TextField fullWidth type="email" label="Email" value={userForm.email} onChange={e => setUserForm({
            ...userForm,
            email: e.target.value
          })} />
            <FormControl fullWidth>
              <InputLabel>Rôle</InputLabel>
              <Select value={userForm.role} label="Rôle" onChange={e => setUserForm({
              ...userForm,
              role: e.target.value as UserRole
            })}>
                <MenuItem value="admin">Administrateur</MenuItem>
                <MenuItem value="faculty">Faculté</MenuItem>
              </Select>
            </FormControl>
            {userForm.role === 'faculty' && <FormControl fullWidth>
                <InputLabel>Faculté</InputLabel>
                <Select value={userForm.facultyId} label="Faculté" onChange={e => setUserForm({
              ...userForm,
              facultyId: e.target.value
            })}>
                  {faculties.map(faculty => <MenuItem key={faculty.id} value={faculty.id}>
                      {faculty.name}
                    </MenuItem>)}
                </Select>
              </FormControl>}
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenUserDialog(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleSaveUser} sx={{
          backgroundColor: '#1E4D8A',
          '&:hover': {
            backgroundColor: '#173d6e'
          }
        }}>
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openFacultyDialog} onClose={() => setOpenFacultyDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingFaculty ? 'Modifier la faculté' : 'Ajouter une faculté'}
        </DialogTitle>
        <DialogContent>
          <div className="space-y-4 mt-2">
            <TextField fullWidth label="Code" value={facultyForm.code} onChange={e => setFacultyForm({
            ...facultyForm,
            code: e.target.value
          })} />
            <TextField fullWidth label="Nom" value={facultyForm.name} onChange={e => setFacultyForm({
            ...facultyForm,
            name: e.target.value
          })} />
            <TextField fullWidth label="Description" value={facultyForm.description} onChange={e => setFacultyForm({
            ...facultyForm,
            description: e.target.value
          })} multiline rows={3} />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenFacultyDialog(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleSaveFaculty} sx={{
          backgroundColor: '#1E4D8A',
          '&:hover': {
            backgroundColor: '#173d6e'
          }
        }}>
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </div>;
};