document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const mobile = password;
    localStorage.setItem('email', email);
    localStorage.setItem('mobile', mobile);
    localStorage.setItem('password', password);
    if (mobile === password) {
        window.location.href = 'main.html';
    } else {
        document.getElementById('error-message').style.display = 'block'; 
    }
});
