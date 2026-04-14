using System.Security.Cryptography;
using System.Text;
using GestaoEquipamentos.Core.Dtos.Compartilhados;

namespace GestaoEquipamentos.Core.Utilitarios;

public static class CriptografiaSenha
{
    public static SenhaCriptografadaDto GerarHash(string senha)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(
            Encoding.UTF8.GetBytes(senha),
            salt,
            100_000,
            HashAlgorithmName.SHA256,
            32);

        return new SenhaCriptografadaDto
        {
            Hash = Convert.ToBase64String(hash),
            Salt = Convert.ToBase64String(salt)
        };
    }

    public static bool Validar(string senha, string hash, string salt)
    {
        var hashCalculado = Rfc2898DeriveBytes.Pbkdf2(
            Encoding.UTF8.GetBytes(senha),
            Convert.FromBase64String(salt),
            100_000,
            HashAlgorithmName.SHA256,
            32);

        return CryptographicOperations.FixedTimeEquals(hashCalculado, Convert.FromBase64String(hash));
    }
}
