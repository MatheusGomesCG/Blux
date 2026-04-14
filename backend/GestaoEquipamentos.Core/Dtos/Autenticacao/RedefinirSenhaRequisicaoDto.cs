using System.ComponentModel.DataAnnotations;

namespace GestaoEquipamentos.Core.Dtos.Autenticacao;

public class RedefinirSenhaRequisicaoDto
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Token { get; set; } = string.Empty;

    [Required, MinLength(6)]
    public string NovaSenha { get; set; } = string.Empty;
}
