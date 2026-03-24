const ContactService = {

  getContacts: function(success, error) {
    let options = new ContactFindOptions();
    options.multiple = true;
    options.hasPhoneNumber = true;

    navigator.contacts.find(["*"], success, error, options);
  },

  getContact: function(id, success, error) {
    let options = new ContactFindOptions();
    options.filter = id;
    options.multiple = false;

    navigator.contacts.find(["id"], success, error, options);
  },

  deleteContact: function(contact, success, error) {
    contact.remove(success, error);
  },

  addContact: function(data, success, error) {
    let contact = navigator.contacts.create();

    contact.displayName = data.name;
    contact.name = new ContactName();
    contact.name.formatted = data.name;

    contact.phoneNumbers = [
      new ContactField('mobile', data.phone, true)
    ];

    if (data.email) {
      contact.emails = [
        new ContactField('home', data.email, true)
      ];
    }

    if (data.org) {
      let org = new ContactOrganization();
      org.name = data.org;
      contact.organizations = [org];
    }

    contact.save(success, error);
  }
};