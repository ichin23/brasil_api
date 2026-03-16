const header = document.getElementById("header")
const inputYear = document.getElementById("feriadoYear")

inputYear.addEventListener("input", (event)=>{
    if (event.target.value >=1900 && event.target.value <=2199){
        loadFeriados(event.target.value)
    }
})

if(document.body.clientWidth > 572){
    document.getElementById("menu-links").classList.remove("hide")
    document.getElementById("menu-header").querySelector("span").style.display='none'
}


window.addEventListener("resize", ()=>{
    if(document.body.clientWidth > 572){
        document.getElementById("menu-links").classList.remove("hide")
        document.getElementById("menu-header").querySelector("span").style.display='none'
        return;
    }

    document.getElementById("menu-header").querySelector("span").style.display='block'
})

header.querySelector("#menu-header").querySelector("span").addEventListener('click', (event)=>{
    document.querySelector("#menu-links").classList.toggle("hide")
})

window.addEventListener("hashchange", ()=>{
    
    switch(document.location.hash){
        case '#taxas':
            loadTaxas();
            break;
        case '#feriados':
            loadFeriados();
            break;
    }
})


const BASE_URL = "https://brasilapi.com.br/api"
async function loadTaxas(){
    const res = await fetch(`${BASE_URL}/taxas/v1`)
    const data = await res.json()
    
    const taxaTemplate = document.getElementById("taxaTemplate")
    const taxasSec = document.getElementById("taxas").querySelector(".taxasSec")
    
    taxasSec.replaceChildren()

    data.forEach(taxa => {
        const taxaComp = taxaTemplate.content.cloneNode(true)
        
        taxaComp.querySelector("h4").textContent = taxa.valor+"%"
        taxaComp.querySelector("h6").textContent = taxa.nome
        
        taxasSec.appendChild(taxaComp)
    });
}

async function loadFeriados(ano){
    if(ano==undefined){
        ano = inputYear.value ?? (new Date()).getFullYear()
        document.location.search = `?ano=${ano}`
    }

    const res = await fetch(`${BASE_URL}/feriados/v1/${ano}`)
    const data = await res.json()

    const feriadoTemp = document.getElementById("feriadoTemp")
    const feriadosSec = document.getElementById("feriadosSec")

    feriadosSec.replaceChildren()

    data.forEach((feriado)=>{
        const feriadoComp = feriadoTemp.content.cloneNode(true)

        console.log(feriadoComp)

        feriadoComp.querySelector(".feriado-title").textContent = feriado.name

        const data = new Date(feriado.date)

        feriadoComp.querySelector(".feriado-data").textContent = data.toLocaleString("pt-br").split(" ")[0]
        feriadosSec.appendChild(feriadoComp)
    })
}