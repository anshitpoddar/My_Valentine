const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let yesScale = 1;
let noScale = 1;
let clickCount = 0;

noBtn.addEventListener("click", function() {
    clickCount++;

    // Grow YES button
    yesScale += 0.2;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Shrink NO button
    noScale -= 0.1;
    if (noScale > 0.2) {
        noBtn.style.transform = `scale(${noScale})`;
    }

    // Change text after 5 clicks
    if (clickCount > 3) {
        yesBtn.textContent = "Pweez my Kitty ..purrss 😼";
    }
    if(clickCount >5)
    {
        yesBtn.textContent = "Ab to karle..mushyy😼";
    }   
    }
 
);

