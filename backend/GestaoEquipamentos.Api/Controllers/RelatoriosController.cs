using GestaoEquipamentos.Core.Interfaces.Servicos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GestaoEquipamentos.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/relatorios")]
public class RelatoriosController(IRelatorioService relatorioService) : ControllerBase
{
    private readonly IRelatorioService _relatorioService = relatorioService;

    [HttpGet]
    public async Task<IActionResult> GerarAsync(CancellationToken cancellationToken = default)
    {
        var arquivo = await _relatorioService.GerarAsync(cancellationToken);
        return File(arquivo.Conteudo, arquivo.TipoConteudo, arquivo.NomeArquivo);
    }
}
