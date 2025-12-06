import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Paper,
  Typography,
  Grid,
  Avatar,
  Button,
  Chip,
  Divider,
  CircularProgress,
} from "@mui/material";
import {
  Edit as EditIcon,
  ArrowBack as ArrowBackIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
} from "@mui/icons-material";
import { Student } from "../../types";
import { mockStudents } from "../../services/mockData";
export const StudentDetails: React.FC = () => {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const foundStudent = mockStudents.find((s) => s.id === id);
        setStudent(foundStudent || null);
      } catch (error) {
        console.error("Error fetching student:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>
    );
  }
  if (!student) {
    return (
      <Paper className="p-6">
        <Typography variant="h6" color="error">
          Étudiant non trouvé
        </Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/etudiants")}
          className="mt-4"
        >
          Retour à la liste
        </Button>
      </Paper>
    );
  }
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("fr-FR").format(new Date(dateString));
  };
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/etudiants")}
        >
          Retour à la liste
        </Button>
        <div className="space-x-2">
          <Button variant="outlined" startIcon={<PrintIcon />}>
            Imprimer
          </Button>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/etudiants/${id}/modifier`)}
            sx={{
              backgroundColor: "#1E4D8A",
              "&:hover": {
                backgroundColor: "#173d6e",
              },
            }}
          >
            Modifier
          </Button>
        </div>
      </div>
      <Paper className="p-6 ">
        <Grid container spacing={4}>
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Avatar
              src={student.photo}
              alt={`${student.firstName} ${student.lastName}`}
              sx={{ width: 150, height: 150, mb: 2 }}
            />

            <Typography variant="h5" className="font-bold text-center">
              {`${student.firstName} ${student.lastName}`}
            </Typography>

            <Typography
              variant="body2"
              color="textSecondary"
              className="text-center"
            >
              {student.matricule}
            </Typography>

            <Chip
              label={
                student.scholarshipStatus === "boursier"
                  ? "Boursier"
                  : "Non-Boursier"
              }
              color={
                student.scholarshipStatus === "boursier" ? "success" : "default"
              }
              className="mt-2"
            />
          </Grid>

          <Grid item xs={12} md={8}>
            <Typography
              variant="h6"
              className="font-bold mb-3 text-primary-blue"
            >
              Informations Personnelles
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  CIN
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {student.cin}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Genre
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {student.gender === "M" ? "Masculin" : "Féminin"}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Date de naissance
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {formatDate(student.dateOfBirth)}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Lieu de naissance
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {student.placeOfBirth}
                </Typography>
              </Grid>
            </Grid>
            <Divider className="my-4" />
            <Typography
              variant="h6"
              className="font-bold mb-3 text-primary-blue"
            >
              Coordonnées
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <div className="flex items-center">
                  <EmailIcon className="mr-2 text-gray-500" fontSize="small" />
                  <Typography variant="body1">{student.email}</Typography>
                </div>
              </Grid>
              <Grid item xs={12}>
                <div className="flex items-center">
                  <PhoneIcon className="mr-2 text-gray-500" fontSize="small" />
                  <Typography variant="body1">{student.phone}</Typography>
                </div>
              </Grid>
              <Grid item xs={12}>
                <div className="flex items-start">
                  <LocationIcon
                    className="mr-2 text-gray-500"
                    fontSize="small"
                  />
                  <Typography variant="body1">{student.address}</Typography>
                </div>
              </Grid>
            </Grid>
            <Divider className="my-4" />
            <Typography
              variant="h6"
              className="font-bold mb-3 text-primary-blue"
            >
              Informations Académiques
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Faculté
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {student.facultyName}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Niveau
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {student.level}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Année académique
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {student.academicYear}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Date d'inscription
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {formatDate(student.registrationDate)}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </div>
  );
};
