namespace GestaoEquipamentos.Core.Dtos.Equipamentos;

public class EquipamentoDto
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string NumeroSerie { get; set; } = string.Empty;
    public DateTime DataAquisicao { get; set; }
    public string Status { get; set; } = string.Empty;
}
