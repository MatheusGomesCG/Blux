using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Modelos;

namespace GestaoEquipamentos.Tests.Doubles;

internal class RepositorioUsuarioFake : IUsuarioRepository
{
    public List<Usuario> Usuarios { get; } = [];

    public Task<ResultadoConsultaDto<Usuario>> ObterPorEmailAsync(string email, CancellationToken cancellationToken)
    {
        var usuario = Usuarios.FirstOrDefault(item => item.Email.Equals(email, StringComparison.OrdinalIgnoreCase));

        if (usuario is null)
            return Task.FromResult(new ResultadoConsultaDto<Usuario> { Encontrado = false });

        return Task.FromResult(new ResultadoConsultaDto<Usuario>
        {
            Encontrado = true,
            Registro = usuario
        });
    }

    public Task AtualizarAsync(Usuario usuario, CancellationToken cancellationToken)
    {
        var indice = Usuarios.FindIndex(item => item.Id == usuario.Id);
        if (indice >= 0)
            Usuarios[indice] = usuario;

        return Task.CompletedTask;
    }
}
