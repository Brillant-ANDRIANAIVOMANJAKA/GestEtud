import React, { useState } from 'react';
import { Paper, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Alert, LinearProgress, Chip, Stepper, Step, StepLabel } from '@mui/material';
import { CloudUpload as UploadIcon, CheckCircle as CheckIcon, Error as ErrorIcon, Download as DownloadIcon } from '@mui/icons-material';
const steps = ['Upload du fichier', 'Validation des données', 'Import terminé'];
export const ExcelImport: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errors, setErrors] = useState<any[]>([]);
  const [successCount, setSuccessCount] = useState(0);
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setActiveStep(1);
      // Simulate validation
      setTimeout(() => {
        setErrors([{
          row: 5,
          field: 'Email',
          message: "Format d'email invalide"
        }, {
          row: 12,
          field: 'CIN',
          message: 'CIN déjà existant'
        }]);
      }, 500);
    }
  };
  const handleImport = async () => {
    setImporting(true);
    setActiveStep(2);
    // Simulate import progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setProgress(i);
    }
    setSuccessCount(48);
    setImporting(false);
  };
  const downloadTemplate = () => {
    // In a real app, this would download an actual Excel template
    alert('Téléchargement du modèle Excel...');
  };
  return <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Typography variant="h5" component="h1" className="font-bold text-primary-blue">
          Import Excel
        </Typography>
        <Button variant="outlined" startIcon={<DownloadIcon />} onClick={downloadTemplate}>
          Télécharger le modèle
        </Button>
      </div>
      <Paper className="p-6">
        <Stepper activeStep={activeStep} className="mb-6">
          {steps.map(label => <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>)}
        </Stepper>
        {activeStep === 0 && <div className="flex flex-col items-center justify-center py-12">
            <input type="file" accept=".xlsx,.xls" onChange={handleFileSelect} style={{
          display: 'none'
        }} id="file-upload" />
            <label htmlFor="file-upload">
              <Button variant="contained" component="span" startIcon={<UploadIcon />} size="large" sx={{
            backgroundColor: '#1E4D8A',
            '&:hover': {
              backgroundColor: '#173d6e'
            },
            py: 2,
            px: 4
          }}>
                Choisir un fichier Excel
              </Button>
            </label>
            <Typography variant="body2" color="textSecondary" className="mt-4">
              Formats acceptés: .xlsx, .xls
            </Typography>
          </div>}
        {activeStep === 1 && file && <div className="space-y-4">
            <Alert severity="info">
              Fichier sélectionné: <strong>{file.name}</strong>
            </Alert>
            {errors.length > 0 && <Alert severity="warning">
                {errors.length} erreur(s) détectée(s). Veuillez corriger les
                erreurs avant d'importer.
              </Alert>}
            {errors.length > 0 && <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Ligne</TableCell>
                      <TableCell>Champ</TableCell>
                      <TableCell>Erreur</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {errors.map((error, index) => <TableRow key={index}>
                        <TableCell>{error.row}</TableCell>
                        <TableCell>{error.field}</TableCell>
                        <TableCell>
                          <Chip label={error.message} size="small" color="error" icon={<ErrorIcon />} />
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
              </TableContainer>}
            <div className="flex justify-end space-x-2">
              <Button onClick={() => setActiveStep(0)}>Annuler</Button>
              <Button variant="contained" onClick={handleImport} disabled={errors.length > 0} sx={{
            backgroundColor: '#1E4D8A',
            '&:hover': {
              backgroundColor: '#173d6e'
            }
          }}>
                Importer les données
              </Button>
            </div>
          </div>}
        {activeStep === 2 && <div className="space-y-4">
            {importing ? <div>
                <Typography variant="body1" className="mb-2">
                  Import en cours...
                </Typography>
                <LinearProgress variant="determinate" value={progress} />
                <Typography variant="body2" color="textSecondary" className="mt-1 text-center">
                  {progress}%
                </Typography>
              </div> : <Alert severity="success" icon={<CheckIcon />}>
                <Typography variant="h6">
                  Import terminé avec succès!
                </Typography>
                <Typography variant="body2">
                  {successCount} étudiants ont été importés.
                </Typography>
              </Alert>}
            {!importing && <div className="flex justify-end">
                <Button variant="contained" onClick={() => {
            setActiveStep(0);
            setFile(null);
            setErrors([]);
            setProgress(0);
          }} sx={{
            backgroundColor: '#1E4D8A',
            '&:hover': {
              backgroundColor: '#173d6e'
            }
          }}>
                  Nouvel import
                </Button>
              </div>}
          </div>}
      </Paper>
      <Paper className="p-4">
        <Typography variant="subtitle1" className="font-medium mb-2">
          Instructions
        </Typography>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li>Téléchargez le modèle Excel pour voir le format requis</li>
          <li>Remplissez toutes les colonnes obligatoires</li>
          <li>
            Assurez-vous que les formats de date sont corrects (JJ/MM/AAAA)
          </li>
          <li>Les matricules et CIN doivent être uniques</li>
          <li>
            Le système vérifiera automatiquement les données avant l'import
          </li>
        </ul>
      </Paper>
    </div>;
};