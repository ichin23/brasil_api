const cnpjInput = document.getElementById("cnpjInput")
const cnpjSec = document.getElementById("cnpjSec")

cnpjInput.addEventListener("input", (ev)=>{
    document.getElementById("cnpjLabel").textContent = formatCnpjCpf(ev.target.value)
})

cnpjInput.addEventListener("change", async (ev)=>{
    const cnpj = formatCnpjCpf(cnpjInput.value)
    if(cnpj.length!=18){
        alert("CNPJ inválido")
        return;
    }

    const res = await fetch(`${BASE_URL}/cnpj/v1/${cnpj.replace(".","").replace("-","").replace("/","")}`)
    const data = await res.json()

    if(res.status != 200){
        alert("CNPJ Inválido")
        return;
    }

    cnpjSec.querySelector(".razaoSocial").textContent = data.razao_social
    cnpjSec.querySelector(".nomeFantasia").textContent = data.nome_fantasia
    cnpjSec.querySelector(".porte").textContent = data.porte
    cnpjSec.querySelector(".localidade").textContent = `${data.municipio} - ${data.uf}`
    cnpjSec.querySelector(".naturezaJuridica").textContent = data.natureza_juridica
    cnpjSec.querySelector(".cnaeFiscalDescricao").textContent = data.cnae_fiscal_descricao
    cnpjSec.querySelector(".dataInicio").textContent = data.data_inicio_atividade
    cnpjSec.querySelector(".situacaoCadastral").textContent = data.descricao_situacao_cadastral
    cnpjSec.querySelector(".motivoSitCad").textContent = data.situacao_motivo_situacao_cadastral

})


function formatCnpjCpf(value)
{
  const cnpjCpf = value.replace(/\D/g, '');
  
  if (cnpjCpf.length === 11) {
    return cnpjCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "\$1.\$2.\$3-\$4");
  } 
  
  return cnpjCpf.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g, "\$1.\$2.\$3/\$4-\$5");
}