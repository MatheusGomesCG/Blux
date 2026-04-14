using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Modelos;
using GestaoEquipamentos.Data.Contexto;
using Microsoft.EntityFrameworkCore;

namespace GestaoEquipamentos.Data.Repositorios;

public class UsuarioRepository(AplicacaoDbContext dbContext) : IUsuarioRepository
{
    private readonly AplicacaoDbContext _dbContext = dbContext;

    public async Task<ResultadoConsultaDto<Usuario>> ObterPorEmailAsync(string email, CancellationToken cancellationToken)
    {
        var usuario = await _dbContext.Usuarios.FirstOrDefaultAsync(
            item => item.Email.ToLower() == email.ToLower(),
            cancellationToken);

        if (usuario == null)
            return new ResultadoConsultaDto<Usuario>();

        return new ResultadoConsultaDto<Usuario>
        {
            Encontrado = true,
            Registro = usuario
        };
    }

    public async Task AtualizarAsync(Usuario usuario, CancellationToken cancellationToken)
    {
        _dbContext.Usuarios.Update(usuario);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
