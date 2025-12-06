import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Button } from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Student } from '../../types';
interface RecentRegistrationsTableProps {
  students: Student[];
}
export const RecentRegistrationsTable: React.FC<RecentRegistrationsTableProps> = ({
  students
}) => {
  const navigate = useNavigate();
  const handleViewStudent = (id: string) => {
    navigate(`/etudiants/${id}`);
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR').format(date);
  };
  return <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Matricule</TableCell>
            <TableCell>Nom & Prénom</TableCell>
            <TableCell>Faculté</TableCell>
            <TableCell>Niveau</TableCell>
            <TableCell>Statut Bourse</TableCell>
            <TableCell>Date d'inscription</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map(student => <TableRow key={student.id} hover>
              <TableCell>{student.matricule}</TableCell>
              <TableCell>{`${student.lastName} ${student.firstName}`}</TableCell>
              <TableCell>{student.facultyName}</TableCell>
              <TableCell>{student.level}</TableCell>
              <TableCell>
                <Chip label={student.scholarshipStatus === 'boursier' ? 'Boursier' : 'Non-Boursier'} size="small" color={student.scholarshipStatus === 'boursier' ? 'success' : 'default'} />
              </TableCell>
              <TableCell>{formatDate(student.registrationDate)}</TableCell>
              <TableCell align="right">
                <Button size="small" startIcon={<VisibilityIcon />} onClick={() => handleViewStudent(student.id)}>
                  Voir
                </Button>
              </TableCell>
            </TableRow>)}
        </TableBody>
      </Table>
    </TableContainer>;
};