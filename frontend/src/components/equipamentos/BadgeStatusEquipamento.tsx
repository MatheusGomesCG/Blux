import Badge from "../ui/Badge";
import { StatusEquipamento } from "../../types";

function statusTone(status: StatusEquipamento) {
  if (status === "Inativo") return "red";
  if (status === "Manutencao") return "orange";
  return "green";
}

export default function BadgeStatusEquipamento({ status }: { status: StatusEquipamento }) {
  return <Badge tone={statusTone(status)}>{status}</Badge>;
}
