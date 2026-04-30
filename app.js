function login(){
  let e = document.getElementById('email').value;
  let p = document.getElementById('pass').value;

  if(e === "admin@soe.com" && p === "Admin123!"){
    document.getElementById('login').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    localStorage.setItem("login", "true");
  } else {
    document.getElementById('msg').innerText = "بيانات غلط";
  }
}

function logout(){
  localStorage.removeItem("login");
  location.reload();
}

if(localStorage.getItem("login") === "true"){
  document.getElementById('login').classList.add('hidden');
  document.getElementById('dashboard').classList.remove('hidden');
}
