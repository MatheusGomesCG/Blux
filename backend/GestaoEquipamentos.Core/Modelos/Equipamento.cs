using GestaoEquipamentos.Core.Enumeradores;

namespace GestaoEquipamentos.Core.Modelos;

public class Equipamento
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string NumeroSerie { get; set; } = string.Empty;
    public DateTime DataAquisicao { get; set; }
    public StatusEquipamento Status { get; set; }
}
