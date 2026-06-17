const characterPages = {
    optimus: "optimus.html",
    bumblebee: "bumblebee.html",
    megatron: "megatron.html",
    starscream: "starscream.html",
    ironhide: "ironhide.html"
};

function getRandomCharacter() {
    const characters = Object.keys(characterPages);
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex];
}

let selectedCharacter = document.getElementById("character").value;

if (selectedCharacter === "random") {
    selectedCharacter = getRandomCharacter();
}

window.location.href = characterPages[selectedCharacter];