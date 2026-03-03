import { slugify } from "transliteration"
const customMap = {
  й: "j",
  и: "y",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "sch",
  є: "ye",
  ї: "yi",
  ю: "yu",
  я: "ya",
}
export const slugGenerate = (str: string) => {
  const transliterated = slugify(str, { replace: customMap })

  return transliterated
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}
