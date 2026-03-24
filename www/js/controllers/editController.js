function updateContact() {
  if (!window.currentContact) return;

  let name = document.getElementById('editName').value;
  let phone = document.getElementById('editPhone').value;
  let email = document.getElementById('editEmail').value;
  let org = document.getElementById('editOrg').value;

  if (!name || !phone) {
    alert("Nom et téléphone obligatoires");
    return;
  }

  let contact = window.currentContact;

  contact.displayName = name;
  contact.name.formatted = name;

  contact.phoneNumbers = [
    new ContactField('mobile', phone, true)
  ];

  if (email) {
    contact.emails = [
      new ContactField('home', email, true)
    ];
  }

  if (org) {
    let organization = new ContactOrganization();
    organization.name = org;
    contact.organizations = [organization];
  }

  contact.save(
    function () {
      alert("Contact modifié avec succès");
      $.mobile.navigate('#homePage');
    },
    function (error) {
      alert("Erreur : " + error);
    }
  );
}