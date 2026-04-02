const textInput1 = document.getElementById("text-input1");
const convertBtn1 = document.getElementById("convert-btn1");
const historyInbox1 = document.getElementById("history-inbox1");
const textInput2 = document.getElementById("text-input2")
const historyInbox2 = document.getElementById("history-inbox2");
const convertBtn2 = document.getElementById("convert-btn2");

let messengeTransform = (text) => {
    return text.split("").map(letra => 
        letra.charCodeAt(0).toString(2)).join(" ");
}

let binaryToText = (text) => {
    return text.split(" ").map(numero => 
        String.fromCharCode(parseInt(numero, 2))
    ).join("");
}

function renderText(inbox, text, original){
    const p = document.createElement("p");
    p.dataset.binary = text;
    p.dataset.original = original;
    p.textContent = text;

    p.addEventListener("click", ()=>{
        if(p.textContent === p.dataset.binary){
            p.textContent = p.dataset.original;
        } else{
            p.textContent = p.dataset.binary
        }
    });
    inbox.prepend(p)
}

let seeText1 = JSON.parse(localStorage.getItem("historyUser1")) || [];
let seeText2 = JSON.parse(localStorage.getItem("historyUser2")) || [];

convertBtn1.addEventListener("click", () => {
    const text = textInput1.value.trim();
    if (!text) return;

    const binary = messengeTransform(text);
    renderText(historyInbox2, binary, text);

    seeText1.push({binary, original: text})
    localStorage.setItem("historyUser1", JSON.stringify(seeText1))

    textInput1.value = "";
});

convertBtn2.addEventListener("click", () => {
    const text = textInput2.value.trim();
    if (!text) return;

    const binary = messengeTransform(text);
    renderText(historyInbox1, binary, text);

    seeText2.push({binary, original: text})
    localStorage.setItem("historyUser2", JSON.stringify(seeText2))

    textInput2.value = "";
});

seeText1.forEach((item) => renderText(historyInbox2, item.binary, item.original))
seeText2.forEach((item) => renderText(historyInbox1, item.binary, item.original))





