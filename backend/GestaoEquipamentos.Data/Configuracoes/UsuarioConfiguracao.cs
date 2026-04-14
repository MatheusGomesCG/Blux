using GestaoEquipamentos.Core.Modelos;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GestaoEquipamentos.Data.Configuracoes;

public class UsuarioConfiguracao : IEntityTypeConfiguration<Usuario>
{
    public void Configure(EntityTypeBuilder<Usuario> builder)
    {
        builder.ToTable("Usuarios");

        builder.HasKey(item => item.Id);

        builder.Property(item => item.Email)
            .HasMaxLength(160)
            .IsRequired();

        builder.Property(item => item.SenhaHash)
            .IsRequired();

        builder.Property(item => item.SenhaSalt)
            .IsRequired();

        builder.HasIndex(item => item.Email).IsUnique();
    }
}
