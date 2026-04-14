using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Dtos.Equipamentos;
using GestaoEquipamentos.Core.Modelos;

namespace GestaoEquipamentos.Core.Interfaces.Repositorios;

public interface IEquipamentoRepository
{
    Task<ResultadoConsultaPaginadaDto<Equipamento>> BuscarAsync(FiltroEquipamentoDto filtro, CancellationToken cancellationToken);
    Task<IReadOnlyList<Equipamento>> ListarAsync(CancellationToken cancellationToken);
    Task<ResultadoConsultaDto<Equipamento>> ObterPorIdAsync(int id, CancellationToken cancellationToken);
    Task<ResultadoConsultaDto<Equipamento>> ObterPorNumeroSerieAsync(string numeroSerie, CancellationToken cancellationToken);
    Task AdicionarAsync(Equipamento equipamento, CancellationToken cancellationToken);
    Task AtualizarAsync(Equipamento equipamento, CancellationToken cancellationToken);
    Task RemoverAsync(Equipamento equipamento, CancellationToken cancellationToken);
}
