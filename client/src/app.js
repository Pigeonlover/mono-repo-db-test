//

// TODO: collect users' data from the form and send it to the server

// 1) Select the form from the DOM
const pigeonForm = document.getElementById("pigeon-form");

// 2) Add a submit event to the form
pigeonForm.addEventListener("submit", handleSubmit);

// 3) Handle the submit event
function handleSubmit(e) {
  // Prevent the data from going to the URL
  e.preventDefault();

  // Create a new template object using form inputs
  const formData = new FormData(pigeonForm); // This is the 'box' to store the input data

  // Fill the input data into the template object
  const formValues = Object.fromEntries(formData.entries());
  console.log(formValues);

  // Send data to the server
  // There is a POST route in server ready to receive form values
  fetch("http://localhost:8080/add-pigeon", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ formValues }),
  });
}
