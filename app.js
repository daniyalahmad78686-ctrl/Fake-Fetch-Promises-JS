const input = document.querySelector("input");
const button = document.querySelector("button");
const output = document.getElementById("output");

function fakeFetchUser (id) {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            const numericId = Number(id);
            if (id.trim() !== "" && Number.isInteger(numericId) && numericId >=1 && numericId <= 10) {
                resolve({
                    id: numericId,
                    name: `User${numericId}`,
                    email: `User${numericId}@example.com`,
                });
            } else {
                reject(new Error("Invalid Id: Please enter a number between 1 and 10."));
            }
        },1000);
    });
}

async function handleLoadUser() {
    const userId = input.value;
    output.classList.remove("hidden");
    output.className = "mt-4 text-[14px] text-gray-600 font-medium"
    output.textContent = "Loading...."
    button.disabled = true;
    button.classList.add("opacity-50",);
    try {
        const user = await fakeFetchUser(userId);
        output.className = "mt-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-[14px]";
        output.innerHTML = `<strong>User Found:</strong> ${user.name} (${user.email})`;
    } catch (error) {
        output.className = "mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-[14px]";
        output.textContent = `Error: ${error.message}`;
    } finally {
        button.disabled = false;
        button.classList.remove("opacity-50");
    }
}


button.addEventListener("click", handleLoadUser);
input.addEventListener("keypress", (event) =>{
    if (event.key === "Enter") {
        handleLoadUser();
    }
});