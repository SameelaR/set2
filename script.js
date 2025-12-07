function submitFeedback() {
  var n = document.getElementById("name").value;
  var e = document.getElementById("email").value;
  var m = document.getElementById("message").value;

  if (n == "" || e == "" || m == "") {
    alert("Please fill all fields");
  } else {
    alert("Thank you " + n + "! Your feedback has been submitted.");
  }
}
