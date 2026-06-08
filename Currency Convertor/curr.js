let BASE_URL = "https://fxapi.app/api";

let dropdowns = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("button");
let fromSelect = document.querySelector(".from select");
let toSelect = document.querySelector(".to select");

for (select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    })
}

function updateFlag(element) {
    let currCode = element.value
    let counCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${counCode}/flat/64.png`
    // let image = 
    let image = element.parentElement.querySelector("img");
    image.src = newSrc;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let input = document.querySelector(".amount input");
    let amntVal = input.value;
    if (amntVal === "" || amntVal < 1) {
        amntVal = 1;
        input.value = "1";
    }
    let fromVal = fromSelect.value;
    let toVal = toSelect.value
    let url = `${BASE_URL}/${fromVal}/${toVal}.json`;

    let response = await fetch(url);
    let data = await response.json();
    console.log(`${toVal} = ${data.rate * amntVal}`);

    let msg = document.querySelector(".msg");
    msg.innerText = `${amntVal}${fromVal} = ${data.rate * amntVal}${toVal}`;
})