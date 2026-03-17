let animalCount = 0;

const catArea = document.getElementById("cat-area");
const dogArea = document.getElementById("dog-area");
const cowArea = document.getElementById("cow-area");

const catBtn = document.getElementById("cat-btn");
const dogBtn = document.getElementById("dog-btn");
const cowBtn = document.getElementById("cow-btn");
const resetBtn = document.getElementById("reset-btn");

const counter = document.getElementById("counter");

function updateCounter() {
    counter.textContent = "Animals on screen: " + animalCount;
}

function showCat() {
    if (catArea.innerHTML !== "") {
        return;
    }

    catArea.innerHTML =
        '<img src="cat.jpg" alt="Cat"><br><br><button id="hide-cat-btn">Hide Result</button>';

    document.getElementById("hide-cat-btn").addEventListener("click", hideCat);

    catBtn.classList.add("active");
    animalCount++;
    updateCounter();
}

function showDog() {
    if (dogArea.innerHTML !== "") {
        return;
    }

    dogArea.innerHTML =
        '<img src="dog.jpg" alt="Dog"><br><br><button id="hide-dog-btn">Hide Result</button>';

    document.getElementById("hide-dog-btn").addEventListener("click", hideDog);

    dogBtn.classList.add("active");
    animalCount++;
    updateCounter();
}

function showCow() {
    if (cowArea.innerHTML !== "") {
        return;
    }

    cowArea.innerHTML =
        '<img src="cow.jpg" alt="Cow"><br><br><button id="hide-cow-btn">Hide Result</button>';

    document.getElementById("hide-cow-btn").addEventListener("click", hideCow);

    cowBtn.classList.add("active");
    animalCount++;
    updateCounter();
}

function hideCat() {
    if (catArea.innerHTML === "") {
        return;
    }

    catArea.innerHTML = "";
    catBtn.classList.remove("active");
    animalCount--;
    updateCounter();
}

function hideDog() {
    if (dogArea.innerHTML === "") {
        return;
    }

    dogArea.innerHTML = "";
    dogBtn.classList.remove("active");
    animalCount--;
    updateCounter();
}

function hideCow() {
    if (cowArea.innerHTML === "") {
        return;
    }

    cowArea.innerHTML = "";
    cowBtn.classList.remove("active");
    animalCount--;
    updateCounter();
}

function resetZoo() {
    catArea.innerHTML = "";
    dogArea.innerHTML = "";
    cowArea.innerHTML = "";

    catBtn.classList.remove("active");
    dogBtn.classList.remove("active");
    cowBtn.classList.remove("active");

    animalCount = 0;
    updateCounter();
}

catBtn.addEventListener("click", showCat);
dogBtn.addEventListener("click", showDog);
cowBtn.addEventListener("click", showCow);
resetBtn.addEventListener("click", resetZoo);

updateCounter();