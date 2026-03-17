const dddInput = document.getElementById("dddInput")
const dddSec = document.getElementById("dddSec")

dddInput.addEventListener("input", async (ev)=>{
    const ddd = ev.target.value;

    if(ddd.length< 2) return;

    const res = await fetch(`${BASE_URL}/DDD/v1/${ddd}`)

    if(res.status!=200){
        alert('Esse DDD não existe')
        return
    }
    const data = await res.json()

    dddSec.replaceChildren()

    const listComp = document.createElement("select")
    data.cities.sort().forEach(city => {
        const cityComp = document.createElement("option")
        cityComp.textContent=city
        cityComp.value=city

        listComp.appendChild(cityComp)
    });

    dddSec.appendChild(listComp)
})