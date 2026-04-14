let students = [];
let chart;

// LOAD STUDENTS
let Students = [];

async function loadStudents(){

  let res = await fetch("http://localhost:5000/students");
  students = await res.json();

  let s1 = document.getElementById("student1");
  let s2 = document.getElementById("student2");

  students.forEach(s=>{
    s1.innerHTML += `<option value="${s._id}">${s.name}</option>`;
    s2.innerHTML += `<option value="${s._id}">${s.name}</option>`;
  });
}

function compareStudents(){
  alert("Compare button working ✅");
}

window.onload = loadStudents;


// COMPARE FUNCTION
function compareStudents(){

  let id1 = document.getElementById("student1").value;
  let id2 = document.getElementById("student2").value;

  let a = students.find(s => s._id == id1);
  let b = students.find(s => s._id == id2);

  if(!a || !b){
    alert("Select students properly");
    return;
  }

  // 🟢 CARDS WITH HIGHLIGHT
  document.getElementById("marksCard").innerHTML = `
    Marks <br>
    <strong>${a.name}: ${a.marks}%</strong>
    <strong>${b.name}: ${b.marks}%</strong>
  `;

  document.getElementById("attendanceCard").innerHTML = `
    Attendance <br>
    <strong>${a.name}: ${a.attendance}%</strong>
    <strong>${b.name}: ${b.attendance}%</strong>
  `;

  document.getElementById("assignmentCard").innerHTML = `
    Assignments <br>
    <strong>${a.name}: ${a.assignments}%</strong>
    <strong>${b.name}: ${b.assignments}%</strong>
  `;


  // 🔥 GRAPH (PROPER VISUAL)
  if(chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels: ["Marks", "Attendance", "Assignments"],
      datasets: [
        {
          label: a.name,
          data: [a.marks, a.attendance, a.assignments]
        },
        {
          label: b.name,
          data: [b.marks, b.attendance, b.assignments]
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "top"
        }
      }
    }
  });

  // 🔥 PERFORMANCE ANALYSIS + SUGGESTIONS

let weakStudent = null;

if(a.marks < b.marks) weakStudent = a;
else if(b.marks < a.marks) weakStudent = b;

let suggestion = "";

if(weakStudent){

  suggestion = `<h3>⚠️ ${weakStudent.name} needs improvement</h3>`;

  if(weakStudent.marks < 50){
    suggestion += "<p>📚 Focus more on studies and revise daily.</p>";
  }

  if(weakStudent.attendance < 75){
    suggestion += "<p>📅 Improve attendance for better understanding.</p>";
  }

  if(weakStudent.assignments < 60){
    suggestion += "<p>📝 Complete assignments on time.</p>";
  }

} else {
  suggestion = "<h3>🎉 Both students are performing equally well!</h3>";
}

document.getElementById("suggestionBox").innerHTML = suggestion;

}
// 📊 SUBJECT WISE COMPARISON

let subjects = ["math", "physics","chemistry", "bio", "english"];

let subjectDataA = subjects.map(sub => a.subjects?.[sub] || 0);
let subjectDataB = subjects.map(sub => b.subjects?.[sub] || 0);

// GRAPH UPDATE (replace old chart data)
if(chart) chart.destroy();

chart = new Chart(document.getElementById("chart"), {
  type: "bar",
  data: {
    labels: ["Math", "Science", "English"],
    datasets: [
      {
        label: a.name,
        data: subjectDataA
      },
      {
        label: b.name,
        data: subjectDataB
      }
    ]
  }
});

// ⚠️ WEAK SUBJECT FIND

let weakSubjects = [];

subjects.forEach(sub => {
  if((a.subjects?.[sub] || 0) < 50){
    weakSubjects.push(`${a.name} is weak in ${sub}`);
  }
  if((b.subjects?.[sub] || 0) < 50){
    weakSubjects.push(`${b.name} is weak in ${sub}`);
  }
});

let weakHTML = "<h3>📉 Weak Subjects</h3>";

if(weakSubjects.length === 0){
  weakHTML += "<p>No weak subjects 🎉</p>";
} else {
  weakSubjects.forEach(w=>{
    weakHTML += `<p>⚠️ ${w}</p>`;
  });
}

document.getElementById("suggestionBox").innerHTML += weakHTML;

window.onload = loadStudents;