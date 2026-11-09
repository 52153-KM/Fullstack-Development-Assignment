const getResponse = await fetch("https://localhost:7273/accounts");
const accountsJson = await getResponse.json();

const form = document.querySelector("form");
form.addEventListener("submit", async (event) => {
    e.preventDefault();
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