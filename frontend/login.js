const getResponse = await fetch("https://localhost:7273/accounts");
const accountsJson = await getResponse.json();
for (let i = 0; i < accountsJson.length; i++) {
	const account = accountsJson[i];
	const { email, password } = account;
}

const form = document.querySelector("form");
form.addEventListener("submit", async (event) => {
	event.preventDefault();
	const formData = new FormData(form);
	const body = {
		email: formData.get("Email"),
		password: formData.get("Password"),
	}

	const response = await fetch("https://localhost:7273/accounts/login", {
		method: "POST",
		headers: {
		"Content-Type": "application/json",
		},
		body: JSON.stringify(body),
	});
	
	window.location.href = "index.html";
	const logoutButton = document.getElementById("logOut");	

	const data = await response.json();

	if (data.accountExists) {
		alert("Login successful!");
		preventDefault();
		logoutButton.hidden = false;
	} else {
		alert("Invalid email or password.");
	}
});