const STORAGE_KEY = "vagacerta_reservas";
const TOTAL_VAGAS = 12;

const dadosDemonstrativos = [
  { id: 1, placa: "ABC1D23", proprietario: "Mariana Costa", apartamento: "302", bloco: "A", modelo: "Honda Civic", cor: "Prata", vaga: "01" },
  { id: 2, placa: "DEF2G45", proprietario: "Roberto Lima", apartamento: "104", bloco: "B", modelo: "Toyota Corolla", cor: "Preto", vaga: "02" },
  { id: 3, placa: "GHI3J67", proprietario: "Fernanda Alves", apartamento: "501", bloco: "A", modelo: "Hyundai HB20", cor: "Branco", vaga: "04" },
  { id: 4, placa: "JKL4M89", proprietario: "Carlos Mendes", apartamento: "203", bloco: "C", modelo: "Chevrolet Onix", cor: "Azul", vaga: "07" },
  { id: 5, placa: "MNO5P12", proprietario: "Juliana Rocha", apartamento: "801", bloco: "B", modelo: "Jeep Renegade", cor: "Cinza", vaga: "09" }
];

function lerReservas() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function gravarReservas(reservas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
}

export const estacionamentoModel = {
  totalVagas: TOTAL_VAGAS,

  inicializar() {
    if (localStorage.getItem(STORAGE_KEY) === null) {
      gravarReservas(dadosDemonstrativos);
    }
  },

  listar() {
    this.inicializar();
    return lerReservas();
  },

  salvar(dados) {
    const reservas = this.listar();
    const placa = dados.placa.trim().toUpperCase();
    const vaga = dados.vaga;

    if (reservas.some(item => item.placa.toUpperCase() === placa)) {
      throw new Error("Já existe um cadastro para esta placa.");
    }
    if (reservas.some(item => item.vaga === vaga)) {
      throw new Error("Esta vaga já está ocupada. Selecione outra vaga.");
    }

    if (!this.listarTodasAsVagas().includes(vaga)) {
      throw new Error("Selecione uma vaga válida.");
    }

    const novaReserva = {
      ...dados,
      id: Date.now(),
      placa,
      proprietario: dados.proprietario.trim(),
      apartamento: dados.apartamento.trim(),
      bloco: dados.bloco.trim(),
      modelo: dados.modelo.trim(),
      cor: (dados.cor || "").trim(),
      foto: dados.foto || "",
      entrada: dados.entrada || new Date().toISOString()
    };

    gravarReservas([...reservas, novaReserva]);
    return novaReserva;
  },

  obterPorId(id) {
    return this.listar().find(item => item.id === Number(id));
  },

  atualizar(id, dados) {
    const reservas = this.listar();
    const atual = reservas.find(item => item.id === Number(id));
    if (!atual) {
      throw new Error("Reserva não encontrada.");
    }

    const placa = dados.placa.trim().toUpperCase();
    const vaga = dados.vaga;

    if (reservas.some(item => item.id !== atual.id && item.placa.toUpperCase() === placa)) {
      throw new Error("Já existe um cadastro para esta placa.");
    }
    if (reservas.some(item => item.id !== atual.id && item.vaga === vaga)) {
      throw new Error("Esta vaga já está ocupada. Selecione outra vaga.");
    }
    if (!this.listarTodasAsVagas().includes(vaga)) {
      throw new Error("Selecione uma vaga válida.");
    }

    const atualizada = {
      ...atual,
      ...dados,
      id: atual.id,
      entrada: atual.entrada,
      placa,
      proprietario: dados.proprietario.trim(),
      apartamento: dados.apartamento.trim(),
      bloco: dados.bloco.trim(),
      modelo: dados.modelo.trim(),
      cor: (dados.cor || "").trim(),
      foto: dados.foto || ""
    };

    gravarReservas(reservas.map(item => (item.id === atual.id ? atualizada : item)));
    return atualizada;
  },

  remover(id) {
    const atualizadas = this.listar().filter(item => item.id !== Number(id));
    gravarReservas(atualizadas);
    return atualizadas;
  },

  vagasDisponiveis() {
    const ocupadas = this.listar().map(item => item.vaga);
    return Array.from({ length: TOTAL_VAGAS }, (_, i) => String(i + 1).padStart(2, "0"))
      .filter(vaga => !ocupadas.includes(vaga));
  },

  listarTodasAsVagas() {
    return Array.from({ length: TOTAL_VAGAS }, (_, i) => String(i + 1).padStart(2, "0"));
  },

  obterReservaDaVaga(vaga) {
    return this.listar().find(item => item.vaga === vaga);
  }
};
