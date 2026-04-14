using GestaoEquipamentos.Core.Dtos.Equipamentos;
using GestaoEquipamentos.Core.Interfaces.Servicos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GestaoEquipamentos.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/equipamentos")]
public class EquipamentosController(IEquipamentoService equipamentoService) : ControllerBase
{
    private readonly IEquipamentoService _equipamentoService = equipamentoService;

    [HttpGet("lista")]
    public async Task<IActionResult> ListarAsync(CancellationToken cancellationToken)
    {
        var resposta = await _equipamentoService.ListarAsync(cancellationToken);
        return Ok(resposta);
    }

    [HttpGet]
    public async Task<IActionResult> BuscarAsync(
        int pagina = 1,
        int tamanhoPagina = 10,
        string termoBusca = "",
        string ordenarPor = "",
        string direcao = "",
        string status = "",
        CancellationToken cancellationToken = default)
    {
        var filtro = new FiltroEquipamentoDto
        {
            Pagina = pagina,
            TamanhoPagina = tamanhoPagina,
            TermoBusca = termoBusca,
            OrdenarPor = ordenarPor,
            Direcao = direcao,
            Status = status
        };

        var resposta = await _equipamentoService.BuscarAsync(filtro, cancellationToken);
        return Ok(resposta);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorIdAsync(int id, CancellationToken cancellationToken)
    {
        var resposta = await _equipamentoService.ObterPorIdAsync(id, cancellationToken);
        return Ok(resposta);
    }

    [HttpPost]
    public async Task<IActionResult> CadastrarAsync(SalvarEquipamentoDto dto, CancellationToken cancellationToken)
    {
        var resposta = await _equipamentoService.CadastrarAsync(dto, cancellationToken);
        return Created($"/api/equipamentos/{resposta.Id}", resposta);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> AtualizarAsync(int id, SalvarEquipamentoDto dto, CancellationToken cancellationToken)
    {
        var resposta = await _equipamentoService.AtualizarAsync(id, dto, cancellationToken);
        return Ok(resposta);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoverAsync(int id, CancellationToken cancellationToken)
    {
        await _equipamentoService.RemoverAsync(id, cancellationToken);
        return NoContent();
    }
}
