// import { Camera, CameraResultType, CameraSource } from "@capacitor/camera"

document.addEventListener("DOMContentLoaded", async () => {

//     let display = document.getElementById('display');
// let buttons = document.querySelectorAll('.button');

// let string = '';

// buttons.forEach(btn => {
//     btn.addEventListener('click', (e) => {
//         if (e.target.innerHTML == 'DEL') {
//             string = string.substring(0, string.length - 1);
//             display.value = string;
//         } else if (e.target.innerHTML == 'AC') {
//             string = '';
//             display.value = string;
//         } else if (e.target.innerHTML == '=') {
//             try {
//                 string = eval(string);
//                 display.value = string;
//             } catch (error) {
//                 display.value = 'Error';
//             }
//         } else {
//             string += e.target.innerHTML;
//             display.value = string;
//         }
//     });
// });


let display = document.getElementById('display');
let buttons = document.querySelectorAll('.button');

let string = '';

buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        if (value == 'DEL') {
            string = string.substring(0, string.length - 1);
            display.value = string;
        } else if (value == 'AC') {
            string = '';
            display.value = string;
        } else if (value == '=') {
            try {
                // Replace functions with JS equivalents
                let expr = string
                    .replace(/sin\(/g, 'Math.sin(')
                    .replace(/cos\(/g, 'Math.cos(')
                    .replace(/tan\(/g, 'Math.tan(')
                    .replace(/√\(/g, 'Math.sqrt(')
                    .replace(/x²/g, '**2')
                    .replace(/x³/g, '**3')
                    .replace(/e\^/g, 'Math.exp(')
                    .replace(/%/g, '%'); // modulus works with %
                
                // Optional: Convert degrees to radians for trig

                /*
                
                let expr = string
    .replace(/sin\(/g, 'Math.sin(')
    .replace(/cos\(/g, 'Math.cos(')
    .replace(/tan\(/g, 'Math.tan(')
    .replace(/√\(/g, 'Math.sqrt(')  // <- add this line
    .replace(/x²/g, '**2')
    .replace(/x³/g, '**3')
    .replace(/e\^/g, 'Math.exp(')
    .replace(/%/g, '%');
                
                */
                expr = expr.replace(/Math\.sin\(([^)]+)\)/g, (_, angle) => `Math.sin(${angle}*Math.PI/180)`);
                expr = expr.replace(/Math\.cos\(([^)]+)\)/g, (_, angle) => `Math.cos(${angle}*Math.PI/180)`);
                expr = expr.replace(/Math\.tan\(([^)]+)\)/g, (_, angle) => `Math.tan(${angle}*Math.PI/180)`);

                string = eval(expr);
                display.value = string;
            } catch (error) {
                display.value = 'Error';
            }
        } else {
            string += value;
            display.value = string;
        }
    });
});


// appendOperator();


//background-animation

// const spanEl = document.getElementById("span")
// const bodyEl = document.querySelector("body")
// bodyEl.addEventListener("mousemove", (e)=>{
//     const xPos = e.offsetX
//     const yPos = e.offsetY

//     console.log(xPos)
//     console.log(yPos)
//     const spanEl = document.createElement("span");
//     spanEl.style.left = xPos + "px";
//     spanEl.style.top = yPos + "px";
//     let size = Math.random() * 100;
//     spanEl.style.width = size + "px";
//     spanEl.style.height = size + "px";
//     bodyEl.appendChild(spanEl);
//     setTimeout(() => {
//         spanEl.remove();
//     }, 3000);
// });

// const bodyEl = document.querySelector("body")

// bodyEl.addEventListener("mousemove", (event)=>{
//     const XPos = event.offsetX;
//     const YPos = event.offsetY;
//     const spanEl = document.createElement("span");
//     spanEl.style.left = XPos + "px";
//     spanEl.style.top = YPos + "px";
//     let size = Math.random() * 100;
//     spanEl.style.width = size + "px";
//     spanEl.style.height = size + "px";
//     bodyEl.appendChild(spanEl);
//     setTimeout(() => {
//         spanEl.remove();
//     }, 3000);
// });


const bodyEl = document.querySelector("body");

// Function that creates one span at a random position
function createSpan() {
  const spanEl = document.createElement("span");

  // Random position anywhere on viewport
  const XPos = Math.random() * window.innerWidth;
  const YPos = Math.random() * window.innerHeight;

  spanEl.style.left = XPos + "px";
  spanEl.style.top = YPos + "px";

  let size = Math.random() * 20;
  spanEl.style.width = size + "px";
  spanEl.style.height = size + "px";

  bodyEl.appendChild(spanEl);

  setTimeout(() => {
    spanEl.remove();
  }, 2000);
}

// Create a new span every 100ms (adjust as you like)
// setInterval(createSpan, 15);



// function bgAnimation(){
//     const spanEl = document.createElement("span");
//     spanEl.style.left = xPos + "px";
//     spanEl.style.top = yPos + "px";
//     let size = Math.random() * 100;
//     spanEl.style.width = size + "px";
//     spanEl.style.height = size + "px";
//     bodyEl.appendChild(spanEl);
//     setTimeout(() => {
//         spanEl.remove();
//     }, 3000);
// }

// setInterval(bgAnimation, 100);




async function takePicture(){
    try {

        const { Camera, CameraResultType, CameraSource } = Capacitor.Plugins
        const image = await Camera.getPhoto({
            quality: 90,
            allowEditing: false,
            resultType: CameraResultType.Base64,
            source: CameraSource.Camera
        })

        const base64Image = image.base64String;
        await solveMathFromImage(base64Image);
    } catch (error){
        console.log('ERROR TAKING OICTURE:', error)
    }
}

async function uploadPicture() {

    console.log("BUTTON WORRKS")
    try {
        const { Camera, CameraResultType, CameraSource } = window.Capacitor.Plugins
        const image = await Camera.getPhoto({
            quality: 90,
            allowEditing: false,
            resultType: CameraResultType.Base64,
            source: CameraSource.Photos
        })

        const base64Image = image.base64String;
        await solveMathFromImage(base64Image);
    } catch (error){
        console.log("Error Uploading picture: ", error)
    }
    
}

//
async function solveMathFromImage(base64Image) {
    try {
        //show loading
        document.getElementById('display').innerHTML = 'Processing...'

        //send to my backend API
        const response = await fetch('https://my-calculator-backend-api.onrender.com/solve-math', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                image: base64Image
            })
        })

        const data = await response.json();

        document.getElementById('display').innerHTML = `
        <h3>Problem: ${data.problem}</h3>
        <h2>Answer: ${data.answer}</h2>
        <p>Steps: ${data.steps}</p> 
        `
    } catch (error) {
        console.log("Error solving Maths Problem: ", error)
        document.getElementById('result').innerHTML = 'Error processing image'
    }
}

document.getElementById('captureBtn').addEventListener('click', takePicture)
document.getElementById('UploadBtn').addEventListener('click', uploadPicture)
    
})
