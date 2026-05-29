import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [appointments, setAppointments] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchAppointments = () => {
    fetch("http://localhost/appointment-system/api.php")
      .then((response) => response.json())
      .then((data) => setAppointments(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

const addAppointment = () => {

  if (!name.trim() || !email.trim() || !service.trim()) {
    alert("Please fill in all fields");
    return;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email address");
    return;
  }

  fetch("http://localhost/appointment-system/add_appointment.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      service
    })
  })
    .then((response) => response.json())
    .then((data) => {
      alert("Appointment added successfully!");

      fetchAppointments();

      setName("");
      setEmail("");
      setService("");
    })
    .catch((error) => {
      console.error(error);
    });
};
  const updateAppointment = () => {
    if (!name.trim() || !email.trim() || !service.trim()) {
  alert("Please fill in all fields");
  return;
}

if (!email.includes("@")) {
  alert("Please enter a valid email address");
  return;
}
  fetch("http://localhost/appointment-system/update_appointment_api.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: editingId,
      name,
      email,
      service
    })
  })
  .then((response) => response.json())
  .then((data) => {
    alert("Appointment updated successfully!");

    fetchAppointments();

    setName("");
    setEmail("");
    setService("");
    setEditingId(null);
  });

};
 const deleteAppointment = (id) => {

  if (!window.confirm("Are you sure you want to delete this appointment?")) {
    return;
  }

  fetch(`http://localhost/appointment-system/delete_appointment_api.php?id=${id}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      fetchAppointments();
    });

};

  return (
    <div className="container">

      <h1>Appointment Booking System</h1>

   <p style={{ textAlign: "center", color: "#666", marginBottom: "30px" }}>
     Manage appointments using React, PHP and MySQL
   </p>

      <div style={{marginBottom:"20px"}}>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        />

        <br /><br />

       <button onClick={editingId ? updateAppointment : addAppointment}>
  {editingId ? "Update Appointment" : "Add Appointment"}
</button>

      
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Service</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appointment) => (
            <tr key={appointment.id}>
              <td>{appointment.id}</td>
              <td>{appointment.name}</td>
              <td>{appointment.email}</td>
              <td>{appointment.service}</td>
              <td>
  <button
  className="delete-btn"
  onClick={() => deleteAppointment(appointment.id)}
>
  Delete
</button>
</td>
<td>
  <button onClick={() => {
    setEditingId(appointment.id);
    setName(appointment.name);
    setEmail(appointment.email);
    setService(appointment.service);
  }}>
    Edit
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;