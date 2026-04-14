using GestaoEquipamentos.Core.Modelos;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GestaoEquipamentos.Data.Configuracoes;

public class EquipamentoConfiguracao : IEntityTypeConfiguration<Equipamento>
{
    public void Configure(EntityTypeBuilder<Equipamento> builder)
    {
        builder.ToTable("Equipamentos");

        builder.HasKey(item => item.Id);

        builder.Property(item => item.Nome)
            .HasMaxLength(120)
            .IsRequired();

        builder.Property(item => item.Tipo)
            .HasMaxLength(120)
            .IsRequired();

        builder.Property(item => item.NumeroSerie)
            .HasMaxLength(60)
            .IsRequired();

        builder.Property(item => item.DataAquisicao)
            .IsRequired();

        builder.Property(item => item.Status)
            .HasConversion<string>()
            .HasMaxLength(20)
            .IsRequired();

        builder.HasIndex(item => item.NumeroSerie).IsUnique();
    }
}
