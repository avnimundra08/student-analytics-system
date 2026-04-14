let editId = null;

// ✅ ADD / UPDATE STUDENT
async function addStudent() {

  let student = {
    name: document.getElementById("name").value,
    marks: +document.getElementById("marks").value,
    attendance: +document.getElementById("attendance").value,
    assignments: +document.getElementById("assignments").value,
    subjects: {
  math: +document.getElementById("math").value,
  physics: +document.getElementById("physics").value,
    chemistry: +document.getElementById("chemistry").value,
      bio: +document.getElementById("bio").value,


  english: +document.getElementById("english").value
    },

    result: (
      document.getElementById("marks").value * 0.5 +
      document.getElementById("attendance").value * 0.2 +
      document.getElementById("assignments").value * 0.3
    ).toFixed(2),

    dob: document.getElementById("dob").value,
    father: document.getElementById("father").value,
    mother: document.getElementById("mother").value,
    phone: document.getElementById("phone").value,
    altPhone: document.getElementById("altPhone").value,
    address: document.getElementById("address").value
  };

  let url = "http://localhost:5000/add-student";
  let method = "POST";

  if(editId){
    url = `http://localhost:5000/update-student/${editId}`;
    method = "PUT";
  }

  await fetch(url,{
    method: method,
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(student)
  });

  editId = null;
  loadStudents();
}


// ✅ LOAD STUDENTS (TABLE)
async function loadStudents(){

  let res = await fetch("http://localhost:5000/students");
  let students = await res.json();

  console.log("DATA:", students); // 👈 ADD THIS

  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  students.forEach(s=>{
    table.innerHTML += `
      <tr>
        <td>${s.name || "-"}</td>
        <td>${s.marks || 0}%</td>
        <td>${s.attendance || 0}%</td>
        <td>${s.assignments || 0}%</td>
        <td>${s.result || 0}%</td>
       <td>
  <button onclick="viewStudent('${s._id}')">View</button>
  <button onclick="editStudent('${s._id}')">Edit</button>
  <button onclick="deleteStudent('${s._id}')">Delete</button>
</td>
      </tr>
    `;
  });
}

// ✅ DELETE
async function deleteStudent(id){

  if(!confirm("Delete this student?")) return;

  try {

    let res = await fetch(`http://localhost:5000/delete-student/${id}`,{
      method:"DELETE"
    });

    let data = await res.json();

    if(data.success){
      loadStudents(); // refresh table
    } else {
      alert("Delete failed");
    }

  } catch(err){
    console.log(err);
    alert("Server error");
  }
}

// ✅ EDIT (form fill)
async function editStudent(id){

  let res = await fetch("http://localhost:5000/students");
  let students = await res.json();

  let s = students.find(st => st._id === id);

  document.getElementById("name").value = s.name;
  document.getElementById("marks").value = s.marks;
  document.getElementById("attendance").value = s.attendance;
  document.getElementById("assignments").value = s.assignments;

  document.getElementById("dob").value = s.dob;
  document.getElementById("father").value = s.father;
  document.getElementById("mother").value = s.mother;
  document.getElementById("phone").value = s.phone;
  document.getElementById("altPhone").value = s.altPhone;
  document.getElementById("address").value = s.address;

  // ✅ IMPORTANT
  editId = id;
}

window.onload = loadStudents;