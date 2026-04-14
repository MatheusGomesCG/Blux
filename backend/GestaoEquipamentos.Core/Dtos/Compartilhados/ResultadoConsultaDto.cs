namespace GestaoEquipamentos.Core.Dtos.Compartilhados;

public class ResultadoConsultaDto<T> where T : class, new()
{
    public bool Encontrado { get; set; }
    public T Registro { get; set; } = new();
}
