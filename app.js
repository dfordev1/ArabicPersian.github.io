const languages = {
  tr: {
    label: "Turkish",
    title: "Turkish v4.0",
    reference: "JSON release",
    file: "data/releases/turkish/verse_lookup_v4_0.json",
    description: "Primary Turkish verse lookup JSON."
  },
  az: {
    label: "Azerbaijani",
    title: "Azeri production v1",
    reference: "JSON release",
    file: "data/releases/azeri/azeri_verse_lookup_final.json",
    description: "Primary Azerbaijani verse lookup JSON."
  },
  az2: {
    label: "Azerbaijani v2",
    title: "Azeri v2 Perso-Arabic",
    reference: "JSON release",
    file: "data/releases/azeri_v2/azeri_verse_lookup_v2_perso_arabic.json",
    description: "Primary Azerbaijani v2 Perso-Arabic verse lookup JSON."
  },
  kk: {
    label: "Kazakh",
    title: "Kazakh production v1",
    reference: "JSON release",
    file: "data/releases/kazakh/kazakh_quran_arabic_script.json",
    description: "Primary Kazakh Quran script JSON."
  },
  kkapp: {
    label: "Kazakh app-final",
    title: "Kazakh app-final beta",
    reference: "JSON release",
    file: "data/releases/kazakh_app/kazakh_quran_arabic_script_final.json",
    description: "Primary Kazakh app-final Quran script JSON."
  },
  ky: {
    label: "Kyrgyz",
    title: "Kyrgyz QA production v1",
    reference: "JSON release",
    file: "data/releases/kyrgyz/kyrgyz_quran_arabic_script_final.json",
    description: "Primary Kyrgyz Quran script JSON."
  },
  uz: {
    label: "Uzbek",
    title: "Uzbek v2 production",
    reference: "JSON release",
    file: "data/releases/uzbek/uzbek_quran_arabic_script_final.json",
    description: "Primary Uzbek Quran script JSON."
  },
  tk: {
    label: "Turkmen",
    title: "Turkmen release",
    reference: "JSON release",
    file: "data/releases/turkmen/Turkmen_PersoArabic_local.json",
    description: "Primary Turkmen Afghan Perso-Arabic JSON."
  },
  mt: {
    label: "Maltese",
    title: "Maltese Arabic-script beta",
    reference: "JSON release",
    file: "data/releases/maltese/maltese_quran_arabic_script.json",
    description: "Primary Maltese Arabic/Perso-Arabic JSON."
  },
  ce: {
    label: "Chechen",
    title: "Chechen source set",
    reference: "Source JSON",
    file: "data/source/chechen/chechen_latin_transliteration.json",
    description: "Primary Chechen Latin transliteration JSON."
  }
};

const languageSelect = document.getElementById("language-select");
const searchInput = document.getElementById("search-input");
const languageLabel = document.getElementById("language-label");
const surahTitle = document.getElementById("surah-title");
const verseReference = document.getElementById("verse-reference");
const verseText = document.getElementById("verse-text");
const verseTranslation = document.getElementById("verse-translation");
const resultsList = document.getElementById("results-list");
const resultCount = document.getElementById("result-count");
const primaryJson = document.getElementById("primary-json");
const fileList = document.getElementById("file-list");

function renderFiles(file) {
  fileList.innerHTML = "";
  const item = document.createElement("li");
  item.textContent = file;
  fileList.appendChild(item);
}

function renderResults(files, query = "") {
  const filtered = files.filter((file) => file.toLowerCase().includes(query));
  resultsList.innerHTML = "";
  resultCount.textContent = `${filtered.length} file${filtered.length === 1 ? "" : "s"}`;
  filtered.forEach((file) => {
    const entry = document.createElement("div");
    entry.className = "results-item";
    entry.innerHTML = `<strong>${file.split("/").at(-1)}</strong><span>${file}</span><small>Direct JSON path</small>`;
    resultsList.appendChild(entry);
  });
}

function renderLanguage(code) {
  const language = languages[code];
  const files = Object.values(languages).map((item) => item.file);
  languageLabel.textContent = language.label;
  surahTitle.textContent = language.title;
  verseReference.textContent = language.reference;
  verseText.textContent = language.file;
  verseTranslation.textContent = language.description;
  primaryJson.textContent = language.file;
  renderFiles(language.file);
  renderResults(files, searchInput.value.trim().toLowerCase());
}

languageSelect.addEventListener("change", (event) => {
  renderLanguage(event.target.value);
});

searchInput.addEventListener("input", () => {
  renderLanguage(languageSelect.value);
});

renderLanguage(languageSelect.value);
