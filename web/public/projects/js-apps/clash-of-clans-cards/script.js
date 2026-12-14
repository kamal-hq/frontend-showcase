const listItem = [
    {
        title: "Electro Dragon",
        describe: "When vanquished, the Electro Dragon even pummels the ground with lightning strikes!",
        image: "assets/electro-dragon-info.png",
        bgColor: "#6ce3f2",
        target: "Any",
        housing: 30,
        movement: 13,
        attack: "3.5s",
        training: "6m",
    },
    {
        title: "Lava Hound",
        describe: "These fiery beasts can't resist chasing after Air Defenses, providing excellent protection for other troops.",
        image: "assets/lava-hound-info.png", // Add image path here
        bgColor: "#7b5e4d",
        target: "Air",
        housing: 30,
        movement: 20,
        attack: "2s",
        training: "5m",
    },
    {
        title: "Baby Dragon",
        describe: "When not around other air units, Baby Dragons become enraged and gain bonus damage and attack speed.",
        image: "assets/baby-dragon.jpeg", // Add image path here
        bgColor: "#87c35d",
        target: "None",
        housing: 10,
        movement: 20,
        attack: "1s",
        training: "1m30s",
    },
    {
        title: "Yeti",
        describe: "The heavy-hitting fury fellow digs cold weather and his Yetimite buddies, Hurt him, and you'll make the Yetimites real angry.",
        image: "assets/yeti.jpeg", // Add image path here
        bgColor: "#303c64",
        target: "Any",
        housing: 18,
        movement: 12,
        attack: "1s",
        training: "3m",
    },
    {
        title: "Head Hunter",
        describe: "She's lightweight enough to jump over walls and her poisoned weapons make her target move and attack slower.",
        image: "assets/head-hunter.jpeg", // Add image path here
        bgColor: "#796aa5",
        target: "Heroes",
        housing: 6,
        movement: 32,
        attack: "0.6s",
        training: "1m",
    }
];

const backgroundWrapper = document.querySelector(".carousel-bg-wrapper");
listItem.forEach(item => {
    backgroundWrapper.innerHTML += `<img src="${item.image}" alt="${item.title}" class="carousel-bg" />`;
});

const contentWrapper = document.querySelector(".content-wrapper");
listItem.forEach(item => {
    contentWrapper.innerHTML += `
        <div class="content">
            <h1 class="name">${item.title}</h1>
            <div class="describe">
                <p>${item.describe}</p>
            </div>
            <ul class="properties">
                <li><span class="icon"><img src="./icon/target.svg" alt="Target Icon" /></span><span>Preferred Target</span><span>${item.target}</span></li>
                <li><span class="icon"><img src="./icon/housing.svg" alt="Housing Icon" /></span><span>Housing Space</span><span>${item.housing}</span></li>
                <li><span class="icon"><img src="./icon/movement.svg" alt="Movement Icon" /></span><span>Movement Speed</span><span>${item.movement}</span></li>
                <li><span class="icon"><img src="./icon/attack.svg" alt="Attack Icon" /></span><span>Attack Speed</span><span>${item.attack}</span></li>
                <li><span class="icon"><img src="./icon/time.svg" alt="Time Icon" /></span><span>Training Time</span><span>${item.training}</span></li>
            </ul>
            <button>More Details</button>
        </div>
    `;
});

const slide = document.querySelector(".slide-wrapper .slide");
listItem.forEach(item => {
    slide.innerHTML += `
        <div class="item-wrapper">
            <div class="item" style="background-color: ${item.bgColor}">
                <img src="${item.image}" alt="${item.title}" />
            </div>
        </div>
    `;
});

const backgrounds = document.querySelectorAll(".carousel-bg");
const indicatorNumbers = document.querySelectorAll(".carousel-indicators .number");
const contents = document.querySelectorAll(".content");
const items = document.querySelectorAll(".slide .item-wrapper");
const prev = document.querySelector(".carousel-control .prev");
const next = document.querySelector(".carousel-control .next");

let currentIndex = 0;
const setActive = (index) => {
    currentIndex = index;

    if (currentIndex === 0) {
        prev.disabled = true;
    } else prev.disabled = false;

    if (currentIndex === listItem.length - 1) {
        next.disabled = true;
    } else next.disabled = false;

    backgrounds.forEach(background => background.classList.remove("active"));
    backgrounds[currentIndex].classList.add("active");

    indicatorNumbers.forEach(number => number.classList.remove("active"));
    indicatorNumbers[currentIndex].classList.add("active");

    contents.forEach(content => content.classList.remove("active"));
    contents[currentIndex].classList.add("active");

    items.forEach(item => item.classList.remove("active"));
    items[currentIndex].classList.add("active");
};

setActive(currentIndex);

prev.addEventListener("click", () => {
    currentIndex--;
    slide.style = `--i: ${currentIndex}`;
    setActive(currentIndex);
});

next.addEventListener("click", () => {
    currentIndex++;
    slide.style = `--i: ${currentIndex}`;
    setActive(currentIndex);
});
