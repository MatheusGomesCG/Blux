using GestaoEquipamentos.Core.Dtos.Equipamentos;
using GestaoEquipamentos.Core.Enumeradores;
using GestaoEquipamentos.Core.Excecoes;
using GestaoEquipamentos.Core.Modelos;
using GestaoEquipamentos.Core.Servicos;
using GestaoEquipamentos.Tests.Doubles;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace GestaoEquipamentos.Tests.Servicos;

public class EquipamentoServiceTests
{
    [Fact]
    public async Task CadastrarAsync_DeveLancarRegraNegocioException_QuandoDataForFutura()
    {
        var repositorio = new RepositorioEquipamentoFake();
        var service = new EquipamentoService(repositorio, NullLogger<EquipamentoService>.Instance);

        var acao = () => service.CadastrarAsync(new SalvarEquipamentoDto
        {
            Nome = "Furadeira Industrial",
            Tipo = "Ferramenta",
            NumeroSerie = "FI-001",
            DataAquisicao = DateTime.Today.AddDays(1),
            Status = "Ativo"
        }, CancellationToken.None);

        await Assert.ThrowsAsync<RegraNegocioException>(acao);
    }

    [Fact]
    public async Task CadastrarAsync_DeveLancarRegraNegocioException_QuandoNumeroSerieJaExistir()
    {
        var repositorio = new RepositorioEquipamentoFake();
        repositorio.Itens.Add(new Equipamento
        {
            Id = 1,
            Nome = "Furadeira Industrial",
            Tipo = "Ferramenta",
            NumeroSerie = "FI-001",
            DataAquisicao = DateTime.Today.AddDays(-10),
            Status = StatusEquipamento.Ativo
        });
        var service = new EquipamentoService(repositorio, NullLogger<EquipamentoService>.Instance);

        var acao = () => service.CadastrarAsync(new SalvarEquipamentoDto
        {
            Nome = "Compressor de Ar",
            Tipo = "Pneumatico",
            NumeroSerie = "FI-001",
            DataAquisicao = DateTime.Today.AddDays(-5),
            Status = "Ativo"
        }, CancellationToken.None);

        await Assert.ThrowsAsync<RegraNegocioException>(acao);
    }

    [Fact]
    public async Task AtualizarAsync_DeveLancarNaoEncontradoException_QuandoEquipamentoNaoExistir()
    {
        var repositorio = new RepositorioEquipamentoFake();
        var service = new EquipamentoService(repositorio, NullLogger<EquipamentoService>.Instance);

        var acao = () => service.AtualizarAsync(99, new SalvarEquipamentoDto
        {
            Nome = "Compressor de Ar",
            Tipo = "Pneumatico",
            NumeroSerie = "CA-001",
            DataAquisicao = DateTime.Today.AddDays(-5),
            Status = "Ativo"
        }, CancellationToken.None);

        await Assert.ThrowsAsync<NaoEncontradoException>(acao);
    }
}
