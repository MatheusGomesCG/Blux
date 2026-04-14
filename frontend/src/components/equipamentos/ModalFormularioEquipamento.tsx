import Modal from "../ui/Modal";
import FormularioEquipamento from "./FormularioEquipamento";
import { Equipamento } from "../../types";
import { DadosFormularioEquipamento } from "../../schemas/equipamentoSchema";

interface ModalFormularioProps {
  open: boolean;
  title: string;
  initialData?: Partial<Equipamento>;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (payload: DadosFormularioEquipamento) => void;
}

export default function ModalFormularioEquipamento({
  open,
  title,
  initialData,
  loading,
  onClose,
  onSubmit
}: ModalFormularioProps) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <FormularioEquipamento dadosIniciais={initialData} loading={loading} aoEnviar={onSubmit} />
    </Modal>
  );
}
