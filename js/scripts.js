const header = document.getElementById("header")
const inputYear = document.getElementById("feriadoYear")

const params = new URLSearchParams(window.location.search)
inputYear.value = params.get('ano') ?? ''

const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]

if(location.hash==''){
    location.hash="#cep"
}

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

window.addEventListener("hashchange", (event)=>{
    const menuItens = document.querySelectorAll(".menu-item")

    menuItens.forEach((item)=>item.classList.remove("active"))

    document.querySelector(`[href="${document.location.hash}"]`).classList.add("active")
    fetchPage()
})

function fetchPage(){
    switch(document.location.hash){
        case '#taxas':
            loadTaxas();
            break;
        case '#feriados':
            loadFeriados(null);
            break;
    }
}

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

    if(ano === null){
        ano = inputYear.value != '' ? inputYear.value : (new Date()).getFullYear()
        document.location.search = `?ano=${ano}`
        inputYear.value=ano
    }

    const res = await fetch(`${BASE_URL}/feriados/v1/${ano}`)
    const data = await res.json()

    const feriadoTemp = document.getElementById("feriadoTemp")
    const feriadosSec = document.getElementById("feriadosSec")

    const feriadosPorMes = {}

    feriadosSec.replaceChildren()

    data.forEach((feriado)=>{
        const feriadoComp = feriadoTemp.content.cloneNode(true)

        console.log(feriadoComp)

        feriadoComp.querySelector(".feriado-title").textContent = feriado.name

        const data = new Date(feriado.date)
        feriadoComp.querySelector(".feriado-data").textContent = data.toLocaleString("pt-br").split(" ")[0]

        if(!feriadosPorMes[data.getMonth()]){
            feriadosPorMes[data.getMonth()] = []
        }
        
        feriadosPorMes[data.getMonth()].push(feriadoComp)
    })

    for(var mes in feriadosPorMes){
        if(feriadosPorMes[mes].length <=0) return;

        const title = document.createElement("h4")
        title.textContent = meses[mes]
        feriadosSec.appendChild(title)

        const section = document.createElement("div")
        feriadosPorMes[mes].forEach((comp)=>{section.appendChild(comp)})

        feriadosSec.appendChild(section)
    }

    console.log(feriadosPorMes)
}

fetchPage()