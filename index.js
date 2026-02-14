
function definirAtaque(tipo) {
  if (tipo === "mago") {
    return "magia";
  } else if (tipo === "guerreiro") {
    return "espada";
  } else if (tipo === "monge") {
    return "artes marciais";
  } else if (tipo === "ninja") {
    return "shuriken";
  } else {
    return "ataque desconhecido";
  }
}

class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    const ataque = definirAtaque(this.tipo);
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

const herois = [
  new Heroi("Merlin", 120, "mago"),
  new Heroi("Arthur", 35, "guerreiro"),
  new Heroi("Lee", 40, "monge"),
  new Heroi("Hanzo", 25, "ninja")
];

for (let i = 0; i < herois.length; i++) {
  herois[i].atacar();
}
