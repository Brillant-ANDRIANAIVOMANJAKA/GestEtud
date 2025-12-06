import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Paper, Typography, TextField, Button, Grid, FormControl, InputLabel, Select, MenuItem, Stepper, Step, StepLabel, RadioGroup, FormControlLabel, Radio, FormLabel, CircularProgress } from '@mui/material';
import { ArrowBack as ArrowBackIcon, Save as SaveIcon } from '@mui/icons-material';
import { Student, StudentLevel, ScholarshipStatus } from '../../types';
import { mockStudents, mockFaculties } from '../../services/mockData';
const steps = ['Informations Personnelles', 'Coordonnées', 'Informations Académiques'];
export const AddEditStudent: React.FC = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const isEdit = id !== 'nouveau';
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    matricule: '',
    cin: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    placeOfBirth: '',
    gender: 'M' as 'M' | 'F',
    address: '',
    phone: '',
    email: '',
    facultyId: '',
    level: '' as StudentLevel,
    academicYear: '2023-2024',
    scholarshipStatus: 'non-boursier' as ScholarshipStatus
  });
  useEffect(() => {
    if (isEdit) {
      const fetchStudent = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          const student = mockStudents.find(s => s.id === id);
          if (student) {
            setFormData({
              matricule: student.matricule,
              cin: student.cin,
              firstName: student.firstName,
              lastName: student.lastName,
              dateOfBirth: student.dateOfBirth,
              placeOfBirth: student.placeOfBirth,
              gender: student.gender,
              address: student.address,
              phone: student.phone,
              email: student.email,
              facultyId: student.facultyId,
              level: student.level,
              academicYear: student.academicYear,
              scholarshipStatus: student.scholarshipStatus
            });
          }
        } catch (error) {
          console.error('Error fetching student:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchStudent();
    }
  }, [id, isEdit]);
  const handleChange = (field: string) => (event: any) => {
    setFormData({
      ...formData,
      [field]: event.target.value
    });
  };
  const handleNext = () => {
    setActiveStep(prevStep => prevStep + 1);
  };
  const handleBack = () => {
    setActiveStep(prevStep => prevStep - 1);
  };
  const handleSubmit = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Saving student:', formData);
      navigate('/etudiants');
    } catch (error) {
      console.error('Error saving student:', error);
    } finally {
      setSaving(false);
    }
  };
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>;
  }
  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="Matricule" value={formData.matricule} onChange={handleChange('matricule')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="CIN" value={formData.cin} onChange={handleChange('cin')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="Prénom" value={formData.firstName} onChange={handleChange('firstName')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="Nom" value={formData.lastName} onChange={handleChange('lastName')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required type="date" label="Date de naissance" value={formData.dateOfBirth} onChange={handleChange('dateOfBirth')} InputLabelProps={{
              shrink: true
            }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="Lieu de naissance" value={formData.placeOfBirth} onChange={handleChange('placeOfBirth')} />
            </Grid>
            <Grid item xs={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">Genre</FormLabel>
                <RadioGroup row value={formData.gender} onChange={handleChange('gender')}>
                  <FormControlLabel value="M" control={<Radio />} label="Masculin" />
                  <FormControlLabel value="F" control={<Radio />} label="Féminin" />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>;
      case 1:
        return <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField fullWidth required label="Adresse" value={formData.address} onChange={handleChange('address')} multiline rows={2} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="Téléphone" value={formData.phone} onChange={handleChange('phone')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required type="email" label="Email" value={formData.email} onChange={handleChange('email')} />
            </Grid>
          </Grid>;
      case 2:
        return <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Faculté</InputLabel>
                <Select value={formData.facultyId} label="Faculté" onChange={handleChange('facultyId')}>
                  {mockFaculties.map(faculty => <MenuItem key={faculty.id} value={faculty.id}>
                      {faculty.name}
                    </MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Niveau</InputLabel>
                <Select value={formData.level} label="Niveau" onChange={handleChange('level')}>
                  <MenuItem value="L1">L1</MenuItem>
                  <MenuItem value="L2">L2</MenuItem>
                  <MenuItem value="L3">L3</MenuItem>
                  <MenuItem value="M1">M1</MenuItem>
                  <MenuItem value="M2">M2</MenuItem>
                  <MenuItem value="D">Doctorat</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth required label="Année académique" value={formData.academicYear} onChange={handleChange('academicYear')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Statut Bourse</InputLabel>
                <Select value={formData.scholarshipStatus} label="Statut Bourse" onChange={handleChange('scholarshipStatus')}>
                  <MenuItem value="boursier">Boursier</MenuItem>
                  <MenuItem value="non-boursier">Non-Boursier</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>;
      default:
        return null;
    }
  };
  return <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/etudiants')}>
          Retour à la liste
        </Button>
        <Typography variant="h5" className="font-bold text-primary-blue">
          {isEdit ? "Modifier l'étudiant" : 'Ajouter un étudiant'}
        </Typography>
      </div>
      <Paper className="p-6">
        <Stepper activeStep={activeStep} className="mb-6">
          {steps.map(label => <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>)}
        </Stepper>
        <div className="min-h-[300px]">{renderStepContent(activeStep)}</div>
        <div className="flex justify-between mt-6">
          <Button disabled={activeStep === 0} onClick={handleBack}>
            Précédent
          </Button>
          <div className="space-x-2">
            {activeStep === steps.length - 1 ? <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSubmit} disabled={saving} sx={{
            backgroundColor: '#1E4D8A',
            '&:hover': {
              backgroundColor: '#173d6e'
            }
          }}>
                {saving ? <CircularProgress size={24} /> : 'Enregistrer'}
              </Button> : <Button variant="contained" onClick={handleNext} sx={{
            backgroundColor: '#1E4D8A',
            '&:hover': {
              backgroundColor: '#173d6e'
            }
          }}>
                Suivant
              </Button>}
          </div>
        </div>
      </Paper>
    </div>;
};