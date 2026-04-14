let barChart;
let lineChart;

window.onload = function () {
  initCharts();
  loadDashboardData();
};

// LOAD DASHBOARD DATA
function loadDashboardData() {
  let students = JSON.parse(localStorage.getItem("students")) || [];

  if (students.length === 0) return;

  let totalMarks = 0, totalAttendance = 0, totalAssignments = 0;

  students.forEach(s => {
    totalMarks += s.marks;
    totalAttendance += s.attendance;
    totalAssignments += s.assignments;
  });

  let avgMarks = (totalMarks / students.length).toFixed(2);
  let avgAttendance = (totalAttendance / students.length).toFixed(2);
  let avgAssignments = (totalAssignments / students.length).toFixed(2);

  let result = (avgMarks * 0.5 + avgAttendance * 0.2 + avgAssignments * 0.3).toFixed(2);

  document.getElementById("marksVal").innerText = avgMarks + "%";
  document.getElementById("attVal").innerText = avgAttendance + "%";
  document.getElementById("assVal").innerText = avgAssignments + "%";
  document.getElementById("result").innerText = result + "%";

  barChart.data.datasets[0].data = [avgMarks, avgAttendance, avgAssignments];
  barChart.update();

  lineChart.data.datasets[0].data = [avgMarks, avgAttendance, avgAssignments];
  lineChart.update();
}

// INIT CHARTS
function initCharts() {
  barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: ["Marks", "Attendance", "Assignments"],
      datasets: [{
        label: "Performance",
        data: [0, 0, 0]
      }]
    }
  });

  lineChart = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: ["Marks", "Attendance", "Assignments"],
      datasets: [{
        label: "Trend",
        data: [0, 0, 0],
        fill: true
      }]
    }
  });
}


// ================= DASHBOARD =================
async function loadDashboard(){

  let res = await fetch("http://localhost:5000/students");
  let students = await res.json();

  if(students.length === 0){
    document.getElementById("leaderboard").innerHTML = "No data ❌";
    return;
  }

  let totalMarks = 0;
  let totalAttendance = 0;
  let totalAssignments = 0;

  students.forEach(s => {
    totalMarks += Number(s.marks);
    totalAttendance += Number(s.attendance);
    totalAssignments += Number(s.assignments);
  });

  let avgMarks = (totalMarks / students.length).toFixed(2);
  let avgAttendance = (totalAttendance / students.length).toFixed(2);
  let avgAssignments = (totalAssignments / students.length).toFixed(2);

  let result = (
    avgMarks * 0.5 +
    avgAttendance * 0.2 +
    avgAssignments * 0.3
  ).toFixed(2);

  // ✅ UPDATE CARDS
  document.getElementById("marksVal").innerText = avgMarks + "%";
  document.getElementById("attVal").innerText = avgAttendance + "%";
  document.getElementById("assVal").innerText = avgAssignments + "%";
  document.getElementById("result").innerText = result + "%";

  // ✅ LEADERBOARD
  students.sort((a,b)=> b.marks - a.marks);

  let board = document.getElementById("leaderboard");
  board.innerHTML = "";

  students.slice(0,3).forEach((s,index)=>{
    let medal = index===0?"🥇":index===1?"🥈":"🥉";
    board.innerHTML += `<p>${medal} ${s.name} - ${s.marks}%</p>`;
  });
}


// ================= SEARCH =================
async function searchStudent(){

  // ✅ FIXED ID
  let input = document.getElementById("searchName").value.trim().toLowerCase();

  let res = await fetch("http://localhost:5000/students");
  let students = await res.json();

  let student = students.find(s => 
    s.name && s.name.toLowerCase().includes(input)
  );

  if(!student){
    alert("No such student ❌");
    return;
  }

  // ✅ FIX: declare properly
  let selectedStudent = student;

  let marks = Number(student.marks) || 0;
  let attendance = Number(student.attendance) || 0;
  let assignments = Number(student.assignments) || 0;

  // ✅ FIX: calculate if not present
  let result = student.result || (
    marks * 0.5 +
    attendance * 0.2 +
    assignments * 0.3
  ).toFixed(2);

  // ✅ SAME UI (no change)
  document.getElementById("marksVal").innerText = marks + "%";
  document.getElementById("attVal").innerText = attendance + "%";
  document.getElementById("assVal").innerText = assignments + "%";
  document.getElementById("result").innerText = result + "%";

  // ✅ GRAPH UPDATE (same)
  // ✅ BAR CHART FIX
// ✅ GRAPH UPDATE (FINAL)

if(typeof barChart !== "undefined" && barChart){
  barChart.data.datasets[0].data = [marks, attendance, assignments];
  barChart.update();
}

if(typeof lineChart !== "undefined" && lineChart){
  lineChart.data.datasets[0].data = [marks, attendance, assignments];
  lineChart.update();
}
// ================= PROFILE =================
function showProfile() {

  if (!selectedStudent) {
    alert("Search student first!");
    return;
  }

  let s = selectedStudent;

  document.getElementById("profileSection").style.display = "block";

  document.getElementById("p_name").innerText = s.name;
  document.getElementById("p_marks").innerText = s.marks + "%";
  document.getElementById("p_att").innerText = s.attendance + "%";
  document.getElementById("p_ass").innerText = s.assignments + "%";
  document.getElementById("p_result").innerText = s.result + "%";

  document.getElementById("p_dob").innerText = formatDate(s.dob);
  document.getElementById("p_father").innerText = s.father || "-";
  document.getElementById("p_mother").innerText = s.mother || "-";
  document.getElementById("p_phone").innerText = s.phone || "-";
  document.getElementById("p_alternate").innerText = s.alternatePhone || "-";
  document.getElementById("p_address").innerText = s.address || "-";
}


// ================= DATE =================
function formatDate(d) {
  if (!d) return "-";
  let date = new Date(d);
  return date.getDate().toString().padStart(2,'0') + "/" +
         (date.getMonth()+1).toString().padStart(2,'0') + "/" +
         date.getFullYear();
}


// ================= NAV =================
function openStudentDetails() {
  window.location.href = "student.html";
}

function openBatchDetails() {
  window.location.href = "batch.html";
}

function goSignup(){
  window.location.href = "signup.html";
}}

function openStudentDetails(){
  window.location.href = "student.html";
}

function openBatchDetails(){
  window.location.href = "batch.html";
}