function addContact() {
  let data = {
    name: document.getElementById('addName').value,
    phone: document.getElementById('addPhone').value,
    email: document.getElementById('addEmail').value,
    org: document.getElementById('addOrg').value
  };

  if (!data.name || !data.phone) {
    alert("Nom et téléphone obligatoires");
    return;
  }

  ContactService.addContact(
    data,
    function() {
      alert("Ajout réussi");
      $.mobile.navigate('#homePage');
    },
    function(err) {
      alert("Erreur: " + err);
    }
  );
}