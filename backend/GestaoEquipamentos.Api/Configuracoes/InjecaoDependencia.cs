using System.Text;
using GestaoEquipamentos.Core.Configuracoes;
using GestaoEquipamentos.Core.Interfaces.Repositorios;
using GestaoEquipamentos.Core.Interfaces.Servicos;
using GestaoEquipamentos.Core.Servicos;
using GestaoEquipamentos.Data.Contexto;
using GestaoEquipamentos.Data.Repositorios;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace GestaoEquipamentos.Api.Configuracoes;

public static class InjecaoDependencia
{
    public static void AdicionarDependencias(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<ConfiguracaoAutenticacao>(configuration.GetSection("Autenticacao"));

        services.AddDbContext<AplicacaoDbContext>(options =>
            options.UseSqlite(configuration.GetConnectionString("Padrao")));

        services.AdicionarRepositorios();
        services.AdicionarServicos();
        services.AdicionarAutenticacao(configuration);
    }

    private static void AdicionarRepositorios(this IServiceCollection services)
    {
        services.AddScoped<IEquipamentoRepository, EquipamentoRepository>();
        services.AddScoped<IUsuarioRepository, UsuarioRepository>();
    }

    private static void AdicionarServicos(this IServiceCollection services)
    {
        services.AddScoped<IAutenticacaoService, AutenticacaoService>();
        services.AddScoped<IEquipamentoService, EquipamentoService>();
        services.AddScoped<IRelatorioService, RelatorioService>();
    }

    private static void AdicionarAutenticacao(this IServiceCollection services, IConfiguration configuration)
    {
        var secao = configuration.GetSection("Autenticacao");
        var chave = secao.GetValue<string>("ChaveJwt") ?? string.Empty;
        var emissor = secao.GetValue<string>("Emissor");
        var audiencia = secao.GetValue<string>("Audiencia");

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = emissor,
                    ValidAudience = audiencia,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(chave))
                };
            });

        services.AddAuthorization();
    }
}
