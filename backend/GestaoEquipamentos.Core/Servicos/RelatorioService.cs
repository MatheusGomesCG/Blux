using System.Text;
using GestaoEquipamentos.Core.Dtos.Relatorios;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Interfaces.Servicos;
using Microsoft.Extensions.Logging;

namespace GestaoEquipamentos.Core.Servicos;

public class RelatorioService(
    IEquipamentoRepository equipamentoRepository,
    ILogger<RelatorioService> logger) : IRelatorioService
{
    private readonly IEquipamentoRepository _equipamentoRepository = equipamentoRepository;
    private readonly ILogger<RelatorioService> _logger = logger;

    public async Task<ArquivoRelatorioDto> GerarAsync(CancellationToken cancellationToken)
    {
        var equipamentos = await _equipamentoRepository.ListarAsync(cancellationToken);
        _logger.LogInformation(
            "Gerando relatorio de equipamentos no formato {Formato} com {Quantidade} registro(s).",
            "csv",
            equipamentos.Count);

        return new ArquivoRelatorioDto
        {
            Conteudo = GerarCsv(equipamentos),
            NomeArquivo = $"relatorio-equipamentos-{DateTime.Today:yyyyMMdd}.csv",
            TipoConteudo = "text/csv"
        };
    }

    private static byte[] GerarCsv(IEnumerable<Modelos.Equipamento> equipamentos)
    {
        var csv = new StringBuilder();
        csv.AppendLine("Nome,Tipo,Status,DataAquisicao");

        foreach (var equipamento in equipamentos.OrderBy(item => item.Nome))
            csv.AppendLine($"{Escapar(equipamento.Nome)},{Escapar(equipamento.Tipo)},{equipamento.Status},{equipamento.DataAquisicao:dd/MM/yyyy}");

        return Encoding.UTF8.GetBytes(csv.ToString());
    }

    private static string Escapar(string valor)
    {
        if (valor.Contains(',') || valor.Contains('"'))
            return $"\"{valor.Replace("\"", "\"\"")}\"";

        return valor;
    }
}
