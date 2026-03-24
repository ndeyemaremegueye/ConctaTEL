function showContacts(contacts) {
  let html = "";

  for (const contact of contacts) {
    html += `
      <li>
        <a href="#profilPage" onclick='goToProfile("${contact.id}")'>
          <img src="img/contact.jpg" />
          <h2>${contact.displayName}</h2>
          <p>${contact.phoneNumbers[0].value}</p>
        </a>
      </li>
    `;
  }

  let list = document.getElementById('contactList');
  list.innerHTML = html;
  $(list).listview('refresh');
}