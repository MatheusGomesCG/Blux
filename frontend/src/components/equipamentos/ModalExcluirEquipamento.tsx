import Botao from "../ui/Button";
import Modal from "../ui/Modal";

interface ModalExcluirProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

export default function ModalExcluirEquipamento({ open, onClose, onConfirm, loading }: ModalExcluirProps) {
  return (
    <Modal
      open={open}
      title="Confirmar exclusao"
      description="Tem certeza que deseja excluir este equipamento? Esta acao nao pode ser desfeita."
      onClose={onClose}
      actions={
        <Botao variant="danger" onClick={onConfirm} disabled={loading}>
          {loading ? "Excluindo..." : "Excluir"}
        </Botao>
      }
    />
  );
}
