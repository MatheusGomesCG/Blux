using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Dtos.Equipamentos;
using GestaoEquipamentos.Core.Enumeradores;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Modelos;
using GestaoEquipamentos.Data.Contexto;
using Microsoft.EntityFrameworkCore;

namespace GestaoEquipamentos.Data.Repositorios;

public class EquipamentoRepository(AplicacaoDbContext dbContext) : IEquipamentoRepository
{
    private readonly AplicacaoDbContext _dbContext = dbContext;

    public async Task<ResultadoConsultaPaginadaDto<Equipamento>> BuscarAsync(FiltroEquipamentoDto filtro, CancellationToken cancellationToken)
    {
        var query = _dbContext.Equipamentos.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(filtro.TermoBusca))
        {
            var termoBusca = filtro.TermoBusca.Trim().ToLowerInvariant();
            query = query.Where(item =>
                item.Nome.ToLower().Contains(termoBusca) ||
                item.Tipo.ToLower().Contains(termoBusca) ||
                item.NumeroSerie.ToLower().Contains(termoBusca));
        }

        if (!string.IsNullOrWhiteSpace(filtro.Status) && Enum.TryParse<StatusEquipamento>(filtro.Status, true, out var status))
            query = query.Where(item => item.Status == status);

        query = AplicarOrdenacao(query, filtro.OrdenarPor, filtro.Direcao);

        var totalItens = await query.CountAsync(cancellationToken);
        var itens = await query
            .Skip((filtro.Pagina - 1) * filtro.TamanhoPagina)
            .Take(filtro.TamanhoPagina)
            .ToListAsync(cancellationToken);

        return new ResultadoConsultaPaginadaDto<Equipamento>
        {
            Itens = itens,
            TotalItens = totalItens
        };
    }

    public async Task<IReadOnlyList<Equipamento>> ListarAsync(CancellationToken cancellationToken)
    {
        return await _dbContext.Equipamentos
            .AsNoTracking()
            .OrderBy(item => item.Nome)
            .ToListAsync(cancellationToken);
    }

    public async Task<ResultadoConsultaDto<Equipamento>> ObterPorIdAsync(int id, CancellationToken cancellationToken)
    {
        var equipamento = await _dbContext.Equipamentos.FirstOrDefaultAsync(item => item.Id == id, cancellationToken);

        if (equipamento == null)
            return new ResultadoConsultaDto<Equipamento>();

        return new ResultadoConsultaDto<Equipamento>
        {
            Encontrado = true,
            Registro = equipamento
        };
    }

    public async Task<ResultadoConsultaDto<Equipamento>> ObterPorNumeroSerieAsync(string numeroSerie, CancellationToken cancellationToken)
    {
        var equipamento = await _dbContext.Equipamentos.FirstOrDefaultAsync(
            item => item.NumeroSerie.ToLower() == numeroSerie.ToLower(),
            cancellationToken);

        if (equipamento == null)
            return new ResultadoConsultaDto<Equipamento>();

        return new ResultadoConsultaDto<Equipamento>
        {
            Encontrado = true,
            Registro = equipamento
        };
    }

    public async Task AdicionarAsync(Equipamento equipamento, CancellationToken cancellationToken)
    {
        await _dbContext.Equipamentos.AddAsync(equipamento, cancellationToken);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }

    public async Task AtualizarAsync(Equipamento equipamento, CancellationToken cancellationToken)
    {
        _dbContext.Equipamentos.Update(equipamento);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }

    public async Task RemoverAsync(Equipamento equipamento, CancellationToken cancellationToken)
    {
        _dbContext.Equipamentos.Remove(equipamento);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }

    private static IQueryable<Equipamento> AplicarOrdenacao(IQueryable<Equipamento> query, string ordenarPor, string direcao)
    {
        var desc = string.Equals(direcao, "desc", StringComparison.OrdinalIgnoreCase);

        return (string.IsNullOrWhiteSpace(ordenarPor) ? "nome" : ordenarPor).Trim().ToLowerInvariant() switch
        {
            "tipo" => desc ? query.OrderByDescending(item => item.Tipo) : query.OrderBy(item => item.Tipo),
            "numeroserie" => desc ? query.OrderByDescending(item => item.NumeroSerie) : query.OrderBy(item => item.NumeroSerie),
            "dataaquisicao" => desc ? query.OrderByDescending(item => item.DataAquisicao) : query.OrderBy(item => item.DataAquisicao),
            "status" => desc ? query.OrderByDescending(item => item.Status) : query.OrderBy(item => item.Status),
            _ => desc ? query.OrderByDescending(item => item.Nome) : query.OrderBy(item => item.Nome)
        };
    }
}
