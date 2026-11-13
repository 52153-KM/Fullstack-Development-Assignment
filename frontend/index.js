const getResponse = await fetch("https://localhost:7273/accounts");
const accountsJson = await getResponse.json();
for(let i = 0; i < accountsJson.length; i++) {
    const account = accountsJson[i];
    const { email, password } = account;
}

const form = document.querySelector("form");
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const body = {
        email: formData.get("Email"),
        password: formData.get("Password")
    }
    await fetch("https://localhost:7273/accounts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });

    location.reload();
}); 