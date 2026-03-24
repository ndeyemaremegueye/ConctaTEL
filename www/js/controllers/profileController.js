window.currentContact = null;

function prepareEdit() {
  if (!window.currentContact) return;

  document.getElementById('editName').value = window.currentContact.displayName || '';
  document.getElementById('editPhone').value = window.currentContact.phoneNumbers ? window.currentContact.phoneNumbers[0].value : '';
  document.getElementById('editEmail').value = window.currentContact.emails ? window.currentContact.emails[0].value : '';
  document.getElementById('editOrg').value = window.currentContact.organizations ? window.currentContact.organizations[0].name : '';
}

function deleteContact() {
  if (!window.currentContact) return;

  if (confirm("Supprimer ce contact ?")) {
    ContactService.deleteContact(
      window.currentContact,
      function() {
        alert("Supprimé");
        $.mobile.navigate('#homePage');
      },
      function(err) {
        alert("Erreur: " + err);
      }
    );
  }
}