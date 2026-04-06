export type CitationKind =
  | "book"
  | "chapter"
  | "article"
  | "web"
  | "thesis"
  | "conference";

export type CitationForm = {
  kind: CitationKind;
  authors: string;
  corporateAuthor: string;
  title: string;
  subtitle: string;
  containerAuthors: string;
  containerTitle: string;
  edition: string;
  place: string;
  publisher: string;
  year: string;
  volume: string;
  issue: string;
  pages: string;
  isbn: string;
  issn: string;
  doi: string;
  url: string;
  accessedOn: string;
  updatedOn: string;
  thesisType: string;
  institution: string;
  faculty: string;
  conferencePlace: string;
  conferenceDate: string;
  note: string;
};

export type CitationFieldName = keyof CitationForm;

export type FieldSpec = {
  name: Exclude<CitationFieldName, "kind">;
  label: string;
  placeholder: string;
  kind?: "text" | "textarea" | "date";
  rows?: number;
  hint?: string;
};

export const citationKinds: Array<{
  value: CitationKind;
  label: string;
  description: string;
}> = [
  {
    value: "book",
    label: "Kniha",
    description: "Monografie, e-kniha nebo samostatná publikace.",
  },
  {
    value: "chapter",
    label: "Kapitola",
    description: "Kapitola nebo příspěvek v edičním svazku.",
  },
  {
    value: "article",
    label: "Článek",
    description: "Článek v periodiku, časopise nebo odborném magazínu.",
  },
  {
    value: "web",
    label: "Web",
    description: "Webová stránka nebo jiný online zdroj.",
  },
  {
    value: "thesis",
    label: "Práce",
    description: "Diplomka, bakalářka, disertace nebo jiná závěrečná práce.",
  },
  {
    value: "conference",
    label: "Konference",
    description: "Příspěvek nebo sborník z konference.",
  },
];

const today = new Date().toISOString().slice(0, 10);

export const blankCitationForm = (kind: CitationKind = "book"): CitationForm => ({
  kind,
  authors: "",
  corporateAuthor: "",
  title: "",
  subtitle: "",
  containerAuthors: "",
  containerTitle: "",
  edition: "",
  place: "",
  publisher: "",
  year: "",
  volume: "",
  issue: "",
  pages: "",
  isbn: "",
  issn: "",
  doi: "",
  url: "",
  accessedOn: today,
  updatedOn: "",
  thesisType: "",
  institution: "",
  faculty: "",
  conferencePlace: "",
  conferenceDate: "",
  note: "",
});

export const citationSamples: Record<CitationKind, CitationForm> = {
  book: {
    ...blankCitationForm("book"),
    authors: "Jan Novák",
    title: "Architektura citací",
    subtitle: "Praktický průvodce ISO 690",
    edition: "2. vyd.",
    place: "Praha",
    publisher: "Orion",
    year: "2024",
    pages: "320",
    isbn: "978-80-123-4567-8",
  },
  chapter: {
    ...blankCitationForm("chapter"),
    authors: "Petra Malá",
    title: "Když citace zrychlují psaní",
    containerAuthors: "Eva Dvořáková (ed.)",
    containerTitle: "Metody akademického psaní",
    edition: "1. vyd.",
    place: "Brno",
    publisher: "Masarykova univerzita",
    year: "2025",
    pages: "45–60",
    isbn: "978-80-210-9999-1",
  },
  article: {
    ...blankCitationForm("article"),
    authors: "Tomáš Král",
    title: "Měřitelné dopady konzistentního citování",
    containerTitle: "Časopis pro informační vědu",
    year: "2025",
    volume: "18",
    issue: "3",
    pages: "12–28",
    issn: "1804-1122",
    doi: "10.1234/civ.2025.18.3.12",
  },
  web: {
    ...blankCitationForm("web"),
    corporateAuthor: "Národní knihovna České republiky",
    title: "Citace a odkazy",
    year: "2026",
    updatedOn: "2026-02-14",
    url: "https://example.com/citace",
  },
  thesis: {
    ...blankCitationForm("thesis"),
    authors: "Lucie Králová",
    title: "Automatizace bibliografických záznamů",
    thesisType: "Diplomová práce",
    institution: "Univerzita Karlova",
    faculty: "Filozofická fakulta",
    year: "2023",
    pages: "98",
    url: "https://example.com/thesis",
  },
  conference: {
    ...blankCitationForm("conference"),
    authors: "Ondřej Svoboda",
    title: "Modelování citačních toků v akademickém prostředí",
    containerAuthors: "J. Dvořák, M. Hruška (eds.)",
    containerTitle: "Proceedings of the Citation Summit 2025",
    conferencePlace: "Brno",
    conferenceDate: "2025-06-14",
    place: "Brno",
    publisher: "VUT v Brně",
    year: "2025",
    pages: "101–110",
    isbn: "978-80-214-7777-3",
  },
};

