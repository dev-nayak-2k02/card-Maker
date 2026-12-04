let form = document.querySelector("form");
let name = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");

const userManager = {
  users: [],
  init: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },
  submitForm: function (e) {
    e.preventDefault();
    this.addUsers();
  },
  addUsers: function () {
    this.users.push({
      name: name.value,
      role: role.value,
      bio: bio.value,
      photo: photo.value,
    });

    form.reset();
    this.renderUI();
  },
  renderUI: function () {
    document.querySelector(".users-container").innerHTML = "";
    this.users.forEach(function (user) {
      let userCard = document.createElement("div");
      userCard.classList.add("user-card");

      let img = document.createElement("img");
      img.src = user.photo;
      img.alt = "John Doe";

      let name = document.createElement("h3");
      name.textContent = user.name;

      let designation = document.createElement("h4");
      designation.textContent = user.role;

      let description = document.createElement("p");
      description.textContent = user.bio;

      userCard.append(img, name, designation, description);
      document.querySelector(".users-container").append(userCard);
    });
  },
  removeUsers: function () {},
};

userManager.init();
