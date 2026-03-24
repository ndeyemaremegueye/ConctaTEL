document.addEventListener('deviceready', function () {
  console.log("Application prête");

  $(document).on('pageshow', '#homePage', function () {
    loadContacts();
  });
});

function showError(error) {
  console.log("Erreur :", error);
  alert("Une erreur est survenue");
}