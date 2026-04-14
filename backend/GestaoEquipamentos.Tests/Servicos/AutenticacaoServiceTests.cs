using GestaoEquipamentos.Core.Configuracoes;
using GestaoEquipamentos.Core.Dtos.Autenticacao;
using GestaoEquipamentos.Core.Excecoes;
using GestaoEquipamentos.Core.Modelos;
using GestaoEquipamentos.Core.Servicos;
using GestaoEquipamentos.Core.Utilitarios;
using GestaoEquipamentos.Tests.Doubles;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Xunit;

namespace GestaoEquipamentos.Tests.Servicos;

public class AutenticacaoServiceTests
{
    [Fact]
    public async Task LoginAsync_DeveRetornarToken_QuandoCredenciaisForemValidas()
    {
        var repositorio = new RepositorioUsuarioFake();
        repositorio.Usuarios.Add(CriarUsuario("admin@equipmanager.com", "admin123"));
        var service = CriarService(repositorio);

        var resposta = await service.LoginAsync(new LoginRequisicaoDto
        {
            Email = "admin@equipmanager.com",
            Senha = "admin123"
        }, CancellationToken.None);

        Assert.Equal("admin@equipmanager.com", resposta.Email);
        Assert.False(string.IsNullOrWhiteSpace(resposta.Token));
    }

    [Fact]
    public async Task LoginAsync_DeveLancarNaoAutorizadoException_QuandoSenhaForInvalida()
    {
        var repositorio = new RepositorioUsuarioFake();
        repositorio.Usuarios.Add(CriarUsuario("admin@equipmanager.com", "admin123"));
        var service = CriarService(repositorio);

        var acao = () => service.LoginAsync(new LoginRequisicaoDto
        {
            Email = "admin@equipmanager.com",
            Senha = "senha-errada"
        }, CancellationToken.None);

        await Assert.ThrowsAsync<NaoAutorizadoException>(acao);
    }

    [Fact]
    public async Task RedefinirSenhaAsync_DeveLancarRegraNegocioException_QuandoTokenForInvalido()
    {
        var repositorio = new RepositorioUsuarioFake();
        var usuario = CriarUsuario("admin@equipmanager.com", "admin123");
        usuario.TokenRecuperacaoSenha = "token-valido";
        usuario.TokenRecuperacaoSenhaExpiraEm = DateTime.UtcNow.AddMinutes(10);
        repositorio.Usuarios.Add(usuario);
        var service = CriarService(repositorio);

        var acao = () => service.RedefinirSenhaAsync(
            "admin@equipmanager.com",
            "token-invalido",
            "novaSenha123",
            CancellationToken.None);

        await Assert.ThrowsAsync<RegraNegocioException>(acao);
    }

    private static AutenticacaoService CriarService(RepositorioUsuarioFake repositorio)
    {
        return new AutenticacaoService(
            repositorio,
            Options.Create(new ConfiguracaoAutenticacao
            {
                ChaveJwt = "uma-chave-muito-segura-com-mais-de-trinta-e-dois-caracteres",
                Emissor = "GestaoEquipamentos",
                Audiencia = "GestaoEquipamentos.Web",
                DuracaoTokenMinutos = 120,
                DuracaoTokenRecuperacaoMinutos = 30
            }),
            NullLogger<AutenticacaoService>.Instance);
    }

    private static Usuario CriarUsuario(string email, string senha)
    {
        var senhaCriptografada = CriptografiaSenha.GerarHash(senha);
        return new Usuario
        {
            Id = 1,
            Email = email,
            SenhaHash = senhaCriptografada.Hash,
            SenhaSalt = senhaCriptografada.Salt
        };
    }
}
