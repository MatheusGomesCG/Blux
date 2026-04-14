using GestaoEquipamentos.Core.Dtos.Autenticacao;
using GestaoEquipamentos.Core.Interfaces.Servicos;
using Microsoft.AspNetCore.Mvc;

namespace GestaoEquipamentos.Api.Controllers;

[ApiController]
[Route("api/autenticacao")]
public class AutenticacaoController(IAutenticacaoService autenticacaoService) : ControllerBase
{
    private readonly IAutenticacaoService _autenticacaoService = autenticacaoService;

    [HttpPost("login")]
    public async Task<IActionResult> LoginAsync(LoginRequisicaoDto requisicao, CancellationToken cancellationToken)
    {
        var resposta = await _autenticacaoService.LoginAsync(requisicao, cancellationToken);
        return Ok(resposta);
    }

    [HttpPost("esqueci-senha")]
    public async Task<IActionResult> EsqueciSenhaAsync(EsqueciSenhaRequisicaoDto requisicao, CancellationToken cancellationToken)
    {
        var token = await _autenticacaoService.GerarTokenRecuperacaoSenhaAsync(requisicao.Email, cancellationToken);
        return Ok(new { mensagem = "Token gerado com sucesso.", token });
    }

    [HttpPost("redefinir-senha")]
    public async Task<IActionResult> RedefinirSenhaAsync(RedefinirSenhaRequisicaoDto requisicao, CancellationToken cancellationToken)
    {
        await _autenticacaoService.RedefinirSenhaAsync(requisicao.Email, requisicao.Token, requisicao.NovaSenha, cancellationToken);
        return Ok(new { mensagem = "Senha atualizada com sucesso." });
    }
}
