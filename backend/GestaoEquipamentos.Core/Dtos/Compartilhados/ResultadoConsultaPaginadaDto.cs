namespace GestaoEquipamentos.Core.Dtos.Compartilhados;

public class ResultadoConsultaPaginadaDto<T>
{
    public IReadOnlyList<T> Itens { get; set; } = Array.Empty<T>();
    public int TotalItens { get; set; }
}
