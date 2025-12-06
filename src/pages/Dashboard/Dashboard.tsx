import React, { useEffect, useState } from 'react';
import { Grid, Paper, Typography, CircularProgress } from '@mui/material';
import { PeopleAlt as PeopleIcon, School as SchoolIcon, PersonOff as PersonOffIcon } from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { PieChart, Pie, Cell, Legend } from 'recharts';
import { DashboardStats, Student } from '../../types';
import { RecentRegistrationsTable } from './RecentRegistrationsTable';

// Mock data pour dashboard
const mockDashboardData: DashboardStats = {
  totalStudents: 1245,
  scholarshipStudents: 783,
  nonScholarshipStudents: 462,
  recentRegistrations: [{
    id: '1',
    matricule: '20230001',
    cin: '12345678',
    firstName: 'Mohamed',
    lastName: 'Ben Ali',
    dateOfBirth: '1998-05-15',
    placeOfBirth: 'Tunis',
    gender: 'M',
    address: '123 Rue de la Liberté',
    phone: '98765432',
    email: 'mohamed@example.com',
    facultyId: '1',
    facultyName: 'Sciences',
    level: 'L3',
    academicYear: '2023-2024',
    scholarshipStatus: 'boursier',
    registrationDate: '2023-09-15'
  }, {
    id: '2',
    matricule: '20230002',
    cin: '87654321',
    firstName: 'Amina',
    lastName: 'Trabelsi',
    dateOfBirth: '1999-03-22',
    placeOfBirth: 'Sfax',
    gender: 'F',
    address: '45 Avenue Habib Bourguiba',
    phone: '55443322',
    email: 'amina@example.com',
    facultyId: '2',
    facultyName: 'Lettres',
    level: 'M1',
    academicYear: '2023-2024',
    scholarshipStatus: 'non-boursier',
    registrationDate: '2023-09-14'
  }, {
    id: '3',
    matricule: '20230003',
    cin: '11223344',
    firstName: 'Ahmed',
    lastName: 'Karoui',
    dateOfBirth: '2000-11-05',
    placeOfBirth: 'Sousse',
    gender: 'M',
    address: '78 Rue de Marseille',
    phone: '99887766',
    email: 'ahmed@example.com',
    facultyId: '3',
    facultyName: 'Droit',
    level: 'L2',
    academicYear: '2023-2024',
    scholarshipStatus: 'boursier',
    registrationDate: '2023-09-13'
  }, {
    id: '4',
    matricule: '20230004',
    cin: '55667788',
    firstName: 'Fatma',
    lastName: 'Mansour',
    dateOfBirth: '1997-08-18',
    placeOfBirth: 'Bizerte',
    gender: 'F',
    address: '34 Avenue de Paris',
    phone: '22113344',
    email: 'fatma@example.com',
    facultyId: '4',
    facultyName: 'Médecine',
    level: 'M2',
    academicYear: '2023-2024',
    scholarshipStatus: 'boursier',
    registrationDate: '2023-09-12'
  }],
  studentsByFaculty: [{
    name: 'Sciences',
    count: 350
  }, {
    name: 'Lettres',
    count: 280
  }, {
    name: 'Droit',
    count: 225
  }, {
    name: 'Médecine',
    count: 190
  }, {
    name: 'Ingénierie',
    count: 200
  }],
  studentsByLevel: [{
    level: 'L1',
    count: 320
  }, {
    level: 'L2',
    count: 280
  }, {
    level: 'L3',
    count: 250
  }, {
    level: 'M1',
    count: 210
  }, {
    level: 'M2',
    count: 150
  }, {
    level: 'D',
    count: 35
  }],
  registrationsByMonth: [{
    month: 'Jan',
    count: 65
  }, {
    month: 'Fév',
    count: 45
  }, {
    month: 'Mar',
    count: 35
  }, {
    month: 'Avr',
    count: 30
  }, {
    month: 'Mai',
    count: 25
  }, {
    month: 'Juin',
    count: 40
  }, {
    month: 'Juil',
    count: 50
  }, {
    month: 'Août',
    count: 120
  }, {
    month: 'Sep',
    count: 450
  }, {
    month: 'Oct',
    count: 280
  }, {
    month: 'Nov',
    count: 70
  }, {
    month: 'Déc',
    count: 35
  }]
};
const COLORS = ['#1E4D8A', '#1FA783', '#F59E0B', '#EF4444', '#8B5CF6'];
interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}
const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color
}) => <Paper className="p-4 flex items-center">
    <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{
    backgroundColor: `${color}20`
  }}>
      <span style={{
      color
    }}>
        {icon}
      </span>
    </div>
    <div>
      <Typography variant="body2" color="textSecondary">
        {title}
      </Typography>
      <Typography variant="h5" component="div" className="font-bold">
        {value.toLocaleString()}
      </Typography>
    </div>
  </Paper>;
export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Simulate API call
    const fetchDashboardData = async () => {
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStats(mockDashboardData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>;
  }
  if (!stats) {
    return <Typography variant="h6" color="error" className="text-center">
        Erreur lors du chargement des données
      </Typography>;
  }
  const scholarshipPercentage = Math.round(stats.scholarshipStudents / stats.totalStudents * 100);
  const nonScholarshipPercentage = 100 - scholarshipPercentage;
  const scholarshipData = [{
    name: 'Boursiers',
    value: stats.scholarshipStudents
  }, {
    name: 'Non-Boursiers',
    value: stats.nonScholarshipStudents
  }];
  return <div className="space-y-6">
      <Typography variant="h5" component="h1" className="font-bold text-primary-blue">
        Tableau de bord
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard title="Total Étudiants" value={stats.totalStudents} icon={<PeopleIcon />} color="#1E4D8A" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Étudiants Boursiers" value={stats.scholarshipStudents} icon={<SchoolIcon />} color="#1FA783" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Étudiants Non-Boursiers" value={stats.nonScholarshipStudents} icon={<PersonOffIcon />} color="#F59E0B" />
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper className="p-4 h-80">
            <Typography variant="subtitle1" className="font-medium mb-4">
              Inscriptions par mois
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={stats.registrationsByMonth}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#1E4D8A" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper className="p-4 h-80">
            <Typography variant="subtitle1" className="font-medium mb-4">
              Répartition des bourses
            </Typography>
            <div className="flex flex-col items-center justify-center h-[90%]">
              <ResponsiveContainer width="100%" height="70%">
                <PieChart>
                  <Pie data={scholarshipData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {scholarshipData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-around w-full mt-2">
                <div className="text-center">
                  <div className="text-sm text-gray-500">Boursiers</div>
                  <div className="font-medium">{scholarshipPercentage}%</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Non-Boursiers</div>
                  <div className="font-medium">{nonScholarshipPercentage}%</div>
                </div>
              </div>
            </div>
          </Paper>
        </Grid>
      </Grid>
      <Paper className="p-4">
        <Typography variant="subtitle1" className="font-medium mb-4">
          Derniers étudiants inscrits
        </Typography>
        <RecentRegistrationsTable students={stats.recentRegistrations} />
      </Paper>
    </div>;
};