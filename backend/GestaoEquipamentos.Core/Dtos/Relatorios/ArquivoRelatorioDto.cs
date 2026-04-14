namespace GestaoEquipamentos.Core.Dtos.Relatorios;

public class ArquivoRelatorioDto
{
    public byte[] Conteudo { get; set; } = Array.Empty<byte>();
    public string TipoConteudo { get; set; } = string.Empty;
    public string NomeArquivo { get; set; } = string.Empty;
}
