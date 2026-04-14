using System.Net;
using GestaoEquipamentos.Core.Excecoes;

namespace GestaoEquipamentos.Api.Middlewares;

public class TratamentoExcecaoMiddleware(RequestDelegate next, ILogger<TratamentoExcecaoMiddleware> logger)
{
    private readonly RequestDelegate _next = next;
    private readonly ILogger<TratamentoExcecaoMiddleware> _logger = logger;

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (NaoEncontradoException ex)
        {
            _logger.LogWarning(ex, "Recurso nao encontrado durante o processamento da requisicao.");
            await EscreverRespostaAsync(context, HttpStatusCode.NotFound, ex.Message);
        }
        catch (RegraNegocioException ex)
        {
            _logger.LogWarning(ex, "Regra de negocio violada durante o processamento da requisicao.");
            await EscreverRespostaAsync(context, HttpStatusCode.BadRequest, ex.Message);
        }
        catch (NaoAutorizadoException ex)
        {
            _logger.LogWarning(ex, "Acesso nao autorizado durante o processamento da requisicao.");
            await EscreverRespostaAsync(context, HttpStatusCode.Unauthorized, ex.Message);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro inesperado ao processar a requisicao.");
            await EscreverRespostaAsync(context, HttpStatusCode.InternalServerError, "Erro interno do servidor.");
        }
    }

    private static async Task EscreverRespostaAsync(HttpContext context, HttpStatusCode statusCode, string mensagem)
    {
        context.Response.StatusCode = (int)statusCode;
        context.Response.ContentType = "application/json";
        await context.Response.WriteAsJsonAsync(new { mensagem });
    }
}
