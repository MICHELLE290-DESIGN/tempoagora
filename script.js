// Função assíncrona para buscar o tempo de uma cidade
async function buscarTempo() {

  // Pega o valor digitado no campo de input com id "cidade"
  const nomeCidade = document.getElementById("cidade").value;


  const chave = "c1d0850e409b6e7f106816baefba673f";           


  const url = `https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${chave}&units=metric&lang=pt_br`;

  try {

    // Faz a requisição para a API
    const resposta = await fetch(url);

    // Converte a resposta para JSON
    const dados = await resposta.json();

    // Verifica se a cidade foi encontrada (código 200 = sucesso)
    if (dados.cod == 200) {

      // Mostra as informações do clima na página
      document.getElementById("resultado").innerHTML =
        "Município: " + dados.name + "<br>" +           // Nome da cidade
        "Temperatura: " + dados.main.temp + "°C <br>" + // Temperatura atual
        "Céu: " + dados.weather[0].description + "<br>" + // Descrição do clima
        "Humidade: " + dados.main.humidity + "%";       // Umidade do ar

    } else {

      // Caso a cidade não seja encontrada
      document.getElementById("resultado").innerHTML = "Cidade não encontrada, parceiro!";
    }

  } catch (error) {

    // Caso ocorra erro na requisição (ex: servidor fora)
    document.getElementById("resultado").innerHTML = "Problemas no servidor,tente novamente!";
  }
}