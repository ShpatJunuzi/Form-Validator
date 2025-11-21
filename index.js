const email = document.getElementById('email');
const password = document.getElementById('password');
const form = document.getElementById('form');
const errorElement = document.getElementById('error');

form.addEventListener('submit', (e) => {
  let messages = [];

  if (!email.value) {
    messages.push('Email is required');
  }

  const pass = password.value;


  if (pass.length < 8) {
    messages.push('Password must be at least 8 characters long,');
  }

  const symbolRegex = /[^A-Za-z0-9]/;
  if (!symbolRegex.test(pass)) {
    messages.push('1 symbol is required');
  }

  const numbers = pass.replace(/[^0-9]/g, '');
  if (numbers.length < 2) {
    messages.push('please write 2 numbers');
  }


  if (messages.length > 0) {
    e.preventDefault();
    errorElement.innerText = messages.join(', ');
  }
});

localStorage.setItem("email, emailInput.value")

const savedEmail = localStorage.getItem("email");
if(savedEmail) {
  console.log("Welcome back: ", savedEmail);
}