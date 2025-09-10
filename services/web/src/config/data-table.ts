import { MixIcon, SquareIcon } from "@radix-ui/react-icons"

export type DataTableConfig = typeof dataTableConfig

export const dataTableConfig = {
  comparisonOperators: [
    { label: "Contient", value: "ilike" as const },
    { label: "Ne contient pas de", value: "notIlike" as const },
    { label: "Est", value: "eq" as const },
    { label: "N'est pas", value: "notEq" as const },
    { label: "Commence par", value: "startsWith" as const },
    { label: "Se termine avec", value: "endsWith" as const },
    { label: "Est vide", value: "isNull" as const },
    { label: "N'est pas vide", value: "isNotNull" as const },
  ],
  selectableOperators: [
    { label: "Est", value: "eq" as const },
    { label: "N'est pas", value: "notEq" as const },
    { label: "Est vide", value: "isNull" as const },
    { label: "N'est pas vide", value: "isNotNull" as const },
  ],
  logicalOperators: [
    {
      label: "Et",
      value: "and" as const,
      description: "Toutes les conditions doivent être remplies",
    },
    {
      label: "Ou",
      value: "or" as const,
      description: "Une condition au moins doit être remplie",
    },
  ],
  featureFlags: [
    {
      label: "Filtre avancé",
      value: "advancedFilter" as const,
      icon: MixIcon,
      tooltipTitle: "Changement du filtre avancé",
      tooltipDescription: "Une notion de constructeur de requêtes pour filtrer les lignes.",
    },
    {
      label: "Barre flottante",
      value: "floatingBar" as const,
      icon: SquareIcon,
      tooltipTitle: "Basculer la barre flottante",
      tooltipDescription: "Une barre flottante qui se colle au dessus de la table.",
    },
  ],
}