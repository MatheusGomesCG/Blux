using GestaoEquipamentos.Core.Dtos.Compartilhados;
using GestaoEquipamentos.Core.Dtos.Equipamentos;
using GestaoEquipamentos.Core.Enumeradores;
using GestaoEquipamentos.Core.Excecoes;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Interfaces.Servicos;
using GestaoEquipamentos.Core.Modelos;
using Microsoft.Extensions.Logging;

namespace GestaoEquipamentos.Core.Servicos;

public class EquipamentoService(
    IEquipamentoRepository equipamentoRepository,
    ILogger<EquipamentoService> logger) : IEquipamentoService
{
    private readonly IEquipamentoRepository _equipamentoRepository = equipamentoRepository;
    private readonly ILogger<EquipamentoService> _logger = logger;

    public async Task<ListaPaginadaDto<EquipamentoDto>> BuscarAsync(FiltroEquipamentoDto filtro, CancellationToken cancellationToken)
    {
        var pagina = Math.Max(1, filtro.Pagina);
        var tamanhoPagina = Math.Clamp(filtro.TamanhoPagina, 1, 50);

        filtro.Pagina = pagina;
        filtro.TamanhoPagina = tamanhoPagina;

        _logger.LogInformation(
            "Consultando equipamentos. Pagina {Pagina}, tamanho {TamanhoPagina}, busca {Busca}, status {Status}, ordenacao {OrdenarPor}, direcao {Direcao}.",
            pagina,
            tamanhoPagina,
            filtro.TermoBusca,
            filtro.Status,
            filtro.OrdenarPor,
            filtro.Direcao);

        var resultadoBusca = await _equipamentoRepository.BuscarAsync(filtro, cancellationToken);

        return new ListaPaginadaDto<EquipamentoDto>
        {
            Pagina = pagina,
            TamanhoPagina = tamanhoPagina,
            TotalItens = resultadoBusca.TotalItens,
            TotalPaginas = (int)Math.Ceiling(resultadoBusca.TotalItens / (double)tamanhoPagina),
            Itens = resultadoBusca.Itens.Select(MapearDto).ToArray()
        };
    }

    public async Task<IReadOnlyList<EquipamentoDto>> ListarAsync(CancellationToken cancellationToken)
    {
        var itens = await _equipamentoRepository.ListarAsync(cancellationToken);
        _logger.LogInformation("Listagem completa de equipamentos gerada com {Quantidade} registro(s).", itens.Count);
        return itens.Select(MapearDto).ToArray();
    }

    public async Task<EquipamentoDto> ObterPorIdAsync(int id, CancellationToken cancellationToken)
    {
        var resultadoEquipamento = await _equipamentoRepository.ObterPorIdAsync(id, cancellationToken);
        if (!resultadoEquipamento.Encontrado)
            throw new NaoEncontradoException("Equipamento nao encontrado.");

        return MapearDto(resultadoEquipamento.Registro);
    }

    public async Task<EquipamentoDto> CadastrarAsync(SalvarEquipamentoDto dto, CancellationToken cancellationToken)
    {
        var status = Validar(dto);
        var numeroSerie = dto.NumeroSerie.Trim();

        var resultadoExistente = await _equipamentoRepository.ObterPorNumeroSerieAsync(numeroSerie, cancellationToken);
        if (resultadoExistente.Encontrado)
            throw new RegraNegocioException("Numero de serie ja cadastrado.");

        var equipamento = new Equipamento
        {
            Nome = dto.Nome.Trim(),
            Tipo = dto.Tipo.Trim(),
            NumeroSerie = numeroSerie,
            DataAquisicao = dto.DataAquisicao.Date,
            Status = status
        };

        await _equipamentoRepository.AdicionarAsync(equipamento, cancellationToken);
        _logger.LogInformation("Equipamento cadastrado com sucesso. Id {Id}, numero de serie {NumeroSerie}.", equipamento.Id, equipamento.NumeroSerie);
        return MapearDto(equipamento);
    }

    public async Task<EquipamentoDto> AtualizarAsync(int id, SalvarEquipamentoDto dto, CancellationToken cancellationToken)
    {
        var resultadoEquipamento = await _equipamentoRepository.ObterPorIdAsync(id, cancellationToken);
        if (!resultadoEquipamento.Encontrado)
            throw new NaoEncontradoException("Equipamento nao encontrado.");

        var equipamento = resultadoEquipamento.Registro;

        var status = Validar(dto);
        var numeroSerie = dto.NumeroSerie.Trim();

        var resultadoExistente = await _equipamentoRepository.ObterPorNumeroSerieAsync(numeroSerie, cancellationToken);
        if (resultadoExistente.Encontrado && resultadoExistente.Registro.Id != id)
            throw new RegraNegocioException("Numero de serie ja cadastrado.");

        equipamento.Nome = dto.Nome.Trim();
        equipamento.Tipo = dto.Tipo.Trim();
        equipamento.NumeroSerie = numeroSerie;
        equipamento.DataAquisicao = dto.DataAquisicao.Date;
        equipamento.Status = status;

        await _equipamentoRepository.AtualizarAsync(equipamento, cancellationToken);
        _logger.LogInformation("Equipamento atualizado com sucesso. Id {Id}, numero de serie {NumeroSerie}.", equipamento.Id, equipamento.NumeroSerie);
        return MapearDto(equipamento);
    }

    public async Task RemoverAsync(int id, CancellationToken cancellationToken)
    {
        var resultadoEquipamento = await _equipamentoRepository.ObterPorIdAsync(id, cancellationToken);
        if (!resultadoEquipamento.Encontrado)
            throw new NaoEncontradoException("Equipamento nao encontrado.");

        await _equipamentoRepository.RemoverAsync(resultadoEquipamento.Registro, cancellationToken);
        _logger.LogInformation("Equipamento removido com sucesso. Id {Id}, numero de serie {NumeroSerie}.", resultadoEquipamento.Registro.Id, resultadoEquipamento.Registro.NumeroSerie);
    }

    private static StatusEquipamento Validar(SalvarEquipamentoDto dto)
    {
        if (!Enum.TryParse<StatusEquipamento>(dto.Status, true, out var status))
            throw new RegraNegocioException("Status invalido.");

        if (dto.DataAquisicao.Date > DateTime.Today)
            throw new RegraNegocioException("Data de aquisicao nao pode ser futura.");

        return status;
    }

    private static EquipamentoDto MapearDto(Equipamento equipamento)
    {
        return new EquipamentoDto
        {
            Id = equipamento.Id,
            Nome = equipamento.Nome,
            Tipo = equipamento.Tipo,
            NumeroSerie = equipamento.NumeroSerie,
            DataAquisicao = equipamento.DataAquisicao,
            Status = equipamento.Status.ToString()
        };
    }
}
