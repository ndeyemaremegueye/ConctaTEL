function showContact(contacts) {
  if (contacts.length === 0) return;

  let contact = contacts[0];
  window.currentContact = contact;

  let html = `
    <li>
      <img src="img/contact.jpg" />
      <h2>${contact.displayName}</h2>
      <p>${contact.phoneNumbers[0].value}</p>
    </li>
    <li>
      <h2>Téléphone</h2>
      <p>${contact.phoneNumbers[0].value}</p>
    </li>
  `;

  let section = document.querySelector('#profilPage ul');
  section.innerHTML = html;
  $(section).listview('refresh');
}