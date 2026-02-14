document.getElementById("festForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("msg").innerText =
    "🎉 Registration Successful! Welcome to ENTHUSIA 0.2";
  this.reset();
});
