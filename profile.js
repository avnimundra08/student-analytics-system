async function loadProfiles(){

  try {

    let res = await fetch("http://localhost:5000/students");
    let students = await res.json();

    let box = document.getElementById("profileList");
    box.innerHTML = "";

    students.forEach((s, i)=>{
      box.innerHTML += `
        <div style="
          padding:10px;
          margin:5px 0;
          background:#fff;
          border-radius:8px;
        ">
          ${i+1}. ${s.name} - ${s.phone}
        </div>
      `;
    });

  } catch(err){
    console.log(err);
  }
}

window.onload = loadProfiles;