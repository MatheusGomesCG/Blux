using GestaoEquipamentos.Core.Dtos.Autenticacao;

namespace GestaoEquipamentos.Core.Interfaces.Servicos;

public interface IAutenticacaoService
{
    Task<LoginRespostaDto> LoginAsync(LoginRequisicaoDto requisicao, CancellationToken cancellationToken);
    Task<string> GerarTokenRecuperacaoSenhaAsync(string email, CancellationToken cancellationToken);
    Task RedefinirSenhaAsync(string email, string token, string novaSenha, CancellationToken cancellationToken);
}
