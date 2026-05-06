// script.js

// CONTACT FORM

const contactForm =
document.getElementById("contactForm");

const emailError =
document.getElementById("emailError");

contactForm.addEventListener("submit", function(e){

  e.preventDefault();

  const name =
  document.getElementById("name").value;

  const email =
  document.getElementById("email").value;

  const message =
  document.getElementById("message").value;

  // EMAIL VALIDATION

  const emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!emailPattern.test(email)){

    emailError.textContent =
    "Please enter a valid email";

    return;

  }

  emailError.textContent = "";

  // CREATE OBJECT

  const responseData = {

    name:name,
    email:email,
    message:message,
    time:new Date().toLocaleString()

  };

  // GET EXISTING DATA

  let responses =
  JSON.parse(localStorage.getItem("responses"))
  || [];

  // PUSH NEW DATA

  responses.push(responseData);

  // SAVE

  localStorage.setItem(
    "responses",
    JSON.stringify(responses)
  );

  alert("Message Submitted Successfully");

  contactForm.reset();

});

// ADMIN LOGIN

const loginBtn =
document.getElementById("loginBtn");

loginBtn.addEventListener("click", function(){

  const username =
  document.getElementById("adminUsername").value;

  const password =
  document.getElementById("adminPassword").value;

  const loginError =
  document.getElementById("loginError");

  if(username === "admin" &&
     password === "1234"){

      document
      .getElementById("loginContainer")
      .classList.add("hidden");

      document
      .getElementById("responsesContainer")
      .classList.remove("hidden");

      showResponses();

  }else{

      loginError.textContent =
      "Invalid Username or Password";

  }

});

// SHOW RESPONSES

function showResponses(){

  const responsesList =
  document.getElementById("responsesList");

  responsesList.innerHTML = "";

  const responses =
  JSON.parse(localStorage.getItem("responses"))
  || [];

  responses.forEach(function(item){

    const card =
    document.createElement("div");

    card.classList.add("response-card");

    card.innerHTML = `

      <h3>${item.name}</h3>

      <p><strong>Email:</strong> ${item.email}</p>

      <p><strong>Message:</strong> ${item.message}</p>

      <small>${item.time}</small>

    `;

    responsesList.appendChild(card);

  });

}

// DARK MODE

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener("click", function(){

  document.body.classList.toggle("light");

  // SAVE THEME

  if(document.body.classList.contains("light")){

    localStorage.setItem("theme","light");

  }else{

    localStorage.setItem("theme","dark");

  }

});

// LOAD SAVED THEME

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "light"){

  document.body.classList.add("light");

}