export const citationFieldGroups: Record<CitationKind, FieldSpec[][]> = {
  book: [
    [
      {
        name: "authors",
        label: "Autoři",
        kind: "textarea",
        rows: 3,
        placeholder: "Jan Novák\nPetra Nováková",
        hint: "Každého autora na nový řádek. 6 a více autorů → první + et al.",
      },
      {
        name: "corporateAuthor",
        label: "Instituce / korporátní autor",
        placeholder: "Národní knihovna České republiky",
        hint: "Pokud je autorem organizace, vyplň sem a nech Autory prázdné.",
      },
    ],
    [
      {
        name: "title",
        label: "Název",
        placeholder: "Architektura citací",
      },
      {
        name: "subtitle",
        label: "Podnázev",
        placeholder: "Praktický průvodce ISO 690",
      },
    ],
    [
      {
        name: "edition",
        label: "Vydání",
        placeholder: "2. vyd.",
      },
      {
        name: "place",
        label: "Místo vydání",
        placeholder: "Praha",
      },
      {
        name: "publisher",
        label: "Nakladatel",
        placeholder: "Orion",
      },
      {
        name: "year",
        label: "Rok",
        placeholder: "2024",
      },
    ],
    [
      {
        name: "pages",
        label: "Počet stran",
        placeholder: "320",
        hint: "Celkový rozsah knihy v počtu stran.",
      },
      {
        name: "isbn",
        label: "ISBN",
        placeholder: "978-80-123-4567-8",
      },
    ],
    [
      {
        name: "url",
        label: "URL",
        placeholder: "https://example.com/kniha",
        hint: "Vyplň pouze u e-knih dostupných online.",
      },
      {
        name: "doi",
        label: "DOI",
        placeholder: "10.1234/example.2024.01",
      },
      {
        name: "accessedOn",
        label: "Datum citování",
        kind: "date",
        placeholder: "",
        hint: "Povinné u online zdrojů.",
      },
    ],
  ],

  chapter: [
    [
      {
        name: "authors",
        label: "Autoři kapitoly",
        kind: "textarea",
        rows: 3,
        placeholder: "Petra Malá",
        hint: "Každého autora na nový řádek.",
      },
    ],
    [
      {
        name: "title",
        label: "Název kapitoly",
        placeholder: "Když citace zrychlují psaní",
      },
    ],
    [
      {
        name: "containerAuthors",
        label: "Editor(ři) knihy",
        placeholder: "Eva Dvořáková (ed.)",
      },
      {
        name: "containerTitle",
        label: "Název knihy",
        placeholder: "Metody akademického psaní",
      },
    ],
    [
      {
        name: "edition",
        label: "Vydání",
        placeholder: "1. vyd.",
      },
      {
        name: "place",
        label: "Místo vydání",
        placeholder: "Brno",
      },
      {
        name: "publisher",
        label: "Nakladatel",
        placeholder: "Masarykova univerzita",
      },
      {
        name: "year",
        label: "Rok",
        placeholder: "2025",
      },
      {
        name: "pages",
        label: "Strany kapitoly",
        placeholder: "45–60",
      },
    ],
    [
      {
        name: "isbn",
        label: "ISBN",
        placeholder: "978-80-210-9999-1",
      },
      {
        name: "doi",
        label: "DOI",
        placeholder: "10.1234/chapter.2025.45",
      },
      {
        name: "url",
        label: "URL",
        placeholder: "https://example.com/kapitola",
      },
      {
        name: "accessedOn",
        label: "Datum citování",
        kind: "date",
        placeholder: "",
      },
    ],
  ],

  article: [
    [
      {
        name: "authors",
        label: "Autoři článku",
        kind: "textarea",
        rows: 3,
        placeholder: "Tomáš Král",
        hint: "Každého autora na nový řádek.",
      },
    ],
    [
      {
        name: "title",
        label: "Název článku",
        placeholder: "Měřitelné dopady konzistentního citování",
      },
      {
        name: "containerTitle",
        label: "Název časopisu",
        placeholder: "Časopis pro informační vědu",
      },
    ],
    [
      {
        name: "year",
        label: "Rok",
        placeholder: "2025",
      },
      {
        name: "volume",
        label: "Ročník",
        placeholder: "18",
      },
      {
        name: "issue",
        label: "Číslo",
        placeholder: "3",
      },
      {
        name: "pages",
        label: "Strany",
        placeholder: "12–28",
      },
    ],
    [
      {
        name: "issn",
        label: "ISSN",
        placeholder: "1804-1122",
      },
      {
        name: "doi",
        label: "DOI",
        placeholder: "10.1234/civ.2025.18.3.12",
      },
      {
        name: "url",
        label: "URL",
        placeholder: "https://example.com/clanek",
      },
      {
        name: "accessedOn",
        label: "Datum citování",
        kind: "date",
        placeholder: "",
      },
    ],
  ],

  web: [
    [
      {
        name: "authors",
        label: "Autor",
        kind: "textarea",
        rows: 2,
        placeholder: "Jan Novák",
        hint: "Každého autora na nový řádek.",
      },
      {
        name: "corporateAuthor",
        label: "Instituce / organizace",
        placeholder: "Národní knihovna České republiky",
        hint: "Pokud je autorem organizace, vyplň sem a nech Autor prázdný.",
      },
    ],
    [
      {
        name: "title",
        label: "Název stránky",
        placeholder: "Citace a odkazy",
      },
    ],
    [
      {
        name: "year",
        label: "Rok publikace",
        placeholder: "2026",
      },
      {
        name: "updatedOn",
        label: "Datum aktualizace",
        kind: "date",
        placeholder: "",
        hint: "Pokud je na stránce datum poslední aktualizace.",
      },
    ],
    [
      {
        name: "url",
        label: "URL",
        placeholder: "https://example.com/citace",
      },
      {
        name: "doi",
        label: "DOI",
        placeholder: "10.1234/web.2026.01",
        hint: "Pokud má zdroj DOI, uveď místo URL.",
      },
      {
        name: "accessedOn",
        label: "Datum citování",
        kind: "date",
        placeholder: "",
        hint: "Povinné u online zdrojů.",
      },
    ],
  ],

  thesis: [
    [
      {
        name: "authors",
        label: "Autor práce",
        kind: "textarea",
        rows: 2,
        placeholder: "Lucie Králová",
      },
    ],
    [
      {
        name: "title",
        label: "Název práce",
        placeholder: "Automatizace bibliografických záznamů",
      },
      {
        name: "thesisType",
        label: "Typ práce",
        placeholder: "Diplomová práce",
      },
    ],
    [
      {
        name: "institution",
        label: "Instituce",
        placeholder: "Univerzita Karlova",
      },
      {
        name: "faculty",
        label: "Fakulta / pracoviště",
        placeholder: "Filozofická fakulta",
      },
      {
        name: "year",
        label: "Rok",
        placeholder: "2023",
      },
      {
        name: "pages",
        label: "Počet stran",
        placeholder: "98",
      },
    ],
    [
      {
        name: "url",
        label: "URL",
        placeholder: "https://example.com/thesis",
      },
      {
        name: "accessedOn",
        label: "Datum citování",
        kind: "date",
        placeholder: "",
      },
    ],
  ],

  conference: [
    [
      {
        name: "authors",
        label: "Autoři příspěvku",
        kind: "textarea",
        rows: 3,
        placeholder: "Ondřej Svoboda",
        hint: "Každého autora na nový řádek.",
      },
    ],
    [
      {
        name: "title",
        label: "Název příspěvku",
        placeholder: "Modelování citačních toků v akademickém prostředí",
      },
    ],
    [
      {
        name: "containerAuthors",
        label: "Editoři sborníku",
        placeholder: "J. Dvořák, M. Hruška (eds.)",
      },
      {
        name: "containerTitle",
        label: "Název sborníku",
        placeholder: "Proceedings of the Citation Summit 2025",
      },
    ],
    [
      {
        name: "conferencePlace",
        label: "Místo konference",
        placeholder: "Brno",
      },
      {
        name: "conferenceDate",
        label: "Datum konference",
        placeholder: "2025-06-14",
      },
    ],
    [
      {
        name: "place",
        label: "Místo vydání sborníku",
        placeholder: "Brno",
      },
      {
        name: "publisher",
        label: "Vydavatel",
        placeholder: "VUT v Brně",
      },
      {
        name: "year",
        label: "Rok",
        placeholder: "2025",
      },
      {
        name: "pages",
        label: "Strany příspěvku",
        placeholder: "101–110",
      },
    ],
    [
      {
        name: "isbn",
        label: "ISBN",
        placeholder: "978-80-214-7777-3",
      },
      {
        name: "doi",
        label: "DOI",
        placeholder: "10.1234/conf.2025.101",
      },
      {
        name: "url",
        label: "URL",
        placeholder: "https://example.com/proceedings",
      },
      {
        name: "accessedOn",
        label: "Datum citování",
        kind: "date",
        placeholder: "",
      },
    ],
  ],
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const squash = (s: string) => s.trim().replace(/\s+/g, " ");

const stripTail = (s: string) => s.replace(/[.\s]+$/u, "").trim();

const initials = (given: string) =>
  given
    .split(/[\s-]+/u)
    .filter(Boolean)
    .map((p) => `${p[0]!.toUpperCase()}.`)
    .join(" ");

/** PŘÍJMENÍ, J. */
const formatPersonalName = (raw: string): string => {
  const s = squash(raw);
  if (!s) return "";

  if (s.includes(",")) {
    const [surname = "", given = ""] = s.split(",", 2);
    const gi = initials(given);
    return gi
      ? `${surname.trim().toUpperCase()}, ${gi}`
      : surname.trim().toUpperCase();
  }

  const parts = s.split(/\s+/u);
  if (parts.length === 1) return parts[0]!.toUpperCase();

  const surname = parts.at(-1) ?? "";
  const given = parts.slice(0, -1).join(" ");
  const gi = initials(given);
  return gi ? `${surname.toUpperCase()}, ${gi}` : surname.toUpperCase();
};

/**
 * ČSN ISO 690:2022 — až 5 autorů se vypíše, 6 a více → první + et al.
 */
const formatAuthors = (authors: string, corporateAuthor: string): string => {
  const corp = squash(corporateAuthor);
  if (corp) return corp;

  const people = authors
    .split(/\r?\n/u)
    .map(squash)
    .filter(Boolean)
    .map(formatPersonalName);

  if (people.length === 0) return "";
  if (people.length >= 6) return `${people[0]} et al.`;
  return people.join("; ");
};

const formatTitle = (form: CitationForm): string =>
  [squash(form.title), squash(form.subtitle)].filter(Boolean).join(": ");

const formatPlacePublisherYear = (
  place: string,
  publisher: string,
  year: string,
): string => {
  const p = squash(place);
  const pub = squash(publisher);
  const y = squash(year);

  let base = "";
  if (p && pub) base = `${p}: ${pub}`;
  else if (p || pub) base = p || pub;

  return y ? (base ? `${base}, ${y}` : y) : base;
};

const formatVolumeIssuePages = (
  year: string,
  volume: string,
  issue: string,
  pages: string,
): string => {
  const parts: string[] = [];

  if (squash(year)) parts.push(squash(year));

  if (squash(volume) && squash(issue)) {
    parts.push(`roč. ${squash(volume)}, č. ${squash(issue)}`);
  } else if (squash(volume)) {
    parts.push(`roč. ${squash(volume)}`);
  } else if (squash(issue)) {
    parts.push(`č. ${squash(issue)}`);
  }

  if (squash(pages)) parts.push(`s. ${squash(pages)}`);

  return parts.join(", ");
};

const formatIssueContext = (
  conferencePlace: string,
  conferenceDate: string,
  year: string,
  pages: string,
): string => {
  const parts: string[] = [];
  const pl = squash(conferencePlace);
  const dt = squash(conferenceDate);
  const y = squash(year);
  const pg = squash(pages);

  if (pl && dt) parts.push(`${pl}, ${dt}`);
  else if (pl || dt) parts.push(pl || dt);

  if (y) parts.push(y);
  if (pg) parts.push(`s. ${pg}`);

  return parts.join(", ");
};

const formatDoi = (doi: string): string =>
  doi.startsWith("http") ? doi : `https://doi.org/${doi}`;

const finishSegments = (segments: string[]): string => {
  const clean = segments.map(stripTail).filter(Boolean);
  if (clean.length === 0) return "";
  return clean.join(". ") + ".";
};

// ---------------------------------------------------------------------------
// Main builder
// ---------------------------------------------------------------------------

export function buildCitation(form: CitationForm): string {
  const title = formatTitle(form);
  const author = formatAuthors(form.authors, form.corporateAuthor);
  const isOnline = Boolean(squash(form.url) || squash(form.doi));
  const segments: string[] = [];

  const push = (value: string) => {
    const v = squash(value);
    if (v) segments.push(v);
  };

  switch (form.kind) {
    // -----------------------------------------------------------------------
    case "book": {
      if (author) push(author);
      if (title) push(isOnline ? `${title} [online]` : title);
      if (form.edition) push(squash(form.edition));

      const pub = formatPlacePublisherYear(form.place, form.publisher, form.year);
      if (pub) push(pub);

      if (form.pages) {
        const p = squash(form.pages);
        push(/\d$/.test(p) ? `${p} s.` : p);
      }

      if (form.isbn) push(`ISBN ${squash(form.isbn)}`);

      if (form.doi) {
        push(`Dostupné z: ${formatDoi(squash(form.doi))}`);
      } else if (form.url) {
        push(`Dostupné z: ${squash(form.url)}`);
      }

      if (isOnline && form.accessedOn) push(`[citováno ${squash(form.accessedOn)}]`);

      break;
    }

    // -----------------------------------------------------------------------
    case "chapter": {
      if (author) push(author);
      if (title) push(isOnline ? `${title} [online]` : title);

      const containerParts = [squash(form.containerAuthors), squash(form.containerTitle)]
        .filter(Boolean);
      if (containerParts.length) push(`In: ${containerParts.join(". ")}`);

      if (form.edition) push(squash(form.edition));

      const pub = formatPlacePublisherYear(form.place, form.publisher, form.year);
      if (pub) push(pub);

      if (form.pages) push(`s. ${squash(form.pages)}`);

      if (form.isbn) push(`ISBN ${squash(form.isbn)}`);

      if (form.doi) {
        push(`Dostupné z: ${formatDoi(squash(form.doi))}`);
      } else if (form.url) {
        push(`Dostupné z: ${squash(form.url)}`);
      }

      if (isOnline && form.accessedOn) push(`[citováno ${squash(form.accessedOn)}]`);

      break;
    }

    // -----------------------------------------------------------------------
    case "article": {
      if (author) push(author);
      if (title) push(title);

      if (form.containerTitle) {
        push(isOnline ? `${squash(form.containerTitle)} [online]` : squash(form.containerTitle));
      }

      const details = formatVolumeIssuePages(form.year, form.volume, form.issue, form.pages);
      if (details) push(details);

      if (form.issn) push(`ISSN ${squash(form.issn)}`);

      if (form.doi) {
        push(`Dostupné z: ${formatDoi(squash(form.doi))}`);
      } else if (form.url) {
        push(`Dostupné z: ${squash(form.url)}`);
      }

      if (isOnline && form.accessedOn) push(`[citováno ${squash(form.accessedOn)}]`);

      break;
    }

    // -----------------------------------------------------------------------
    case "web": {
      if (author) push(author);
      if (title) push(`${title} [online]`);

      if (form.year) push(squash(form.year));

      if (form.updatedOn) push(`aktualizováno ${squash(form.updatedOn)}`);

      if (form.doi) {
        push(`Dostupné z: ${formatDoi(squash(form.doi))}`);
      } else if (form.url) {
        push(`Dostupné z: ${squash(form.url)}`);
      }

      if (form.accessedOn) push(`[citováno ${squash(form.accessedOn)}]`);

      break;
    }

    // -----------------------------------------------------------------------
    case "thesis": {
      if (author) push(author);
      if (title) push(isOnline ? `${title} [online]` : title);
      if (form.thesisType) push(squash(form.thesisType));

      const institution = [squash(form.institution), squash(form.faculty)]
        .filter(Boolean)
        .join(", ");
      if (institution) push(institution);

      if (form.year) push(squash(form.year));

      if (form.pages) {
        const p = squash(form.pages);
        push(/\d$/.test(p) ? `${p} s.` : p);
      }

      if (form.url) push(`Dostupné z: ${squash(form.url)}`);

      if (form.accessedOn) push(`[citováno ${squash(form.accessedOn)}]`);

      break;
    }

    // -----------------------------------------------------------------------
    case "conference": {
      if (author) push(author);
      if (title) push(title);

      const containerParts = [squash(form.containerAuthors), squash(form.containerTitle)]
        .filter(Boolean);
      if (containerParts.length) {
        push(`In: ${containerParts.join(". ")}${isOnline ? " [online]" : ""}`);
      }

      const confInfo = formatIssueContext(
        form.conferencePlace,
        form.conferenceDate,
        form.year,
        form.pages,
      );
      if (confInfo) push(confInfo);

      const pub = formatPlacePublisherYear(form.place, form.publisher, form.year);
      if (pub) push(pub);

      if (form.isbn) push(`ISBN ${squash(form.isbn)}`);

      if (form.doi) {
        push(`Dostupné z: ${formatDoi(squash(form.doi))}`);
      } else if (isOnline && form.url) {
        push(`Dostupné z: ${squash(form.url)}`);
      }

      if (isOnline && form.accessedOn) push(`[citováno ${squash(form.accessedOn)}]`);

      break;
    }
  }

  if (form.note) push(squash(form.note));

  return finishSegments(segments) || "Vyplň údaje vlevo.";
}