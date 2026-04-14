namespace GestaoEquipamentos.Core.Dtos.Autenticacao;

public class LoginRespostaDto
{
    public string Token { get; set; } = string.Empty;
    public DateTime ExpiraEm { get; set; }
    public string Email { get; set; } = string.Empty;
}
