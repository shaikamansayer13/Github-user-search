const input = document.getElementById("username");
const btn = document.getElementById("search");
const result = document.getElementById("result");

result.style.display = "none";
btn.addEventListener("click", callapi);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    callapi();
  }
});

async function callapi() {
  result.style.display = "block";
  const username = input.value.trim();

  if (username === "") {
    alert("Enter username");
    return;
  }

  result.innerHTML = "<p>Loading profile...</p>";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    const data = await response.json();

    if (!response.ok) {
      result.innerHTML = `<p style="color:red;">User not found</p>`;
      return;
    }

    result.innerHTML = `
      <img src="${data.avatar_url}" width="100" height="100">
      <h2>${data.name || data.login}</h2>
      <p>${data.bio || "No bio available"}</p>
      <p>👥 ${data.followers} followers • ${data.following} following</p>
      <p>📦 Repos: ${data.public_repos}</p>
      <a href="${data.html_url}" target="_blank" class="profile-link">View Profile</a>
    `;
  } catch (error) {
    result.innerHTML = "⚠️ Unable to fetch data. Try again.";
  }
}