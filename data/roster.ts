import type { AthleteProfile } from "@/components/AthleteCard";

export type RosterGroup = {
  id: string;
  label: string;
  athletes: AthleteProfile[];
};

export const rosterGroups: RosterGroup[] = [
  { id: "goleiros", label: "Goleiros", athletes: [] },
  { id: "defensores", label: "Defensores", athletes: [] },
  { id: "meio-campistas", label: "Meio-campistas", athletes: [] },
  { id: "atacantes", label: "Atacantes", athletes: [] },
  { id: "comissao-tecnica", label: "Comissão Técnica", athletes: [] },
];
