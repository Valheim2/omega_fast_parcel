import ImportType from "../enum/ImportType.enum";

type Import = {
  name: string;
  code: string;
};

export function getImportList(): Import[] {
  return [
    {
      name: "Agents",
      code: ImportType.AGENTS.toString()
    },
  ];
}
