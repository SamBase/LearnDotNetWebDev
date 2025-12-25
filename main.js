function validateEmail() {
  // get the text in username
  let userName = document.getElementById("userName").value;
  console.log("userName:" + userName);

  // check if it contains @ and .
  const pattern = /[a-z]+[@][a-z]+\.[a-z]+/;
  let regext = new RegExp(pattern);

  var result = regext.test(userName);
  console.log("result:" + result);

  if (result == false) {
    window.alert("Please enter a valid email");
  } else {
    showUserName(userName);
  }
}

function showUserName(userName) {
  let showDiv = document.querySelector("#emailResult");
  showDiv.innerHTML = userName + ",just tried to log in";
}
