namespace GestaoEquipamentos.Core.Dtos.Compartilhados;

public class ListaPaginadaDto<T>
{
    public int Pagina { get; set; }
    public int TamanhoPagina { get; set; }
    public int TotalItens { get; set; }
    public int TotalPaginas { get; set; }
    public IReadOnlyList<T> Itens { get; set; } = Array.Empty<T>();
}
