const guestList = document.getElementById("guestList");
const form = document.getElementById("guestForm");
let dataGuest = [];

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  const newGuestData = {
    id: dataGuest.length + 1,
    name,
    message,
  };

  dataGuest.push(newGuestData);

  displayGuestList();

  form.reset();
});

function displayGuestList() {
  guestHtml = "";

  for (data of dataGuest) {
    guestHtml += `
    <li class="list-group-item border-0 mb-3">
  <div class="card shadow-sm">
    <div class="card-body">
      <div class="d-flex align-items-start">
        <i class="fa-solid fa-circle-user fs-2 text-primary me-3"></i>

        <div class="flex-grow-1">
          <h6 class="card-title mb-1 fw-bold">
            ${data.name}
          </h6>

          <p class="card-text text-muted mb-3">
            ${data.message}
          </p>
        </div>
      </div>
    </div>
  </div>
</li>
        `;
  }

  guestList.innerHTML = guestHtml;
}
