export const consultarVinculoData = {

  // ✅ CT01
  porIdentificador: {
    identificador: 45
  },

  // ✅ CT02
  porAgenciaEConta: {
    'agencia-origem': 89,
    'conta-origem': 60216537
  },

  // ✅ CT03
  todosParametrosValidos: {
    identificador: 45,
    'agencia-origem': 89,
    'conta-origem': 60216537
  },

  // ⚠️ CT04
  identificadorSemVinculo: {
    identificador: 69
  },

  // ⚠️ CT05
  agenciaContaSemVinculo: {
    'agencia-origem': 89,
    'conta-origem': 60216538
  },

  // ❌ CT06
  valoresNegativos: {
    identificador: -45,
    'agencia-origem': -89,
    'conta-origem': -60216537
  }

}