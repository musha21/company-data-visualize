const baseUrl = "https://student-api.acpt.lk/api/companies";
jsonData = [];

var display = "";
function showData() {
  fetch(baseUrl)
    .then((responce) => responce.json())
    .then((json) => {
      jsonData = json;
      console.log(json);
      for (var i = 0; i < jsonData.length; i++) {
        display += `<div class="box02">
                <h1>${jsonData[i].company}</h1>
               
 <i class="fa-solid fa-caret-down fa-beat" onclick="showDepartmentData(${i})"></i>
                </div>
                 <div class="box03" id="dept-${i}"></div>
                 
                  
                `;
      }
      document.getElementById("box01").innerHTML = display;
    })

    .catch((err) => {
      console.log("error");
    })

    .finally(() => {});
}

function showDepartmentData(companyIndex) {
  const departments = jsonData[companyIndex].departments;
  let display2 = "";
  for (var j = 0; j < departments.length; j++) {
    display2 += `
                     <h2>${departments[j].name}</h2>
                      <i class="fa-solid fa-caret-down fa-beat" onclick="showEmployeetData(${companyIndex}, ${j})"></i>
                      
                   
                    <div class="box05" id="emp-${companyIndex}-${j}"></div>`;
  }
  document.getElementById(`dept-${companyIndex}`).innerHTML = display2;
}

function showEmployeetData(companyIndex, deptIndex) {
  const employees = jsonData[companyIndex].departments[deptIndex].employees;
  let display3 = "";
  for (var z = 0; z < employees.length; z++) {
    display3 += `
                     <h2>${employees[z].name}</h2>
                   `;
  }
  document.getElementById(`emp-${companyIndex}-${deptIndex}`).innerHTML =display3;
}
