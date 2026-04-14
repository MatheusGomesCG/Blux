using System.Text;
using GestaoEquipamentos.Core.Enumeradores;
using GestaoEquipamentos.Core.Modelos;
using GestaoEquipamentos.Core.Servicos;
using GestaoEquipamentos.Tests.Doubles;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace GestaoEquipamentos.Tests.Servicos;

public class RelatorioServiceTests
{
    [Fact]
    public async Task GerarAsync_DeveGerarCsv()
    {
        var repositorio = new RepositorioEquipamentoFake();
        repositorio.Itens.Add(new Equipamento
        {
            Id = 1,
            Nome = "Furadeira Industrial",
            Tipo = "Ferramenta Eletrica",
            NumeroSerie = "FI-2024-001",
            DataAquisicao = new DateTime(2024, 3, 14),
            Status = StatusEquipamento.Ativo
        });
        var service = new RelatorioService(repositorio, NullLogger<RelatorioService>.Instance);

        var arquivo = await service.GerarAsync(CancellationToken.None);
        var conteudo = Encoding.UTF8.GetString(arquivo.Conteudo);

        Assert.Equal("text/csv", arquivo.TipoConteudo);
        Assert.Contains("Nome,Tipo,Status,DataAquisicao", conteudo);
        Assert.Contains("Furadeira Industrial,Ferramenta Eletrica,Ativo,14/03/2024", conteudo);
    }
}
