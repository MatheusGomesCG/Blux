using System.Globalization;
using GestaoEquipamentos.Api.Configuracoes;
using GestaoEquipamentos.Api.Middlewares;
using GestaoEquipamentos.Data.Contexto;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;

var cultura = new CultureInfo("pt-BR");
CultureInfo.DefaultThreadCurrentCulture = cultura;
CultureInfo.DefaultThreadCurrentUICulture = cultura;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "GestaoEquipamentos API",
        Version = "v1",
        Description = "API para autenticacao, gestao de equipamentos e geracao de relatorios."
    });

    var esquemaSeguranca = new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Description = "Informe o token JWT no formato: Bearer {token}",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        Reference = new OpenApiReference
        {
            Type = ReferenceType.SecurityScheme,
            Id = "Bearer"
        }
    };

    options.AddSecurityDefinition("Bearer", esquemaSeguranca);
    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        { esquemaSeguranca, Array.Empty<string>() }
    });
});
builder.Services.AddHttpContextAccessor();
builder.Services.AdicionarDependencias(builder.Configuration);

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        var origens = builder.Configuration.GetSection("Cors:Origens").Get<string[]>() ?? [];
        policy.WithOrigins(origens).AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AplicacaoDbContext>();
    await dbContext.Database.EnsureCreatedAsync();
    await DadosIniciais.GarantirCargaInicialAsync(dbContext);
}

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("frontend");
app.UseMiddleware<TratamentoExcecaoMiddleware>();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
