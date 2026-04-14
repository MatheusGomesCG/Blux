namespace GestaoEquipamentos.Core.Dtos.Compartilhados;

public class SenhaCriptografadaDto
{
    public string Hash { get; set; } = string.Empty;
    public string Salt { get; set; } = string.Empty;
}
