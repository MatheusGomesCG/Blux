using System.ComponentModel.DataAnnotations;

namespace GestaoEquipamentos.Core.Dtos.Autenticacao;

public class LoginRequisicaoDto
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(6)]
    public string Senha { get; set; } = string.Empty;
}
