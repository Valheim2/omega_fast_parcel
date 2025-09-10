type Public = {
  name: string;
  code: string;
};

export function getPublicList(): Public[] {
  return [
    {
      name: "MATERNELLE",
      code: "M"
    },
    {
      name: "ELEMENTAIRE",
      code: "E"
    },
  ];
}
