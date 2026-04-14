namespace GestaoEquipamentos.Core.Modelos;

public class Usuario
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string SenhaHash { get; set; } = string.Empty;
    public string SenhaSalt { get; set; } = string.Empty;
    public string TokenRecuperacaoSenha { get; set; } = string.Empty;
    public DateTime TokenRecuperacaoSenhaExpiraEm { get; set; }
}
