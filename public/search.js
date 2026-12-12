function normalizeReaderSearch(value) {
  return value.normalize("NFKD").toLowerCase()
    .replace(/\p{M}+/gu, "")
    .replace(/['\u2018\u2019]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
