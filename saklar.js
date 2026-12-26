function saklar() {

    let toggle1 = document.getElementById("default-toggle1");
    let toggle2 = document.getElementById("default-toggle2");
    let toggle3 = document.getElementById("default-toggle3");
    let lampu1 = document.getElementById("lampu1");
    let lampu2 = document.getElementById("lampu2");
    let lampu3 = document.getElementById("lampu3");
    let togglegrup = document.getElementById('toggle-grup');

        if (toggle1.checked) {
            lampu1.src= "assets/images/on.png"
            lampu1.style.filter='none';            
        }
        else {
            lampu1.src= "assets/images/off.png"
            lampu1.style.filter='grayscale(100%)';
        }

        if (toggle2.checked) {
            lampu2.src="assets/images/on.png"
            lampu2.style.filter='none';            
        }
        else {
            lampu2.src="assets/images/off.png"
            lampu2.style.filter='grayscale(100%)';
        }

        if (toggle3.checked) {
            lampu3.src="assets/images/on.png"
            lampu3.style.filter='none';            
        }
        else {
            lampu3.src="assets/images/off.png"
            lampu3.style.filter='grayscale(100%)';
        }

        if (toggle1.checked && toggle2.checked && toggle3.checked) {
        togglegrup.checked = true;
        }
         else {
        togglegrup.checked = false;
        }
}


function saklarGrup() {
    let togglegrup = document.getElementById('toggle-grup');

    if (togglegrup.checked) {
            lampu1.src= "assets/images/on.png"
            lampu1.style.filter='none';
            lampu2.src="assets/images/on.png"
            lampu2.style.filter='none';
            lampu3.src="assets/images/on.png"
            lampu3.style.filter='none';     
    }       
    else {
            lampu1.src= "assets/images/off.png"
            lampu1.style.filter='grayscale(100%)';
            lampu2.src="assets/images/off.png"
            lampu2.style.filter='grayscale(100%)';
            lampu3.src="assets/images/off.png"
            lampu3.style.filter='grayscale(100%)';
    }
}

function saklar2 () {
    let toggle4 = document.getElementById('default-toggle4');
    let lampu4 = document.getElementById('lampu4');
    if (toggle4.checked) {
        lampu4.src = "assets/images/on.png"
        lampu4.style.filter='none' ;
    }
    else {
        lampu4.src = "assets/images/off.png"
        lampu4.style.filter='grayscale(100%)';
    }
}

function saklar3() {
    let toggle5 = document.getElementById('default-toggle5');
    let toggle6 = document.getElementById('default-toggle6');
    let lampu5 = document.getElementById('lampu5');
    let lampu6 = document.getElementById('lampu6');
    let togglegrup2 = document.getElementById('toggle-grup2');

    if (toggle5.checked) {
        lampu5.src = "assets/images/on.png"
        lampu5.style.filter = 'none' ;
    }
    else {
        lampu5.src = "assets/images/off.png"
        lampu5.style.filter = 'grayscale(100%)';
    }

    if (toggle6.checked) {
        lampu6.src = "assets/images/on.png"
        lampu6.style.filter = 'none' ;
    }
    else {
        lampu6.src = "assets/images/off.png"
        lampu6.style.filter = 'grayscale(100%)';
    }

    if (toggle5.checked && toggle6.checked) {
        togglegrup2.checked = true;
    }
    else {
        togglegrup2.checked = false;
    }

}

function saklarGrup2() {
    let togglegrup2 = document.getElementById('toggle-grup2');
    if (togglegrup2.checked) {
        lampu5.src = "assets/images/on.png"
        lampu5.style.filter = 'none' ;
        lampu6.src = "assets/images/on.png"
        lampu6.style.filter = 'none' ;
    }
    else {
        lampu5.src = "assets/images/off.png"
        lampu5.style.filter = 'grayscale(100%)';
        lampu6.src = "assets/images/off.png"
        lampu6.style.filter = 'grayscale(100%)';
    }
}

function saklar4() {
    let toggle7 = document.getElementById('default-toggle7');
    let toggle8 = document.getElementById('default-toggle8');
    let toggle9 = document.getElementById('default-toggle9');
    let toggle10 = document.getElementById('default-toggle10');
    let lampu7 = document.getElementById('lampu7');
    let lampu8 = document.getElementById('lampu8');
    let lampu9 = document.getElementById('lampu9');
    let lampu10 = document.getElementById('lampu10');
    let togglegrup3 = document.getElementById('toggle-grup3');

    if (toggle7.checked) {
        lampu7.src = "assets/images/on.png"
        lampu7.style.filter = 'none' ;
    }
    else {
        lampu7.src = "assets/images/off.png"
        lampu7.style.filter = 'grayscale(100%)';
    }

    if (toggle8.checked) {
        lampu8.src = "assets/images/on.png"
        lampu8.style.filter = 'none' ;
    }
    else {
        lampu8.src = "assets/images/off.png"
        lampu8.style.filter = 'grayscale(100%)';
    }

    if (toggle9.checked) {
        lampu9.src = "assets/images/on.png"
        lampu9.style.filter = 'none' ;
    }
    else {
        lampu9.src = "assets/images/off.png"
        lampu9.style.filter = 'grayscale(100%)';
    }

    if (toggle10.checked) {
        lampu10.src = "assets/images/on.png"
        lampu10.style.filter = 'none' ;
    }
    else {
        lampu10.src = "assets/images/off.png"
        lampu10.style.filter = 'grayscale(100%)';
    }

    if (toggle7.checked && toggle8.checked && toggle9.checked && toggle10.checked) {
        togglegrup3.checked = true;
    }
    else {
        togglegrup3.checked = false;
    }
}
function saklarGrup3() {
    let togglegrup3 = document.getElementById('toggle-grup3')

    if (togglegrup3.checked) {
        lampu7.src = "assets/images/on.png"
        lampu7.style.filter = 'none' ;
        lampu8.src = "assets/images/on.png"
        lampu8.style.filter = 'none' ;
        lampu9.src = "assets/images/on.png"
        lampu9.style.filter = 'none' ;
        lampu10.src = "assets/images/on.png"
        lampu10.style.filter = 'none' ;
    }
    else {
        lampu7.src = "assets/images/off.png"
        lampu7.style.filter = 'grayscale(100%)' ;
        lampu8.src = "assets/images/off.png"
        lampu8.style.filter = 'grayscale(100%)' ;
        lampu9.src = "assets/images/off.png"
        lampu9.style.filter = 'grayscale(100%)' ;
        lampu10.src = "assets/images/off.png"
        lampu10.style.filter = 'grayscale(100%)' ;
    }
}
