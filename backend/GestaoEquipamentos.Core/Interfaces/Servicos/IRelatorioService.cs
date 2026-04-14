using GestaoEquipamentos.Core.Dtos.Relatorios;

namespace GestaoEquipamentos.Core.Interfaces.Servicos;

public interface IRelatorioService
{
    Task<ArquivoRelatorioDto> GerarAsync(CancellationToken cancellationToken);
}
