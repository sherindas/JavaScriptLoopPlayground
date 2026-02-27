function runForLoop() {
  const output = document.getElementById('forOutput');
  output.innerHTML = '';
  
  for(let i = 1; i <= 5; i++) {
    const item = document.createElement('span');
    item.className = 'output-item';
    item.textContent = `i = ${i}`;
    output.appendChild(item);
  }
}

function runWhileLoop() {
  const output = document.getElementById('whileOutput');
  output.innerHTML = '';
  
  let i = 1;
  while(i <= 5) {
    const item = document.createElement('span');
    item.className = 'output-item';
    item.textContent = `i = ${i}`;
    output.appendChild(item);
    i++;
  }
}

function runDoWhileLoop() {
  const output = document.getElementById('doWhileOutput');
  output.innerHTML = '';
  
  let i = 1;
  do {
    const item = document.createElement('span');
    item.className = 'output-item';
    item.textContent = `i = ${i}`;
    output.appendChild(item);
    i++;
  } while(i <= 5);
}

function runForInLoop() {
  const output = document.getElementById('forInOutput');
  output.innerHTML = '';
  
  const person = {
    name: "John",
    age: 30,
    city: "New York",
    job: "Developer",
    hobby: "Reading"
  };
  
  for(let key in person) {
    const item = document.createElement('span');
    item.className = 'output-item';
    item.textContent = `${key}: ${person[key]}`;
    output.appendChild(item);
  }
}

function runForOfLoop() {
  const output = document.getElementById('forOfOutput');
  output.innerHTML = '';
  
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
  
  for(let fruit of fruits) {
    const item = document.createElement('span');
    item.className = 'output-item';
    item.textContent = fruit;
    output.appendChild(item);
  }
}

function runForEachLoop() {
  const output = document.getElementById('forEachOutput');
  output.innerHTML = '';
  
  const numbers = [10, 25, 30, 45, 50];
  
  numbers.forEach((num, index) => {
    const item = document.createElement('span');
    item.className = 'output-item';
    item.textContent = `[${index}]: ${num}`;
    output.appendChild(item);
  });
}