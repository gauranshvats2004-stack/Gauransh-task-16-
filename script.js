const students=[
    {
        name: 'Rahul Sharma',
        marks: 88,
        class: '10th',
        address:'Delhi'
    }
    ,
    {
        name: 'Pratik Sharma',
        marks: 87,
        class: '10th',
        address:'Delhi'
    },
    {
        name: 'Harsh',
        marks: 85,
        class: '10th',
        address:'Delhi'
    },
    {
        name: 'Pradeep',
        marks: 78,
        class: '10th',
        address:'Gujarat'
    },
    {
        name: 'Ramesh Sharma',
        marks: 90,
        class: '10th',
        address:'Gujarat'
    },
    {
        name: 'Rahul kush',
        marks: 80,
        class: '10th',
        address:'UK'
    },
    {
        name: 'Mukesh',
        marks: 88,
        class: '10th',
        address:'Tripura'
    },
    {
        name: 'Shorya',
        marks: 88,
        class: '12',
        address:'Rajesthan'
    },
    {
        name: 'hrishav',
        marks: 89,
        class: '12th',
        address:'Bihar'
    },
    {
        name:'Rahul ',
        marks: 90,
        class: '12th',
        address:'banaras'
    },
    {
        name: 'Kshitiz',
        marks: 88,
        class: '12th',
        address:'Bangal'
    },
    {
        name: 'harsh',
        marks: 88,
        class: '12th',
        address:'Bihar'
    }
]


const names = students.map((data)=>{
    return `<div><h3>Name: ${data.name}</h3>    
    <p>Marks: ${data.marks} </p>
    <p>class: ${data.class} </p>
    <p>Address: ${data.address} </p>
    </div>`
    ;
})
const div=document.getElementById(`container`)
div.innerHTML=`${names.join('')} `

 

const searching=document.getElementById(`search`)
searching.addEventListener('input',function(){
    const text =searching.value.toLowerCase();
     const filterstudents = students.filter(
        student => student.name.toLowerCase().includes(text)
    );
    const html = filterstudents.map(student => `<div>
        <h3>Name: ${student.name}</h3>
        <p>Marks: ${student.marks}</p>
        <p>Class: ${student.class}</p>
        <p>Address: ${student.address}</p>
        </div>
    `);

    div.innerHTML = html.join('');
    

})