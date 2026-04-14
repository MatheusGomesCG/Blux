using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Dtos.Equipamentos;

namespace GestaoEquipamentos.Core.Interfaces.Servicos;

public interface IEquipamentoService
{
    Task<ListaPaginadaDto<EquipamentoDto>> BuscarAsync(FiltroEquipamentoDto filtro, CancellationToken cancellationToken);
    Task<IReadOnlyList<EquipamentoDto>> ListarAsync(CancellationToken cancellationToken);
    Task<EquipamentoDto> ObterPorIdAsync(int id, CancellationToken cancellationToken);
    Task<EquipamentoDto> CadastrarAsync(SalvarEquipamentoDto dto, CancellationToken cancellationToken);
    Task<EquipamentoDto> AtualizarAsync(int id, SalvarEquipamentoDto dto, CancellationToken cancellationToken);
    Task RemoverAsync(int id, CancellationToken cancellationToken);
}
