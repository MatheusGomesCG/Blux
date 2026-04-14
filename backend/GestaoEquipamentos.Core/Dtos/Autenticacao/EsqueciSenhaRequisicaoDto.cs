using System.ComponentModel.DataAnnotations;

namespace GestaoEquipamentos.Core.Dtos.Autenticacao;

public class EsqueciSenhaRequisicaoDto
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;
}
