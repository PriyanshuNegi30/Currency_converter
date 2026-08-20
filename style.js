const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
const dropDown = document.querySelectorAll(".selectcurr");
const input = document.querySelector("#amount input");
const btn = document.querySelector("button");
const msg = document.querySelector(".msg");
const fromcurr = document.querySelector("#from select");
const tocurr = document.querySelector("#to select");

for(let select of dropDown){

    for(let code in countryList){

        let el = document.createElement("option");
        el.value = code;
        el.innerText = code;
        select.append(el);
    }

    select.addEventListener("change", (evt) =>{
        let img = select.parentElement.querySelector("img");
        img.src = `https://flagsapi.com/${countryList[select.value]}/flat/64.png`
    });
}

btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount = Number(input.value);

    if(amount < 1){
        amount = 1;
        input.value = 1;
    }
    
    let response = await fetch(BASE_URL);
    let realData = await response.json();
    let data = realData.eur;
    let frate = data[fromcurr.value.toLowerCase()];
    let trate = data[tocurr.value.toLowerCase()];
    let rate = trate / frate;
    let final = (rate * amount).toFixed(2);

    msg.innerText = `${amount} ${fromcurr.value} = ${final} ${tocurr.value}`;
})




