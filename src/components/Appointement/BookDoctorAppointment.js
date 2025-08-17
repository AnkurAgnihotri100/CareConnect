import React, { useState } from "react";
import {
  Button,
  TextField,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Divider,
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import PaymentIcon from "@mui/icons-material/Payment";

// Define styles for the component
const useStyles = makeStyles({
  root: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },
  card: {
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    maxWidth: "700px",
    width: "100%",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  doctorCard: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
  },
  doctorImage: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    marginRight: "20px",
  },
  doctorInfo: {
    flex: 1,
  },
  divider: {
    margin: "20px 0",
  },
  button: {
    marginTop: "25px",
    padding: "12px",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "16px",
  },
});

const BookDoctorAppointment = ({
  doctorId,
  doctorName,
  doctorImage,
  specialization,
  price,
  reviews,
  onSubmit,
}) => {
  const classes = useStyles();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [problem, setProblem] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");

  const handleSubmit = () => {
    const appointmentDetails = {
      doctorId,
      doctorName,
      specialization,
      price,
      reviews,
      name,
      age,
      gender,
      problem,
      appointmentDate,
      appointmentTime,
    };
    onSubmit(appointmentDetails);
  };

  return (
    <div className={classes.root}>
      <Card className={classes.card}>
        {/* Doctor Info Section */}
        <div className={classes.doctorCard}>
          <CardMedia
            component="img"
            image={doctorImage}
            alt={doctorName}
            className={classes.doctorImage}
          />
          <div className={classes.doctorInfo}>
            <Typography variant="h6">{doctorName}</Typography>
            <Typography color="textSecondary">{specialization}</Typography>
            <Typography variant="body2">₹{price} / consultation</Typography>
            <Typography variant="body2">⭐ {reviews} reviews</Typography>
          </div>
        </div>

        <Divider className={classes.divider} />

        {/* Patient Registration Form */}
        <Typography variant="h6" className={classes.header}>
          Patient Information
        </Typography>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
                margin="normal"
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Age"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                fullWidth
                margin="normal"
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                fullWidth
                margin="normal"
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Problem Description"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                fullWidth
                margin="normal"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Appointment Date"
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                fullWidth
                margin="normal"
                InputLabelProps={{
                  shrink: true,
                }}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Appointment Time"
                type="time"
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                fullWidth
                margin="normal"
                InputLabelProps={{
                  shrink: true,
                }}
                required
              />
            </Grid>
          </Grid>
        </CardContent>

        {/* Confirm & Pay Button */}
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          className={classes.button}
          startIcon={<PaymentIcon />}
          fullWidth
        >
          Confirm & Pay ₹{price}
        </Button>
      </Card>
    </div>
  );
};

export default BookDoctorAppointment;
