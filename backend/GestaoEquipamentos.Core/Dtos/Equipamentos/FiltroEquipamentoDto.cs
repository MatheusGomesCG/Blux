namespace GestaoEquipamentos.Core.Dtos.Equipamentos;

public class FiltroEquipamentoDto
{
    public int Pagina { get; set; } = 1;
    public int TamanhoPagina { get; set; } = 10;
    public string TermoBusca { get; set; } = string.Empty;
    public string OrdenarPor { get; set; } = string.Empty;
    public string Direcao { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
}
