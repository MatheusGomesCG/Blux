using GestaoEquipamentos.Core.Modelos;
using Microsoft.EntityFrameworkCore;

namespace GestaoEquipamentos.Data.Contexto;

public class AplicacaoDbContext(DbContextOptions<AplicacaoDbContext> options) : DbContext(options)
{
    public DbSet<Equipamento> Equipamentos => Set<Equipamento>();
    public DbSet<Usuario> Usuarios => Set<Usuario>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AplicacaoDbContext).Assembly);
    }
}
