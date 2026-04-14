using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Modelos;

namespace GestaoEquipamentos.Core.Interfaces.Repositorios;

public interface IUsuarioRepository
{
    Task<ResultadoConsultaDto<Usuario>> ObterPorEmailAsync(string email, CancellationToken cancellationToken);
    Task AtualizarAsync(Usuario usuario, CancellationToken cancellationToken);
}
