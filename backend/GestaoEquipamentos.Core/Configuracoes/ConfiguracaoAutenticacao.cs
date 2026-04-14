namespace GestaoEquipamentos.Core.Configuracoes;

public class ConfiguracaoAutenticacao
{
    public string ChaveJwt { get; set; } = string.Empty;
    public string Emissor { get; set; } = string.Empty;
    public string Audiencia { get; set; } = string.Empty;
    public int DuracaoTokenMinutos { get; set; } = 120;
    public int DuracaoTokenRecuperacaoMinutos { get; set; } = 30;
}
