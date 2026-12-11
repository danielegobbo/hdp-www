export interface UnidadeDaRede {
  nome: string;
  abreviatura: string;
  slug: string;
  posicao: [number, number];
  nota?: string;
  local: string;
  resumo: string;
  encerrada?: boolean;
}

export const unidadeCentral: UnidadeDaRede = {
  nome: "Hospital Divina Providência",
  abreviatura: "HDP",
  slug: "hospital-divina-providencia",
  posicao: [-8.876395147435874, 13.268005165664476],
  local: "Bairro Golf",
  resumo: "Urgência, internamento, consultas, diagnóstico e farmácia.",
};

export const unidadesPerifericas: UnidadeDaRede[] = [
  { nome: "Centro Médico São João Calábria", abreviatura: "SJC", slug: "centro-medico-sao-joao-calabria", local: "Sub-zona 10", resumo: "Cuidados primários, vacinação, consultas, laboratório e farmácia.", posicao: [-8.860727032755117, 13.244776270329032], nota: "Laboratório e farmácia" },
  { nome: "Posto Médico Nossa Senhora da Paz", abreviatura: "NSP", slug: "posto-medico-nossa-senhora-da-paz", local: "Golf 2", resumo: "Cuidados primários, vacinação, consultas, laboratório e farmácia.", posicao: [-8.880599132795126, 13.253043275127462], nota: "Laboratório e farmácia" },
  { nome: "Posto Médico Santa Catarina", abreviatura: "SC", slug: "posto-medico-santa-catarina", local: "Palanca", resumo: "Consultas de adultos e crianças, vacinação e acompanhamento nutricional.", posicao: [-8.875285596648588, 13.277176285266185] },
  { nome: "Posto Médico Santa Teresinha", abreviatura: "ST", slug: "posto-medico-santa-terezinha", local: "Sub-zona 7", resumo: "Unidade assinalada como encerrada; confirme alternativas com o Atendimento.", posicao: [-8.87164302174692, 13.26155238429675], nota: "Encerrado por falta de recursos e pessoal", encerrada: true },
  { nome: "Centro Médico São Marcos", abreviatura: "SM", slug: "centro-medico-sao-marcos", local: "Kapolo 2, zona Sapú", resumo: "Cuidados primários, laboratório, farmácia e optometria/oftalmologia.", posicao: [-8.879338459923051, 13.29719267520468], nota: "Laboratório, farmácia e oftalmologia" },
];

export const unidadesDaRede = [unidadeCentral, ...unidadesPerifericas];

export const servicosCentrais = [
  "Ambulatórios",
  "Centro de HIV/SIDA",
  "Centro de Tuberculose",
  "Centro Nutricional de Seguimento (CNS)",
  "Laboratório de Análises",
  "Farmácia",
  "Imagiologia",
  "Consultas de Especialidade",
  "Hemoterapia",
  "Internamento de Pediatria",
  "Internamento de Medicina e Doenças Infecciosas",
  "Centro Nutricional Terapêutico (CNT)",
];

export const unidadesEncerradas = unidadesDaRede.filter((u) => u.encerrada);
export const avisoEncerramento = "Unidade assinalada como encerrada por falta de recursos e pessoal. Contacte o Atendimento para confirmar a situação e encontrar uma alternativa.";
export const mapaUnidade = (u: UnidadeDaRede) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(u.posicao.join(","));
