let table; //initialises the selection variables
let busselector;
let schoolselector;

function preload() {
  table = loadTable('Bus Delays.csv', 'csv', 'header'); // I do not know why the compressed version of the Bus Delay.csv file could not be acessed properlly, there may be issues with importing the file as the web only accept anything under 5Mib
}

function setup() {
  createCanvas(450, 400);
  userSelect = createSelect(); // creates a selection bar where user can select if they are a school, bus company, or a student/parent
  userSelect.position(10, 50);
  userSelect.option('Select User');
  userSelect.option('Student');
  userSelect.option('School');
  userSelect.option('Bus Company');
  userSelect.changed(mySelectEvent);
  let button = createButton('Next');
}

function busCompany(){ 
  busselector = createSelect();
  busselector.position(10, 120);
  // due to the compressed csv file not workingas expected
  for (let i = 0; i < table.getRowCount(); i++) {
    let row = table.getRow(i);
    let name = row.getString('Bus_Company_Name'); // gets all the values from the 'Bus_Company_Name' column (supposed to work but does not work due to issues with the csv file loading correctly.
    busselector.option(name);
  }
  busselector.changed(mySelectEvent);
}

function school(){ // fnction for selecting which school code matches yopur school.
  schoolselector = createSelect();
  schoolselector.position(10, 120); 
  // due to the compressed csv file not workingas expected
  for (let i = 0; i < table.getRowCount(); i++) {
    let row = table.getRow(i);
    let code = row.getString('Schools_Serviced'); // gets all the values from the 'Bus_Company_Name' column (supposed to work but does not work due to issues with the csv file loading correctly.
    schoolselector.option(code);
  }
  schoolselector.changed(mySelectEvent);
}

function draw() {
  background('#9E8027');
  textFont('Arial Black')
  fill('rgb(7,4,119)');
  textSize(20);
  text('Welcome to the School bus Status App!', 10, 20); 
  textFont('Arial')
  fill('rgb(0,0,0)');
  textSize(16);
  text('Please enter User type:', 10, 45); 
  textFont('Arial Black')
  if(userSelect.value() != 'Select User' ) { 
    text('User Selected: ' + userSelect.value(), 10,90);
  }
  if (userSelect.value() == 'Bus Company'){ //calls the bus company function once user selects their input as a bus company.
    text('Please select bus company:', 10, 110);
    busCompany();
  }
  if (userSelect.value() == 'School'){ //calls the school function once user selects their input as a school.
    text('Please Select your school code:', 10, 110);
    school();
  }
  if (userSelect.value() == 'Student'){ //calls the school function once user selects their input as a student, they aso later enter their full name using a created user input from a studetName variable.
    text('Please Select your school code:', 10, 110);
    school();
    
    let studentName = createElement('h2', 'Please enter full name: ');
    studentName.position(10, 150);
    let input = createInput();
    input.position(10, 210);
    
  }
}

function mySelectEvent() { // keeps track of all the recent inputs.
  console.log('User selected: ' + userSelect.value());
  console.log('Bus Company: ' + busselector.value()); // will not work properly
  console.log('School Code' + schoolselector.value()); // will not work properly-
  
}