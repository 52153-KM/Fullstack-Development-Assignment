const getResponse = await fetch("https://localhost:7273/accounts");
const accountsJson = await getResponse.json();
for (let i = 0; i < accountsJson.length; i++) {
	const account = accountsJson[i];
	const { email, password } = account;
}

async function checkAccountResult() {
	try {
		const response = await fetch("https://localhost:7273/accounts/compare-email");

		if (!response.ok) {
			throw new Error(`HTTP error! Status: ${response.status}`);
		}

		const data = await response.json();
		const isValid = Boolean(data.isValid);

		return isValid;
	} catch (error) {
		console.error("Error fetching boolean:", error);
		return false;
	}
}

const form = document.querySelector("form");
form.addEventListener("submit", async (event) => {
	event.preventDefault();
	const formData = new FormData(form);
	const body = {
		email: formData.get("Email"),
		password: formData.get("Password"),
	};
	await fetch("https://localhost:7273/accounts", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(body),
	});

	async function run() {
		const result = await checkAccountResult();
		if (result) {
			alert("This email matches a stored one");
		}
	}

	location.reload();
});
