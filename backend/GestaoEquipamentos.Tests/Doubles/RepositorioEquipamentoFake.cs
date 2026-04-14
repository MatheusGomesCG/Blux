using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Dtos.Equipamentos;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Modelos;

namespace GestaoEquipamentos.Tests.Doubles;

internal class RepositorioEquipamentoFake : IEquipamentoRepository
{
    public List<Equipamento> Itens { get; } = [];

    public Task<ResultadoConsultaPaginadaDto<Equipamento>> BuscarAsync(FiltroEquipamentoDto filtro, CancellationToken cancellationToken)
    {
        IEnumerable<Equipamento> consulta = Itens;

        if (!string.IsNullOrWhiteSpace(filtro.TermoBusca))
        {
            var termo = filtro.TermoBusca.Trim().ToLowerInvariant();
            consulta = consulta.Where(item =>
                item.Nome.ToLowerInvariant().Contains(termo) ||
                item.Tipo.ToLowerInvariant().Contains(termo) ||
                item.NumeroSerie.ToLowerInvariant().Contains(termo));
        }

        if (!string.IsNullOrWhiteSpace(filtro.Status))
            consulta = consulta.Where(item => item.Status.ToString().Equals(filtro.Status, StringComparison.OrdinalIgnoreCase));

        consulta = (filtro.OrdenarPor.Trim().ToLowerInvariant(), filtro.Direcao.Trim().ToLowerInvariant()) switch
        {
            ("tipo", "desc") => consulta.OrderByDescending(item => item.Tipo).ThenBy(item => item.Nome),
            ("tipo", _) => consulta.OrderBy(item => item.Tipo).ThenBy(item => item.Nome),
            ("numeroserie", "desc") => consulta.OrderByDescending(item => item.NumeroSerie),
            ("numeroserie", _) => consulta.OrderBy(item => item.NumeroSerie),
            ("dataaquisicao", "desc") => consulta.OrderByDescending(item => item.DataAquisicao),
            ("dataaquisicao", _) => consulta.OrderBy(item => item.DataAquisicao),
            ("status", "desc") => consulta.OrderByDescending(item => item.Status).ThenBy(item => item.Nome),
            ("status", _) => consulta.OrderBy(item => item.Status).ThenBy(item => item.Nome),
            ("nome", "desc") => consulta.OrderByDescending(item => item.Nome),
            _ => consulta.OrderBy(item => item.Nome)
        };

        var itens = consulta.ToArray();

        return Task.FromResult(new ResultadoConsultaPaginadaDto<Equipamento>
        {
            Itens = itens,
            TotalItens = itens.Length
        });
    }

    public Task<IReadOnlyList<Equipamento>> ListarAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyList<Equipamento>>(Itens
            .OrderBy(item => item.Nome)
            .ToArray());
    }

    public Task<ResultadoConsultaDto<Equipamento>> ObterPorIdAsync(int id, CancellationToken cancellationToken)
    {
        var registro = Itens.FirstOrDefault(item => item.Id == id);
        return Task.FromResult(CriarResultado(registro));
    }

    public Task<ResultadoConsultaDto<Equipamento>> ObterPorNumeroSerieAsync(string numeroSerie, CancellationToken cancellationToken)
    {
        var registro = Itens.FirstOrDefault(item => item.NumeroSerie.Equals(numeroSerie, StringComparison.OrdinalIgnoreCase));
        return Task.FromResult(CriarResultado(registro));
    }

    public Task AdicionarAsync(Equipamento equipamento, CancellationToken cancellationToken)
    {
        equipamento.Id = equipamento.Id == 0 ? Itens.Count + 1 : equipamento.Id;
        Itens.Add(equipamento);
        return Task.CompletedTask;
    }

    public Task AtualizarAsync(Equipamento equipamento, CancellationToken cancellationToken)
    {
        var indice = Itens.FindIndex(item => item.Id == equipamento.Id);
        if (indice >= 0)
            Itens[indice] = equipamento;

        return Task.CompletedTask;
    }

    public Task RemoverAsync(Equipamento equipamento, CancellationToken cancellationToken)
    {
        Itens.RemoveAll(item => item.Id == equipamento.Id);
        return Task.CompletedTask;
    }

    private static ResultadoConsultaDto<Equipamento> CriarResultado(Equipamento? equipamento)
    {
        if (equipamento is null)
            return new ResultadoConsultaDto<Equipamento> { Encontrado = false };

        return new ResultadoConsultaDto<Equipamento>
        {
            Encontrado = true,
            Registro = equipamento
        };
    }
}
