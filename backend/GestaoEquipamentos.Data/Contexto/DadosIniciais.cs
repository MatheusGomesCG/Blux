using GestaoEquipamentos.Core.Enumeradores;
using GestaoEquipamentos.Core.Modelos;
using GestaoEquipamentos.Core.Utilitarios;
using Microsoft.EntityFrameworkCore;

namespace GestaoEquipamentos.Data.Contexto;

public static class DadosIniciais
{
    public static async Task GarantirCargaInicialAsync(AplicacaoDbContext dbContext, CancellationToken cancellationToken = default)
    {
        if (!await dbContext.Usuarios.AnyAsync(cancellationToken))
        {
            var senhaCriptografada = CriptografiaSenha.GerarHash("admin123");

            dbContext.Usuarios.Add(new Usuario
            {
                Email = "admin@equipmanager.com",
                SenhaHash = senhaCriptografada.Hash,
                SenhaSalt = senhaCriptografada.Salt
            });
        }

        if (!await dbContext.Equipamentos.AnyAsync(cancellationToken))
        {
            await dbContext.Equipamentos.AddRangeAsync(new[]
            {
                new Equipamento { Nome = "Furadeira Industrial", Tipo = "Ferramenta Eletrica", NumeroSerie = "FI-2024-001", DataAquisicao = new DateTime(2024, 3, 14), Status = StatusEquipamento.Ativo },
                new Equipamento { Nome = "Compressor de Ar", Tipo = "Pneumatico", NumeroSerie = "CA-2023-042", DataAquisicao = new DateTime(2023, 8, 19), Status = StatusEquipamento.Ativo },
                new Equipamento { Nome = "Torno Mecanico CNC", Tipo = "Maquina Operatriz", NumeroSerie = "TM-2022-018", DataAquisicao = new DateTime(2022, 1, 9), Status = StatusEquipamento.Manutencao },
                new Equipamento { Nome = "Empilhadeira Eletrica", Tipo = "Veiculo Industrial", NumeroSerie = "EE-2024-007", DataAquisicao = new DateTime(2024, 5, 31), Status = StatusEquipamento.Ativo },
                new Equipamento { Nome = "Serra Circular", Tipo = "Ferramenta Eletrica", NumeroSerie = "SC-2021-033", DataAquisicao = new DateTime(2021, 11, 24), Status = StatusEquipamento.Inativo },
                new Equipamento { Nome = "Soldadora MIG", Tipo = "Soldagem", NumeroSerie = "SM-2023-009", DataAquisicao = new DateTime(2023, 4, 11), Status = StatusEquipamento.Ativo },
                new Equipamento { Nome = "Gerador Diesel 50kVA", Tipo = "Gerador", NumeroSerie = "GD-2020-005", DataAquisicao = new DateTime(2020, 7, 29), Status = StatusEquipamento.Manutencao },
                new Equipamento { Nome = "Prensa Hidraulica", Tipo = "Maquina Operatriz", NumeroSerie = "PH-2024-002", DataAquisicao = new DateTime(2024, 1, 17), Status = StatusEquipamento.Ativo },
                new Equipamento { Nome = "Paleteira Manual", Tipo = "Veiculo Industrial", NumeroSerie = "PM-2019-021", DataAquisicao = new DateTime(2019, 5, 7), Status = StatusEquipamento.Inativo },
                new Equipamento { Nome = "Retifica Plana", Tipo = "Maquina Operatriz", NumeroSerie = "RP-2023-014", DataAquisicao = new DateTime(2023, 10, 4), Status = StatusEquipamento.Ativo }
            }, cancellationToken);
        }

        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
