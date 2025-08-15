const userContainer = document.getElementById("user-container");
const search = document.getElementById("search");
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
let allUsers = [];

// Theme Configuration

const themes = {
    light: {
        body: 'bg-blue-100',
        card: 'bg-white',
        text: 'text-gray-800',
        buttonText: 'Dark Mode'
    },
    dark: {
        body: 'bg-gray-900',
        card: 'bg-gray-800',
        text: 'text-white',
        buttonText: 'Light Mode',
        extraInfo: 'bg-purple-400' 
    }
};

// initialize theme
const savedTheme = localStorage.getItem('theme') || 
                  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

// Fetch user

userContainer.innerHTML = `<p class="text-center py-4">Loading users...</p>`;

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
        allUsers = users;
        displayUsers(users);
    })

    .catch(error => {
        userContainer.innerHTML = `<p class="text-red-500 text-center py-4">Failed to load users. Please try again later.</p>`;
        console.error("Error fetching users:", error);
    });

// Display user with current theme

function displayUsers(users) {

    if (users.length === 0) {
        userContainer.innerHTML = `<p class="text-center ">No users found</p>`;
        return;
    }

    userContainer.innerHTML = "";
    const currentTheme = body.getAttribute( 'data-theme' ) || 'light';
    const themeClasses = themes[currentTheme];

    users.forEach(user => {
        const card = document.createElement("div");
        card.className = `${themeClasses.class} ${themeClasses.text} bg-white p-4 rounded-lg shadow mb-4`;
        // const initials = user.name
        //     .split(" ")
        //     .map(word => word[0])
        //     .join("")
        //     .substring(0, 2)
        //     .toUpperCase();

        const nameParts = user.name.split(" ").filter(word => word.length > 0);
        const initials = nameParts.length >= 2 
        ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
         : nameParts[0].substring(0, 2).toUpperCase();

        card.innerHTML = `
            <div class="w-20 h-20 flex items-center justify-center bg-gradient-to-r from-pink-500 to-orange-400 text-white text-2xl font-bold rounded-full mx-auto mb-3">${initials}
            </div>
            <h2 class="text-xl font-bold">${user.name}</h2>
            <p><strong>Email: </strong>${user.email}</p>
            <p><strong>Company: </strong>${user.company.name}</p>
            <p><strong>City: </strong>${user.address.city}</p>
   
            <div class="extra-info hidden mt-2">
                <p><strong>Phone: </strong>${user.phone}</p>
                <p><strong>Website: </strong>${user.website}</p>
            </div>
   
            <button class="view-btn mt-2 px-3 bg-blue-500 hover:bg-blue-600 text-white rounded">
               View More
            </button>
        `;

        const btn = card.querySelector(".view-btn");
        const extraInfo = card.querySelector(".extra-info");

        btn.addEventListener("click", () => {
            extraInfo.classList.toggle("hidden");
            btn.textContent = extraInfo.classList.contains("hidden") ? "View More" : "View Less";

            btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        userContainer.appendChild(card);
        
    });


}
// Search functionality

search.addEventListener("input", () => {
    const term = search.value.toLowerCase();
    const filtered = allUsers.filter(user =>
        user.name.toLowerCase().includes(term)
    );
    displayUsers(filtered);
});

// Theme toggle fuctionality

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
});

function applyTheme(theme) {
    // Remove all theme classes first
    Object.values(themes).forEach(themeClasses => {
        body.classList.remove(themeClasses.body);
    });
    
    // Add new theme classes
    const selectedTheme = themes[theme];
    body.classList.add(selectedTheme.body);
    body.setAttribute('data-theme', theme);
    themeToggle.textContent = selectedTheme.buttonText;
    updateCardThemes(theme);
}

function updateCardThemes(theme) {
    const cards = document.querySelectorAll('#user-container > div');
    const themeClasses = themes[theme];
    
    cards.forEach(card => {
        // Remove all possible theme classes
        card.classList.remove('bg-white', 'bg-gray-800', 'text-white', 'text-gray-800');
        
        // Add current theme classes
        card.classList.add(themeClasses.card, themeClasses.text);
    });
}

// // Modify your displayUsers function to respect the current theme
// // function displayUsers(users) {
// //     if (users.length === 0) {
// //         userContainer.innerHTML = `<p class="text-center">No users found</p>`;
// //         return;
// //     }

// //     userContainer.innerHTML = "";
// //     const currentTheme = body.getAttribute('data-theme') || 'light';
// //     const themeClasses = themes[currentTheme];
    
// //     users.forEach(user => {
// //         const card = document.createElement("div");
// //         card.className = `${themeClasses.card} ${themeClasses.text} p-4 rounded-lg shadow mb-4`;

// //         // ... rest of your card creation code remains the same ...
// //     });
// }