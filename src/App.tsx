import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { MainLayout } from './components/Layout/MainLayout';
import { Login } from './pages/Login/Login';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { StudentsList } from './pages/Students/StudentsList';
import { StudentDetails } from './pages/Students/StudentDetails';
import { AddEditStudent } from './pages/Students/AddEditStudent';
import { ExcelImport } from './pages/Import/ExcelImport';
import { Certificates } from './pages/Certificates/Certificates';
import { ScholarshipList } from './pages/Lists/ScholarshipList';
import { NonScholarshipList } from './pages/Lists/NonScholarshipList';
import { Administration } from './pages/Admin/Administration';
const theme = createTheme({
  palette: {
    primary: {
      main: '#1E4D8A'
    },
    secondary: {
      main: '#1FA783'
    },
    background: {
      default: '#F8F9FA'
    }
  },
  typography: {
    fontFamily: '"Roboto", "Inter", "Helvetica", "Arial", sans-serif'
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none'
        }
      }
    }
  }
});
export function App() {
  return <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<MainLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/etudiants" element={<StudentsList />} />
              <Route path="/etudiants/:id" element={<StudentDetails />} />
              <Route path="/etudiants/:id/modifier" element={<AddEditStudent />} />
              <Route path="/import" element={<ExcelImport />} />
              <Route path="/certificats" element={<Certificates />} />
              <Route path="/boursiers" element={<ScholarshipList />} />
              <Route path="/non-boursiers" element={<NonScholarshipList />} />
              <Route path="/admin" element={<Administration />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>;
}