using System.ComponentModel.DataAnnotations;

namespace GestaoEquipamentos.Core.Dtos.Equipamentos;

public class SalvarEquipamentoDto
{
    [Required, MaxLength(120)]
    public string Nome { get; set; } = string.Empty;

    [Required, MaxLength(120)]
    public string Tipo { get; set; } = string.Empty;

    [Required, MaxLength(60)]
    public string NumeroSerie { get; set; } = string.Empty;

    [Required]
    public DateTime DataAquisicao { get; set; }

    [Required]
    public string Status { get; set; } = string.Empty;
}
