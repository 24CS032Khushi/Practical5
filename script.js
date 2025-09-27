const stuJSON = `[
{"name" : "Khushi"   ,"dept":"CSE" , "id":"24CS032"},
{"name" : "Palak"    ,"dept":"IT" , "id":"24IT020"},
{"name" : "Yashvi T" ,"dept":"AIML" , "id":"24AIML100"},
{"name" : "Ayushi"   ,"dept":"CSE" , "id":"24CS120"},
{"name" : "Mahek"    ,"dept":"IT" , "id":"24IT018"},
{"name" : "Yashvi A" ,"dept":"CE" , "id":"24CE006"},
{"name" : "Hetvi"    ,"dept":"CSE" , "id":"24CS121"}
]`

const students = JSON.parse(stuJSON);

const container = document.getElementById('stuContainer');
const next = document.getElementById('next');
const prev = document.getElementById('prev');

let current = 1 ;
const infoPerPage = 2 ;

next.addEventListener('click' , ()=>{
    if (current * infoPerPage < students.length) {
        current++;
    }
    else{
        current = 1 ;
    }
    renderPage();
})

prev.addEventListener('click' , ()=>{
    if (current>1) {
        current--; 
    }
    else {
        current = Math.ceil(students.length / infoPerPage);
    }
    renderPage();
})

function renderPage(){
    let start = (current - 1 )* infoPerPage;
    const dataOfPage = students.slice(start,start+infoPerPage);
    container.innerHTML='';
    dataOfPage.forEach(student => {
        const card = document.createElement('div');
        card.className = 'stu_card' ;
        card.innerHTML = `
        <h1> ${student.name} </h1>
        <h3> Department : ${student.dept} </h3>
        <h3> Enrollment ID : ${student.id} </h3>
        `
        container.appendChild(card);
    });
}

renderPage();