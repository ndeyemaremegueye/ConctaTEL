document.addEventListener('deviceready', function() {
  $(document).on('pageshow', '#homePage', loadContacts);
});

function loadContacts() {
  ContactService.getContacts(showContacts, showError);
}

function goToProfile(id) {
  ContactService.getContact(id, showContact, showError);
}