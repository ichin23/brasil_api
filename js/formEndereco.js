const cepInput = document.getElementById('inputCEP')
const ruaInput = document.getElementById("inputRua")
const bairroInput = document.getElementById("inputBairro")
const cidadeInput = document.getElementById("inputCidade")
const estadoInput = document.getElementById("inputEstado")
const numeroInput = document.getElementById("inputNumero")

cepInput.addEventListener("change", async (event)=>{
    const cep = event.target.value

    if(cep.length != 8){
        alert("Digite um cep válido");
        return
    }

    const res = await fetch(`${BASE_URL}/cep/v1/${cep}`)
    const data = await res.json()

    if(res.status==404){
        alert("Digite um cep válido")
        return
    }

    ruaInput.value = data.street
    bairroInput.value = data.neighborhood
    cidadeInput.value = data.city
    estadoInput.value = data.state
    numeroInput.focus()
})