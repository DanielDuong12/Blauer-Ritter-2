let x = 0;
let left = 100;
let bottom = 250;
let leftArrow = false;
let rightArrow = false;
let topArrow = false;
let bottomArrow = false;


document.onkeydown = checkKey;
document.onkeyup = uncheckKey;

function checkKey(e) {

     if (e.keyCode == '38') {
        topArrow = true;
        bottom += 20;
        
    }
    else if (e.keyCode == '40') {
        bottomArrow = true;
        bottom -= 20;
      
    }
    else if (e.keyCode == '37') {
        leftArrow = true;
        left -= 20;
      
    }
    else if (e.keyCode == '39') {
        rightArrow = true;
        left += 20;
        
    }

        moveCharacter();
        Ritter1.style.bottom = `${bottom}px`;
        Ritter1.style.left = `${left}px`;

        console.log(leftArrow, rightArrow, topArrow, bottomArrow);
}



function uncheckKey(e) {

     if (e.keyCode == '38') {
        topArrow = false;
        
    }
    else if (e.keyCode == '40') {
        bottomArrow = false;
      
    }
    else if (e.keyCode == '37') {
        leftArrow = false;
      
    }
    else if (e.keyCode == '39') {
        rightArrow = false;
        
    }
}





function moveCharacter() {
    Ritter1.style.objectPosition = `-${x * 400}px`;
    x++;

    if (x == 8) {
        x = 0;
    }
}