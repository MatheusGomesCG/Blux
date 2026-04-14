using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using GestaoEquipamentos.Core.Configuracoes;
using GestaoEquipamentos.Core.Dtos.Autenticacao;
using GestaoEquipamentos.Core.Excecoes;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Interfaces.Servicos;
using GestaoEquipamentos.Core.Utilitarios;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace GestaoEquipamentos.Core.Servicos;

public class AutenticacaoService(
    IUsuarioRepository usuarioRepository,
    IOptions<ConfiguracaoAutenticacao> configuracao,
    ILogger<AutenticacaoService> logger) : IAutenticacaoService
{
    private readonly IUsuarioRepository _usuarioRepository = usuarioRepository;
    private readonly ConfiguracaoAutenticacao _configuracao = configuracao.Value;
    private readonly ILogger<AutenticacaoService> _logger = logger;

    public async Task<LoginRespostaDto> LoginAsync(LoginRequisicaoDto requisicao, CancellationToken cancellationToken)
    {
        var email = requisicao.Email.Trim().ToLowerInvariant();
        var resultadoUsuario = await _usuarioRepository.ObterPorEmailAsync(email, cancellationToken);

        if (!resultadoUsuario.Encontrado || !CriptografiaSenha.Validar(requisicao.Senha, resultadoUsuario.Registro.SenhaHash, resultadoUsuario.Registro.SenhaSalt))
        {
            _logger.LogWarning("Tentativa de login invalida para o email {Email}.", email);
            throw new NaoAutorizadoException("Credenciais invalidas.");
        }

        var usuario = resultadoUsuario.Registro;

        var expiraEm = DateTime.UtcNow.AddMinutes(_configuracao.DuracaoTokenMinutos);
        _logger.LogInformation("Login realizado com sucesso para o email {Email}.", email);

        return new LoginRespostaDto
        {
            Email = usuario.Email,
            ExpiraEm = expiraEm,
            Token = GerarJwt(usuario.Email, expiraEm)
        };
    }

    public async Task<string> GerarTokenRecuperacaoSenhaAsync(string email, CancellationToken cancellationToken)
    {
        var emailNormalizado = email.Trim().ToLowerInvariant();
        var resultadoUsuario = await _usuarioRepository.ObterPorEmailAsync(emailNormalizado, cancellationToken);
        if (!resultadoUsuario.Encontrado)
            throw new NaoEncontradoException("Usuario nao encontrado.");

        var usuario = resultadoUsuario.Registro;

        var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray()).TrimEnd('=');
        usuario.TokenRecuperacaoSenha = token;
        usuario.TokenRecuperacaoSenhaExpiraEm = DateTime.UtcNow.AddMinutes(_configuracao.DuracaoTokenRecuperacaoMinutos);

        await _usuarioRepository.AtualizarAsync(usuario, cancellationToken);
        _logger.LogInformation("Token de recuperacao de senha gerado para o email {Email}.", emailNormalizado);
        return token;
    }

    public async Task RedefinirSenhaAsync(string email, string token, string novaSenha, CancellationToken cancellationToken)
    {
        var emailNormalizado = email.Trim().ToLowerInvariant();
        var resultadoUsuario = await _usuarioRepository.ObterPorEmailAsync(emailNormalizado, cancellationToken);
        if (!resultadoUsuario.Encontrado)
            throw new NaoEncontradoException("Usuario nao encontrado.");

        var usuario = resultadoUsuario.Registro;

        if (string.IsNullOrWhiteSpace(usuario.TokenRecuperacaoSenha) || usuario.TokenRecuperacaoSenha != token)
            throw new RegraNegocioException("Token invalido.");

        if (usuario.TokenRecuperacaoSenhaExpiraEm < DateTime.UtcNow)
            throw new RegraNegocioException("Token expirado.");

        var senhaCriptografada = CriptografiaSenha.GerarHash(novaSenha);
        usuario.SenhaHash = senhaCriptografada.Hash;
        usuario.SenhaSalt = senhaCriptografada.Salt;
        usuario.TokenRecuperacaoSenha = string.Empty;
        usuario.TokenRecuperacaoSenhaExpiraEm = DateTime.MinValue;

        await _usuarioRepository.AtualizarAsync(usuario, cancellationToken);
        _logger.LogInformation("Senha redefinida com sucesso para o email {Email}.", emailNormalizado);
    }

    private string GerarJwt(string email, DateTime expiraEm)
    {
        var chave = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuracao.ChaveJwt));
        var credenciais = new SigningCredentials(chave, SecurityAlgorithms.HmacSha256);

        var claims = new List<Claim>
        {
            new(JwtRegisteredClaimNames.Sub, email),
            new(JwtRegisteredClaimNames.Email, email)
        };

        var token = new JwtSecurityToken(
            issuer: _configuracao.Emissor,
            audience: _configuracao.Audiencia,
            claims: claims,
            expires: expiraEm,
            signingCredentials: credenciais);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
