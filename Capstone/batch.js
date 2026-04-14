// LOAD DATA
window.onload = function () {
  loadBatchData();
};

async function loadBatchData() {

  try {

    let res = await fetch("http://localhost:5000/students");
    let students = await res.json();

    let table = document.getElementById("batchTable");

    // SORT by predicted result
    students.sort((a, b) => b.result - a.result);

    table.innerHTML = "";

    students.forEach((s, index) => {

      let actualResult = getActualResult(s);

      let rankClass = "";
      let medal = "";

      if (index === 0) {
        rankClass = "rank1";
        medal = "🥇";
      } else if (index === 1) {
        rankClass = "rank2";
        medal = "🥈";
      } else if (index === 2) {
        rankClass = "rank3";
        medal = "🥉";
      }

      table.innerHTML += `
        <tr class="${rankClass}">
          <td>${medal} ${index + 1}</td>
          <td>${s.name}</td>
          <td>${s.marks}%</td>
          <td>${s.attendance}%</td>
          <td>${s.assignments}%</td>
          <td>${s.result}%</td>
          <td class="${actualResult.class}">${actualResult.text}</td>
        </tr>
      `;
    });

  } catch(err){
    console.log(err);
    alert("Failed to load batch data");
  }
}


// ACTUAL RESULT LOGIC (same as tera)
function getActualResult(s) {

  if (s.marks < 35) {
    return { text: "Fail", class: "fail" };
  }

  let status = [];

  if (s.attendance < 40) {
    status.push("Attendance Pending");
  }

  if (s.assignments < 50) {
    status.push("Assignment Pending");
  }

  if (status.length === 0) {
    return { text: "Pass", class: "pass" };
  } else {
    return { text: status.join(", "), class: "pending" };
  }
}


// BACK BUTTON (same)
function goBack() {
  window.location.href = "index.html";
}