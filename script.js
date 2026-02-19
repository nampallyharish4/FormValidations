function reg(e) {
  e.preventDefault();
  var name = document.getElementById('name').value.trim();
  var number = document.getElementById('number').value.trim();
  var email = document.getElementById('email').value.trim();
  var password = document.getElementById('password').value.trim();
  var confirmPassword = document.getElementById('confirmPassword').value.trim();
  var namePattern = /^[a-zA-Z\s]{2,50}$/;
  var emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  var numberPattern = /^[6-9]\d{9}$/;
  var passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  var isValid = true;
  var groups = document.getElementsByClassName('form-group');
  for (var i = 0; i < groups.length; i++) {
    groups[i].classList.remove('error');
  }
  if (name === '' || !namePattern.test(name)) {
    showError('nameGroup', 'Enter valid name');
    isValid = false;
  }
  if (number === '' || !numberPattern.test(number)) {
    showError('numberGroup', 'Enter valid 10-digit number');
    isValid = false;
  }
  if (email === '' || !emailPattern.test(email)) {
    showError('emailGroup', 'Only @gmail.com addresses allowed');
    isValid = false;
  }
  if (password === '' || !passwordPattern.test(password)) {
    showError('passwordGroup', '8+ chars with Upper, Lower, Digit & Special');
    isValid = false;
  }
  if (confirmPassword === '' || password !== confirmPassword) {
    showError('confirmPasswordGroup', 'Passwords do not match');
    isValid = false;
  }
  if (isValid) {
    var btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.innerHTML = 'Processing...';
    setTimeout(function () {
      document.getElementById('formContainer').style.display = 'none';
      document.getElementById('successCard').style.display = 'block';
    }, 1500);
  }
}
function showError(groupId, message) {
  var group = document.getElementById(groupId);
  if (group) {
    group.classList.add('error');
    var errorMsg = group.querySelector('.error-msg');
    if (errorMsg) {
      errorMsg.innerText = message;
    }
  }
}
function togglePass(id) {
  var input = document.getElementById(id);
  if (input) {
    if (input.type === 'password') {
      input.type = 'text';
    } else {
      input.type = 'password';
    }
  }
}
var inputs = document.getElementsByTagName('input');
for (var i = 0; i < inputs.length; i++) {
  inputs[i].addEventListener('input', function () {
    var parent = this.parentElement;
    while (parent && !parent.classList.contains('form-group')) {
      parent = parent.parentElement;
    }
    if (parent) {
      parent.classList.remove('error');
    }
  });
}
