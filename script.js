const cards = document.querySelectorAll(".card");

let current = 1;

function updateCarousel(){

    cards.forEach(card=>{
        card.classList.remove(
            "left",
            "active",
            "right"
        );
    });

    cards[current].classList.add("active");

    let left =
        (current - 1 + cards.length)
        % cards.length;

    let right =
        (current + 1)
        % cards.length;

    cards[left].classList.add("left");
    cards[right].classList.add("right");
}

updateCarousel();

document.getElementById("next")
.addEventListener("click",()=>{

    current =
    (current + 1) % cards.length;

    updateCarousel();
});

document.getElementById("prev")
.addEventListener("click",()=>{

    current =
    (current - 1 + cards.length)
    % cards.length;

    updateCarousel();
});