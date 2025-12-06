import React, { useState } from 'react';
import { Paper, Typography, Grid, Card, CardContent, Button, TextField, FormControl, InputLabel, Select, MenuItem, Autocomplete } from '@mui/material';
import { Description as CertificateIcon, Download as DownloadIcon, Visibility as ViewIcon, QrCode as QrCodeIcon } from '@mui/icons-material';
import { QRCodeSVG } from 'qrcode.react';
import { mockStudents } from '../../services/mockData';
const certificateTypes = [{
  id: 'inscription',
  label: "Certificat d'inscription"
}, {
  id: 'scolarite',
  label: 'Certificat de scolarité'
}, {
  id: 'reussite',
  label: 'Certificat de réussite'
}, {
  id: 'bourse',
  label: 'Attestation de bourse'
}];
export const Certificates: React.FC = () => {
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [certificateType, setCertificateType] = useState('');
  const [generatedCertificate, setGeneratedCertificate] = useState<any>(null);
  const handleGenerate = () => {
    if (selectedStudent && certificateType) {
      const certificate = {
        id: Math.random().toString(36).substr(2, 9),
        studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
        matricule: selectedStudent.matricule,
        type: certificateTypes.find(t => t.id === certificateType)?.label,
        date: new Date().toLocaleDateString('fr-FR'),
        qrData: `https://university.edu/verify/${Math.random().toString(36).substr(2, 9)}`
      };
      setGeneratedCertificate(certificate);
    }
  };
  const handleDownloadPDF = () => {
    alert('Téléchargement du certificat PDF...');
  };
  return <div className="space-y-4">
      <Typography variant="h5" component="h1" className="font-bold text-primary-blue">
        Génération de Certificats
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper className="p-4">
            <Typography variant="h6" className="mb-4 font-medium">
              Nouveau Certificat
            </Typography>
            <div className="space-y-4">
              <Autocomplete options={mockStudents} getOptionLabel={option => `${option.firstName} ${option.lastName} (${option.matricule})`} value={selectedStudent} onChange={(event, newValue) => setSelectedStudent(newValue)} renderInput={params => <TextField {...params} label="Sélectionner un étudiant" required />} />
              <FormControl fullWidth required>
                <InputLabel>Type de certificat</InputLabel>
                <Select value={certificateType} label="Type de certificat" onChange={e => setCertificateType(e.target.value)}>
                  {certificateTypes.map(type => <MenuItem key={type.id} value={type.id}>
                      {type.label}
                    </MenuItem>)}
                </Select>
              </FormControl>
              <Button fullWidth variant="contained" onClick={handleGenerate} disabled={!selectedStudent || !certificateType} sx={{
              backgroundColor: '#1E4D8A',
              '&:hover': {
                backgroundColor: '#173d6e'
              }
            }}>
                Générer le certificat
              </Button>
            </div>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          {generatedCertificate ? <Paper className="p-4">
              <Typography variant="h6" className="mb-4 font-medium">
                Aperçu du Certificat
              </Typography>
              <Card variant="outlined" className="mb-4">
                <CardContent>
                  <div className="text-center space-y-3">
                    <CertificateIcon sx={{
                  fontSize: 60,
                  color: '#1E4D8A'
                }} />
                    <Typography variant="h6" className="font-bold">
                      {generatedCertificate.type}
                    </Typography>
                    <Typography variant="body1">
                      Délivré à:{' '}
                      <strong>{generatedCertificate.studentName}</strong>
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Matricule: {generatedCertificate.matricule}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Date: {generatedCertificate.date}
                    </Typography>
                    <div className="flex justify-center mt-4">
                      <QRCodeSVG value={generatedCertificate.qrData} size={100} />
                    </div>
                    <Typography variant="caption" color="textSecondary">
                      Code de vérification
                    </Typography>
                  </div>
                </CardContent>
              </Card>
              <div className="flex space-x-2">
                <Button fullWidth variant="outlined" startIcon={<ViewIcon />}>
                  Prévisualiser
                </Button>
                <Button fullWidth variant="contained" startIcon={<DownloadIcon />} onClick={handleDownloadPDF} sx={{
              backgroundColor: '#1FA783',
              '&:hover': {
                backgroundColor: '#188968'
              }
            }}>
                  Télécharger PDF
                </Button>
              </div>
            </Paper> : <Paper className="p-4 h-full flex items-center justify-center">
              <div className="text-center text-gray-400">
                <QrCodeIcon sx={{
              fontSize: 80,
              mb: 2
            }} />
                <Typography variant="body1">
                  Sélectionnez un étudiant et un type de certificat pour générer
                </Typography>
              </div>
            </Paper>}
        </Grid>
      </Grid>
      <Paper className="p-4">
        <Typography variant="subtitle1" className="font-medium mb-2">
          Types de certificats disponibles
        </Typography>
        <Grid container spacing={2}>
          {certificateTypes.map(type => <Grid item xs={12} sm={6} md={3} key={type.id}>
              <Card variant="outlined">
                <CardContent className="text-center">
                  <CertificateIcon sx={{
                fontSize: 40,
                color: '#1E4D8A',
                mb: 1
              }} />
                  <Typography variant="body2">{type.label}</Typography>
                </CardContent>
              </Card>
            </Grid>)}
        </Grid>
      </Paper>
    </div>;
};