import React, { useState } from "react";
import {
  Typography,
  Button,
  Box,
  Card,
  Grid,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Rating,
} from "@mui/material";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
  root: {
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    maxWidth: 1200,
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    margin: "20px auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
  },
  doctorCard: {
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#f9f9f9",
  },
  doctorImageContainer: {
    width: "100px",
    height: "100px",
    overflow: "hidden",
    borderRadius: "50%",
    margin: "0 auto 15px auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  doctorImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  paragraph: {
    margin: "20px 0",
    textAlign: "center",
    color: "#555",
  },
  fee: {
    fontWeight: "bold",
    margin: "5px 0",
  },
  availability: {
    marginTop: "8px",
  },
  availableDay: {
    margin: "2px",
    backgroundColor: "#4caf50",
    color: "white",
    fontSize: "12px",
  },
  unavailableDay: {
    margin: "2px",
    backgroundColor: "#e0e0e0",
    color: "#555",
    fontSize: "12px",
  },
});

// Dummy doctor list with real-looking images & ratings
const doctorsList = [
  {
    id: 1,
    name: "Dr. Arjun Mehta",
    specialty: "Cardiologist",
    fee: 700,
    rating: 4.5,
    availability: ["Mon", "Wed", "Fri"],
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Dr. Priya Nair",
    specialty: "Pediatrician",
    fee: 800,
    rating: 4.7,
    availability: ["Tue", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Dr. Karan Singh",
    specialty: "Dermatologist",
    fee: 900,
    rating: 4.2,
    availability: ["Mon", "Tue", "Thu"],
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    id: 4,
    name: "Dr. Anjali Sharma",
    specialty: "Neurologist",
    fee: 1000,
    rating: 4.8,
    availability: ["Wed", "Fri", "Sat"],
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 5,
    name: "Dr. Ramesh Iyer",
    specialty: "Orthopedic",
    fee: 850,
    rating: 4.3,
    availability: ["Tue", "Thu", "Sun"],
    image: "https://randomuser.me/api/portraits/men/72.jpg",
  },
  {
    id: 6,
    name: "Dr. Neha Kapoor",
    specialty: "Gynecologist",
    fee: 950,
    rating: 4.6,
    availability: ["Mon", "Wed", "Sat"],
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 7,
    name: "Dr. Rohit Malhotra",
    specialty: "ENT Specialist",
    fee: 700,
    rating: 4.4,
    availability: ["Tue", "Thu", "Fri"],
    image: "https://randomuser.me/api/portraits/men/21.jpg",
  },
  {
    id: 8,
    name: "Dr. Shalini Gupta",
    specialty: "Oncologist",
    fee: 1200,
    rating: 4.9,
    availability: ["Mon", "Wed", "Sun"],
    image: "https://randomuser.me/api/portraits/women/29.jpg",
  },
  {
    id: 9,
    name: "Dr. Vikram Rathore",
    specialty: "Urologist",
    fee: 1100,
    rating: 4.5,
    availability: ["Tue", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/men/34.jpg",
  },
  {
    id: 10,
    name: "Dr. Pooja Desai",
    specialty: "Psychiatrist",
    fee: 950,
    rating: 4.7,
    availability: ["Wed", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/women/35.jpg",
  },
  {
    id: 11,
    name: "Dr. Sanjay Verma",
    specialty: "General Physician",
    fee: 500,
    rating: 4.3,
    availability: ["Mon", "Tue", "Sat"],
    image: "https://randomuser.me/api/portraits/men/37.jpg",
  },
  {
    id: 12,
    name: "Dr. Kavita Reddy",
    specialty: "Endocrinologist",
    fee: 1000,
    rating: 4.6,
    availability: ["Tue", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/women/38.jpg",
  },
  {
    id: 13,
    name: "Dr. Mohan Krishnan",
    specialty: "Cardiologist",
    fee: 1050,
    rating: 4.8,
    availability: ["Wed", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/men/41.jpg",
  },
  {
    id: 14,
    name: "Dr. Sneha Chawla",
    specialty: "Dermatologist",
    fee: 850,
    rating: 4.4,
    availability: ["Mon", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/women/42.jpg",
  },
  {
    id: 15,
    name: "Dr. Ajay Rawat",
    specialty: "Orthopedic",
    fee: 920,
    rating: 4.5,
    availability: ["Tue", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 16,
    name: "Dr. Tanya Kapoor",
    specialty: "Pediatrician",
    fee: 780,
    rating: 4.6,
    availability: ["Mon", "Wed", "Sat"],
    image: "https://randomuser.me/api/portraits/women/46.jpg",
  },
  {
    id: 17,
    name: "Dr. Deepak Kulkarni",
    specialty: "Neurologist",
    fee: 1150,
    rating: 4.7,
    availability: ["Tue", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/men/48.jpg",
  },
  {
    id: 18,
    name: "Dr. Ritu Saxena",
    specialty: "Gynecologist",
    fee: 980,
    rating: 4.5,
    availability: ["Wed", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/women/49.jpg",
  },
  {
    id: 19,
    name: "Dr. Harshad Patil",
    specialty: "ENT Specialist",
    fee: 720,
    rating: 4.3,
    availability: ["Mon", "Wed", "Sat"],
    image: "https://randomuser.me/api/portraits/men/50.jpg",
  },
  {
    id: 20,
    name: "Dr. Alka Joshi",
    specialty: "Oncologist",
    fee: 1300,
    rating: 4.9,
    availability: ["Tue", "Thu", "Sun"],
    image: "https://randomuser.me/api/portraits/women/52.jpg",
  },
  {
    id: 21,
    name: "Dr. Nikhil Sharma",
    specialty: "Psychiatrist",
    fee: 970,
    rating: 4.6,
    availability: ["Mon", "Wed", "Fri"],
    image: "https://randomuser.me/api/portraits/men/53.jpg",
  },
  {
    id: 22,
    name: "Dr. Sunita Rao",
    specialty: "General Physician",
    fee: 600,
    rating: 4.4,
    availability: ["Tue", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/women/54.jpg",
  },
  {
    id: 23,
    name: "Dr. Rajeev Bansal",
    specialty: "Endocrinologist",
    fee: 1100,
    rating: 4.7,
    availability: ["Mon", "Wed", "Sun"],
    image: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    id: 24,
    name: "Dr. Meera Pillai",
    specialty: "Dermatologist",
    fee: 880,
    rating: 4.5,
    availability: ["Tue", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/women/56.jpg",
  },
  {
    id: 25,
    name: "Dr. Ashok Menon",
    specialty: "Urologist",
    fee: 1080,
    rating: 4.6,
    availability: ["Wed", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/men/57.jpg",
  },
  {
    id: 26,
    name: "Dr. Rekha Sinha",
    specialty: "Gynecologist",
    fee: 920,
    rating: 4.4,
    availability: ["Mon", "Wed", "Sat"],
    image: "https://randomuser.me/api/portraits/women/58.jpg",
  },
  {
    id: 27,
    name: "Dr. Vivek Chauhan",
    specialty: "Cardiologist",
    fee: 1020,
    rating: 4.8,
    availability: ["Tue", "Thu", "Sun"],
    image: "https://randomuser.me/api/portraits/men/59.jpg",
  },
  {
    id: 28,
    name: "Dr. Smita Agarwal",
    specialty: "Pediatrician",
    fee: 850,
    rating: 4.6,
    availability: ["Wed", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/women/60.jpg",
  },
  {
    id: 29,
    name: "Dr. Arvind Nair",
    specialty: "Orthopedic",
    fee: 890,
    rating: 4.5,
    availability: ["Mon", "Thu", "Sat"],
    image: "https://randomuser.me/api/portraits/men/61.jpg",
  },
  {
    id: 30,
    name: "Dr. Bhavna Mishra",
    specialty: "Neurologist",
    fee: 1200,
    rating: 4.9,
    availability: ["Tue", "Fri", "Sun"],
    image: "https://randomuser.me/api/portraits/women/62.jpg",
  },
];


// Filter Component
const DoctorFilters = ({ specialty, setSpecialty, feeRange, setFeeRange }) => {
  return (
    <Box mb={3}>
      <FormControl fullWidth margin="normal">
        <InputLabel>Specialty</InputLabel>
        <Select
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          {[...new Set(doctorsList.map((d) => d.specialty))].map((spec) => (
            <MenuItem key={spec} value={spec}>
              {spec}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Typography gutterBottom>Fee Range (₹)</Typography>
      <Slider
        value={feeRange}
        onChange={(e, newValue) => setFeeRange(newValue)}
        valueLabelDisplay="auto"
        min={500}
        max={2500}
      />
    </Box>
  );
};

const SearchDoctors = ({ onDoctorSelect }) => {
  const classes = useStyles();

  const [specialty, setSpecialty] = useState("");
  const [feeRange, setFeeRange] = useState([500, 2500]);

  // Filter logic
  const filteredDoctors = doctorsList.filter(
    (doc) =>
      (specialty === "" || doc.specialty === specialty) &&
      doc.fee >= feeRange[0] &&
      doc.fee <= feeRange[1]
  );

  const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className={classes.root}>
      <Card className={classes.card}>
        <Typography variant="h4" gutterBottom className={classes.header}>
          Find a Doctor and Book an Appointment
        </Typography>
        <Typography variant="body1" className={classes.paragraph}>
          We are a team of expert doctors with 24/7 service. Choose your doctor
          and book an appointment.
        </Typography>

        {/* Filters */}
        <DoctorFilters
          specialty={specialty}
          setSpecialty={setSpecialty}
          feeRange={feeRange}
          setFeeRange={setFeeRange}
        />

        <Grid container spacing={2}>
          {filteredDoctors.map((doctor) => (
            <Grid item xs={12} sm={6} md={4} key={doctor.id}>
              <Box className={classes.doctorCard}>
                <div className={classes.doctorImageContainer}>
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className={classes.doctorImage}
                  />
                </div>
                <Typography variant="h6">{doctor.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {doctor.specialty}
                </Typography>
                <Typography className={classes.fee}>
                  ₹{doctor.fee} / consultation
                </Typography>

                {/* Rating */}
                <Rating
                  name="doctor-rating"
                  value={parseFloat(doctor.rating)}
                  precision={0.1}
                  readOnly
                />

                {/* Availability */}
                <Box className={classes.availability}>
                  {allDays.map((day) => (
                    <Chip
                      key={day}
                      label={day}
                      size="small"
                      className={
                        doctor.availability.includes(day)
                          ? classes.availableDay
                          : classes.unavailableDay
                      }
                    />
                  ))}
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ mt: 2 }}
                  onClick={() => onDoctorSelect(doctor.id, doctor.name)}
                >
                  Book Appointment
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Card>
    </div>
  );
};

export default SearchDoctors;
