import React, { useEffect, useState } from 'react';
import { Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, TextField, InputAdornment, Button, CircularProgress } from '@mui/material';
import { Search as SearchIcon, Download as DownloadIcon, Print as PrintIcon } from '@mui/icons-material';
import { Student } from '../../types';
import { mockStudents } from '../../services/mockData';
export const NonScholarshipList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const nonScholarshipStudents = mockStudents.filter(s => s.scholarshipStatus === 'non-boursier');
        setStudents(nonScholarshipStudents);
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
  const filteredStudents = students.filter(student => student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || student.matricule.toLowerCase().includes(searchTerm.toLowerCase()));
  const paginatedStudents = filteredStudents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('fr-FR').format(new Date(dateString));
  };
  const handleExport = () => {
    alert('Export de la liste des non-boursiers...');
  };
  const handlePrint = () => {
    window.print();
  };
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>;
  }
  return <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Typography variant="h5" component="h1" className="font-bold text-primary-blue">
          Liste des Étudiants Non-Boursiers
        </Typography>
        <div className="space-x-2">
          <Button variant="outlined" startIcon={<PrintIcon />} onClick={handlePrint}>
            Imprimer
          </Button>
          <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleExport} sx={{
          backgroundColor: '#1FA783',
          '&:hover': {
            backgroundColor: '#188968'
          }
        }}>
            Exporter Excel
          </Button>
        </div>
      </div>
      <Paper className="p-4">
        <div className="mb-4">
          <TextField fullWidth placeholder="Rechercher un étudiant..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} InputProps={{
          startAdornment: <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
        }} />
        </div>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>N°</TableCell>
                <TableCell>Matricule</TableCell>
                <TableCell>CIN</TableCell>
                <TableCell>Nom & Prénom</TableCell>
                <TableCell>Faculté</TableCell>
                <TableCell>Niveau</TableCell>
                <TableCell>Date d'inscription</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedStudents.map((student, index) => <TableRow key={student.id} hover>
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{student.matricule}</TableCell>
                  <TableCell>{student.cin}</TableCell>
                  <TableCell>{`${student.lastName} ${student.firstName}`}</TableCell>
                  <TableCell>{student.facultyName}</TableCell>
                  <TableCell>{student.level}</TableCell>
                  <TableCell>{formatDate(student.registrationDate)}</TableCell>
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