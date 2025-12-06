import React, { useEffect, useState } from 'react';
import { Paper, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Chip, IconButton, InputAdornment, Select, MenuItem, FormControl, InputLabel, Grid, Typography, CircularProgress } from '@mui/material';
import { Search as SearchIcon, Add as AddIcon, Visibility as VisibilityIcon, Edit as EditIcon, Delete as DeleteIcon, FilterList as FilterIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Student, ScholarshipStatus, StudentLevel } from '../../types';
import { mockStudents, mockFaculties } from '../../services/mockData';
export const StudentsList: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFaculty, setFilterFaculty] = useState<string>('all');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterScholarship, setFilterScholarship] = useState<string>('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        setStudents(mockStudents);
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || student.matricule.toLowerCase().includes(searchTerm.toLowerCase()) || student.cin.includes(searchTerm);
    const matchesFaculty = filterFaculty === 'all' || student.facultyId === filterFaculty;
    const matchesLevel = filterLevel === 'all' || student.level === filterLevel;
    const matchesScholarship = filterScholarship === 'all' || student.scholarshipStatus === filterScholarship;
    return matchesSearch && matchesFaculty && matchesLevel && matchesScholarship;
  });
  const paginatedStudents = filteredStudents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('fr-FR').format(new Date(dateString));
  };
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>;
  }
  return <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Typography variant="h5" component="h1" className="font-bold text-primary-blue">
          Gestion des Étudiants
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/etudiants/nouveau')} sx={{
        backgroundColor: '#1E4D8A',
        '&:hover': {
          backgroundColor: '#173d6e'
        }
      }}>
          Ajouter un étudiant
        </Button>
      </div>
      <Paper className="p-4">
        <Grid container spacing={2} className="mb-4">
          <Grid item xs={12} md={3}>
            <TextField fullWidth placeholder="Rechercher..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} InputProps={{
            startAdornment: <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
          }} />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Faculté</InputLabel>
              <Select value={filterFaculty} label="Faculté" onChange={e => setFilterFaculty(e.target.value)}>
                <MenuItem value="all">Toutes les facultés</MenuItem>
                {mockFaculties.map(faculty => <MenuItem key={faculty.id} value={faculty.id}>
                    {faculty.name}
                  </MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Niveau</InputLabel>
              <Select value={filterLevel} label="Niveau" onChange={e => setFilterLevel(e.target.value)}>
                <MenuItem value="all">Tous les niveaux</MenuItem>
                <MenuItem value="L1">L1</MenuItem>
                <MenuItem value="L2">L2</MenuItem>
                <MenuItem value="L3">L3</MenuItem>
                <MenuItem value="M1">M1</MenuItem>
                <MenuItem value="M2">M2</MenuItem>
                <MenuItem value="D">Doctorat</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Statut Bourse</InputLabel>
              <Select value={filterScholarship} label="Statut Bourse" onChange={e => setFilterScholarship(e.target.value)}>
                <MenuItem value="all">Tous</MenuItem>
                <MenuItem value="boursier">Boursiers</MenuItem>
                <MenuItem value="non-boursier">Non-Boursiers</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Matricule</TableCell>
                <TableCell>CIN</TableCell>
                <TableCell>Nom & Prénom</TableCell>
                <TableCell>Faculté</TableCell>
                <TableCell>Niveau</TableCell>
                <TableCell>Statut Bourse</TableCell>
                <TableCell>Date d'inscription</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedStudents.map(student => <TableRow key={student.id} hover>
                  <TableCell>{student.matricule}</TableCell>
                  <TableCell>{student.cin}</TableCell>
                  <TableCell>{`${student.lastName} ${student.firstName}`}</TableCell>
                  <TableCell>{student.facultyName}</TableCell>
                  <TableCell>{student.level}</TableCell>
                  <TableCell>
                    <Chip label={student.scholarshipStatus === 'boursier' ? 'Boursier' : 'Non-Boursier'} size="small" color={student.scholarshipStatus === 'boursier' ? 'success' : 'default'} />
                  </TableCell>
                  <TableCell>{formatDate(student.registrationDate)}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => navigate(`/etudiants/${student.id}`)} title="Voir">
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => navigate(`/etudiants/${student.id}/modifier`)} title="Modifier">
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error" title="Supprimer">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination component="div" count={filteredStudents.length} page={page} onPageChange={handleChangePage} rowsPerPage={rowsPerPage} onRowsPerPageChange={handleChangeRowsPerPage} labelRowsPerPage="Lignes par page:" labelDisplayedRows={({
        from,
        to,
        count
      }) => `${from}-${to} sur ${count}`} />
      </Paper>
    </div>;
};