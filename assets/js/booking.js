/* ===================================
   YEGA LINK LOGISTICS - BOOKING FORM
   Backend-ready with offline LGA fallback
   =================================== */

const API_BASE = window.YEGA_API_BASE || '';
const LGA_API = API_BASE ? `${API_BASE}/bookings/lgas` : '';
const NIGERIA_LGAS = {
  "Abia": [
    "Aba North",
    "Aba South",
    "Arochukwu",
    "Bende",
    "Ikwuano",
    "Isiala Ngwa North",
    "Isiala Ngwa South",
    "Isuikwuato",
    "Obi Ngwa",
    "Ohafia",
    "Osisioma",
    "Ugwunagbo",
    "Ukwa East",
    "Ukwa West",
    "Umuahia North",
    "Umuahia South",
    "Umu Nneochi"
  ],
  "Adamawa": [
    "Demsa",
    "Fufore",
    "Ganye",
    "Gayuk",
    "Gombi",
    "Grie",
    "Hong",
    "Jada",
    "Lamurde",
    "Madagali",
    "Maiha",
    "Mayo Belwa",
    "Michika",
    "Mubi North",
    "Mubi South",
    "Numan",
    "Shelleng",
    "Song",
    "Toungo",
    "Yola North",
    "Yola South"
  ],
  "Akwa Ibom": [
    "Abak",
    "Eastern Obolo",
    "Eket",
    "Esit Eket",
    "Essien Udim",
    "Etim Ekpo",
    "Etinan",
    "Ibeno",
    "Ibesikpo Asutan",
    "Ibiono-Ibom",
    "Ika",
    "Ikono",
    "Ikot Abasi",
    "Ikot Ekpene",
    "Ini",
    "Itu",
    "Mbo",
    "Mkpat-Enin",
    "Nsit-Atai",
    "Nsit-Ibom",
    "Nsit-Ubium",
    "Obot Akara",
    "Okobo",
    "Onna",
    "Oron",
    "Oruk Anam",
    "Udung-Uko",
    "Ukanafun",
    "Uruan",
    "Urue-Offong/Oruko",
    "Uyo"
  ],
  "Anambra": [
    "Aguata",
    "Anambra East",
    "Anambra West",
    "Anaocha",
    "Awka North",
    "Awka South",
    "Ayamelum",
    "Dunukofia",
    "Ekwusigo",
    "Idemili North",
    "Idemili South",
    "Ihiala",
    "Njikoka",
    "Nnewi North",
    "Nnewi South",
    "Ogbaru",
    "Onitsha North",
    "Onitsha South",
    "Orumba North",
    "Orumba South",
    "Oyi"
  ],
  "Bauchi": [
    "Alkaleri",
    "Bauchi",
    "Bogoro",
    "Damban",
    "Darazo",
    "Dass",
    "Gamawa",
    "Ganjuwa",
    "Giade",
    "Itas/Gadau",
    "Jamaare",
    "Katagum",
    "Kirfi",
    "Misau",
    "Ningi",
    "Shira",
    "Tafawa Balewa",
    "Toro",
    "Warji",
    "Zaki"
  ],
  "Bayelsa": [
    "Brass",
    "Ekeremor",
    "Kolokuma/Opokuma",
    "Nembe",
    "Ogbia",
    "Sagbama",
    "Southern Ijaw",
    "Yenagoa"
  ],
  "Benue": [
    "Ado",
    "Agatu",
    "Apa",
    "Buruku",
    "Gboko",
    "Guma",
    "Gwer East",
    "Gwer West",
    "Katsina-Ala",
    "Konshisha",
    "Kwande",
    "Logo",
    "Makurdi",
    "Obi",
    "Ogbadibo",
    "Ohimini",
    "Oju",
    "Okpokwu",
    "Otukpo",
    "Tarka",
    "Ukum",
    "Ushongo",
    "Vandeikya"
  ],
  "Borno": [
    "Abadam",
    "Askira/Uba",
    "Bama",
    "Bayo",
    "Biu",
    "Chibok",
    "Damboa",
    "Dikwa",
    "Gubio",
    "Guzamala",
    "Gwoza",
    "Hawul",
    "Jere",
    "Kaga",
    "Kala/Balge",
    "Konduga",
    "Kukawa",
    "Kwaya Kusar",
    "Mafa",
    "Magumeri",
    "Maiduguri",
    "Marte",
    "Mobbar",
    "Monguno",
    "Ngala",
    "Nganzai",
    "Shani"
  ],
  "Cross River": [
    "Abi",
    "Akamkpa",
    "Akpabuyo",
    "Bakassi",
    "Bekwarra",
    "Biase",
    "Boki",
    "Calabar Municipal",
    "Calabar South",
    "Etung",
    "Ikom",
    "Obanliku",
    "Obubra",
    "Obudu",
    "Odukpani",
    "Ogoja",
    "Yakurr",
    "Yala"
  ],
  "Delta": [
    "Aniocha North",
    "Aniocha South",
    "Bomadi",
    "Burutu",
    "Ethiope East",
    "Ethiope West",
    "Ika North East",
    "Ika South",
    "Isoko North",
    "Isoko South",
    "Ndokwa East",
    "Ndokwa West",
    "Okpe",
    "Oshimili North",
    "Oshimili South",
    "Patani",
    "Sapele",
    "Udu",
    "Ughelli North",
    "Ughelli South",
    "Ukwuani",
    "Uvwie",
    "Warri North",
    "Warri South",
    "Warri South West"
  ],
  "Ebonyi": [
    "Abakaliki",
    "Afikpo North",
    "Afikpo South",
    "Ebonyi",
    "Ezza North",
    "Ezza South",
    "Ikwo",
    "Ishielu",
    "Ivo",
    "Izzi",
    "Ohaozara",
    "Ohaukwu",
    "Onicha"
  ],
  "Edo": [
    "Akoko-Edo",
    "Egor",
    "Esan Central",
    "Esan North-East",
    "Esan South-East",
    "Esan West",
    "Etsako Central",
    "Etsako East",
    "Etsako West",
    "Igueben",
    "Ikpoba-Okha",
    "Oredo",
    "Orhionmwon",
    "Ovia North-East",
    "Ovia South-West",
    "Owan East",
    "Owan West",
    "Uhunmwonde"
  ],
  "Ekiti": [
    "Ado Ekiti",
    "Efon",
    "Ekiti East",
    "Ekiti South-West",
    "Ekiti West",
    "Emure",
    "Gbonyin",
    "Ido-Osi",
    "Ijero",
    "Ikere",
    "Ikole",
    "Ilejemeje",
    "Irepodun/Ifelodun",
    "Ise/Orun",
    "Moba",
    "Oye"
  ],
  "Enugu": [
    "Aninri",
    "Awgu",
    "Enugu East",
    "Enugu North",
    "Enugu South",
    "Ezeagu",
    "Igbo Etiti",
    "Igbo Eze North",
    "Igbo Eze South",
    "Isi Uzo",
    "Nkanu East",
    "Nkanu West",
    "Nsukka",
    "Oji River",
    "Udenu",
    "Udi",
    "Uzo-Uwani"
  ],
  "Gombe": [
    "Akko",
    "Balanga",
    "Billiri",
    "Dukku",
    "Funakaye",
    "Gombe",
    "Kaltungo",
    "Kwami",
    "Nafada",
    "Shongom",
    "Yamaltu/Deba"
  ],
  "Imo": [
    "Aboh Mbaise",
    "Ahiazu Mbaise",
    "Ehime Mbano",
    "Ezinihitte",
    "Ideato North",
    "Ideato South",
    "Ihitte/Uboma",
    "Ikeduru",
    "Isiala Mbano",
    "Isu",
    "Mbaitoli",
    "Ngor Okpala",
    "Njaba",
    "Nkwerre",
    "Nwangele",
    "Obowo",
    "Oguta",
    "Ohaji/Egbema",
    "Okigwe",
    "Onuimo",
    "Orlu",
    "Orsu",
    "Oru East",
    "Oru West",
    "Owerri Municipal",
    "Owerri North",
    "Owerri West"
  ],
  "Jigawa": [
    "Auyo",
    "Babura",
    "Biriniwa",
    "Birnin Kudu",
    "Buji",
    "Dutse",
    "Gagarawa",
    "Garki",
    "Gumel",
    "Guri",
    "Gwaram",
    "Gwiwa",
    "Hadejia",
    "Jahun",
    "Kafin Hausa",
    "Kaugama",
    "Kazaure",
    "Kiri Kasama",
    "Kiyawa",
    "Maigatari",
    "Malam Madori",
    "Miga",
    "Ringim",
    "Roni",
    "Sule Tankarkar",
    "Taura",
    "Yankwashi"
  ],
  "Kaduna": [
    "Birnin Gwari",
    "Chikun",
    "Giwa",
    "Igabi",
    "Ikara",
    "Jaba",
    "Jema’a",
    "Kachia",
    "Kaduna North",
    "Kaduna South",
    "Kagarko",
    "Kajuru",
    "Kaura",
    "Kauru",
    "Kubau",
    "Kudan",
    "Lere",
    "Makarfi",
    "Sabon Gari",
    "Sanga",
    "Soba",
    "Zangon Kataf",
    "Zaria"
  ],
  "Kano": [
    "Ajingi",
    "Albasu",
    "Bagwai",
    "Bebeji",
    "Bichi",
    "Bunkure",
    "Dala",
    "Dambatta",
    "Dawakin Kudu",
    "Dawakin Tofa",
    "Doguwa",
    "Fagge",
    "Gabasawa",
    "Garko",
    "Garun Mallam",
    "Gaya",
    "Gezawa",
    "Gwale",
    "Gwarzo",
    "Kabo",
    "Kano Municipal",
    "Karaye",
    "Kibiya",
    "Kiru",
    "Kumbotso",
    "Kunchi",
    "Kura",
    "Madobi",
    "Makoda",
    "Minjibir",
    "Nasarawa",
    "Rano",
    "Rimin Gado",
    "Rogo",
    "Shanono",
    "Sumaila",
    "Takai",
    "Tarauni",
    "Tofa",
    "Tsanyawa",
    "Tudun Wada",
    "Ungogo",
    "Warawa",
    "Wudil"
  ],
  "Katsina": [
    "Bakori",
    "Batagarawa",
    "Batsari",
    "Baure",
    "Bindawa",
    "Charanchi",
    "Dan Musa",
    "Dandume",
    "Danja",
    "Daura",
    "Dutsi",
    "Dutsin-Ma",
    "Faskari",
    "Funtua",
    "Ingawa",
    "Jibia",
    "Kafur",
    "Kaita",
    "Kankara",
    "Kankia",
    "Katsina",
    "Kurfi",
    "Kusada",
    "Maiadua",
    "Malumfashi",
    "Mani",
    "Mashi",
    "Matazu",
    "Musawa",
    "Rimi",
    "Sabuwa",
    "Safana",
    "Sandamu",
    "Zango"
  ],
  "Kebbi": [
    "Aleiro",
    "Arewa Dandi",
    "Argungu",
    "Augie",
    "Bagudo",
    "Birnin Kebbi",
    "Bunza",
    "Dandi",
    "Fakai",
    "Gwandu",
    "Jega",
    "Kalgo",
    "Koko/Besse",
    "Maiyama",
    "Ngaski",
    "Sakaba",
    "Shanga",
    "Suru",
    "Wasagu/Danko",
    "Yauri",
    "Zuru"
  ],
  "Kogi": [
    "Adavi",
    "Ajaokuta",
    "Ankpa",
    "Bassa",
    "Dekina",
    "Ibaji",
    "Idah",
    "Igalamela Odolu",
    "Ijumu",
    "Kabba/Bunu",
    "Kogi",
    "Lokoja",
    "Mopa-Muro",
    "Ofu",
    "Ogori/Magongo",
    "Okehi",
    "Okene",
    "Olamaboro",
    "Omala",
    "Yagba East",
    "Yagba West"
  ],
  "Kwara": [
    "Asa",
    "Baruten",
    "Edu",
    "Ekiti",
    "Ifelodun",
    "Ilorin East",
    "Ilorin South",
    "Ilorin West",
    "Irepodun",
    "Isin",
    "Kaiama",
    "Moro",
    "Offa",
    "Oke Ero",
    "Oyun",
    "Pategi"
  ],
  "Lagos": [
    "Agege",
    "Ajeromi-Ifelodun",
    "Alimosho",
    "Amuwo-Odofin",
    "Apapa",
    "Badagry",
    "Epe",
    "Eti-Osa",
    "Ibeju-Lekki",
    "Ifako-Ijaiye",
    "Ikeja",
    "Ikorodu",
    "Kosofe",
    "Lagos Island",
    "Lagos Mainland",
    "Mushin",
    "Ojo",
    "Oshodi-Isolo",
    "Shomolu",
    "Surulere"
  ],
  "Nasarawa": [
    "Akwanga",
    "Awe",
    "Doma",
    "Karu",
    "Keana",
    "Keffi",
    "Kokona",
    "Lafia",
    "Nasarawa",
    "Nasarawa Egon",
    "Obi",
    "Toto",
    "Wamba"
  ],
  "Niger": [
    "Agaie",
    "Agwara",
    "Bida",
    "Borgu",
    "Bosso",
    "Chanchaga",
    "Edati",
    "Gbako",
    "Gurara",
    "Katcha",
    "Kontagora",
    "Lapai",
    "Lavun",
    "Magama",
    "Mariga",
    "Mashegu",
    "Mokwa",
    "Munya",
    "Paikoro",
    "Rafi",
    "Rijau",
    "Shiroro",
    "Suleja",
    "Tafa",
    "Wushishi"
  ],
  "Ogun": [
    "Abeokuta North",
    "Abeokuta South",
    "Ado-Odo/Ota",
    "Egbado North",
    "Egbado South",
    "Ewekoro",
    "Ifo",
    "Ijebu East",
    "Ijebu North",
    "Ijebu North East",
    "Ijebu Ode",
    "Ikenne",
    "Imeko Afon",
    "Ipokia",
    "Obafemi Owode",
    "Odeda",
    "Odogbolu",
    "Ogun Waterside",
    "Remo North",
    "Sagamu"
  ],
  "Ondo": [
    "Akoko North-East",
    "Akoko North-West",
    "Akoko South-East",
    "Akoko South-West",
    "Akure North",
    "Akure South",
    "Ese Odo",
    "Idanre",
    "Ifedore",
    "Ilaje",
    "Ile Oluji/Okeigbo",
    "Irele",
    "Odigbo",
    "Okitipupa",
    "Ondo East",
    "Ondo West",
    "Ose",
    "Owo"
  ],
  "Osun": [
    "Atakunmosa East",
    "Atakunmosa West",
    "Aiyedaade",
    "Aiyedire",
    "Boluwaduro",
    "Boripe",
    "Ede North",
    "Ede South",
    "Egbedore",
    "Ejigbo",
    "Ife Central",
    "Ife East",
    "Ife North",
    "Ife South",
    "Ifedayo",
    "Ifelodun",
    "Ila",
    "Ilesa East",
    "Ilesa West",
    "Irepodun",
    "Irewole",
    "Isokan",
    "Iwo",
    "Obokun",
    "Odo Otin",
    "Ola Oluwa",
    "Olorunda",
    "Oriade",
    "Orolu",
    "Osogbo"
  ],
  "Oyo": [
    "Afijio",
    "Akinyele",
    "Atiba",
    "Atisbo",
    "Egbeda",
    "Ibadan North",
    "Ibadan North-East",
    "Ibadan North-West",
    "Ibadan South-East",
    "Ibadan South-West",
    "Ibarapa Central",
    "Ibarapa East",
    "Ibarapa North",
    "Ido",
    "Irepo",
    "Iseyin",
    "Itesiwaju",
    "Iwajowa",
    "Kajola",
    "Lagelu",
    "Ogbomosho North",
    "Ogbomosho South",
    "Ogo Oluwa",
    "Olorunsogo",
    "Oluyole",
    "Ona Ara",
    "Orelope",
    "Ori Ire",
    "Oyo East",
    "Oyo West",
    "Saki East",
    "Saki West",
    "Surulere"
  ],
  "Plateau": [
    "Barkin Ladi",
    "Bassa",
    "Bokkos",
    "Jos East",
    "Jos North",
    "Jos South",
    "Kanam",
    "Kanke",
    "Langtang North",
    "Langtang South",
    "Mangu",
    "Mikang",
    "Pankshin",
    "Qua’an Pan",
    "Riyom",
    "Shendam",
    "Wase"
  ],
  "Rivers": [
    "Abua/Odual",
    "Ahoada East",
    "Ahoada West",
    "Akuku-Toru",
    "Andoni",
    "Asari-Toru",
    "Bonny",
    "Degema",
    "Eleme",
    "Emohua",
    "Etche",
    "Gokana",
    "Ikwerre",
    "Khana",
    "Obio-Akpor",
    "Ogba/Egbema/Ndoni",
    "Ogu/Bolo",
    "Okrika",
    "Omuma",
    "Opobo/Nkoro",
    "Oyigbo",
    "Port Harcourt",
    "Tai"
  ],
  "Sokoto": [
    "Binji",
    "Bodinga",
    "Dange Shuni",
    "Gada",
    "Goronyo",
    "Gudu",
    "Gwadabawa",
    "Illela",
    "Isa",
    "Kebbe",
    "Kware",
    "Rabah",
    "Sabon Birni",
    "Shagari",
    "Silame",
    "Sokoto North",
    "Sokoto South",
    "Tambuwal",
    "Tangaza",
    "Tureta",
    "Wamako",
    "Wurno",
    "Yabo"
  ],
  "Taraba": [
    "Ardo Kola",
    "Bali",
    "Donga",
    "Gashaka",
    "Gassol",
    "Ibi",
    "Jalingo",
    "Karim Lamido",
    "Kurmi",
    "Lau",
    "Sardauna",
    "Takum",
    "Ussa",
    "Wukari",
    "Yorro",
    "Zing"
  ],
  "Yobe": [
    "Bade",
    "Bursari",
    "Damaturu",
    "Fika",
    "Fune",
    "Geidam",
    "Gujba",
    "Gulani",
    "Jakusko",
    "Karasuwa",
    "Machina",
    "Nangere",
    "Nguru",
    "Potiskum",
    "Tarmuwa",
    "Yunusari",
    "Yusufari"
  ],
  "Zamfara": [
    "Anka",
    "Bakura",
    "Birnin Magaji/Kiyaw",
    "Bukkuyum",
    "Bungudu",
    "Gummi",
    "Gusau",
    "Kaura Namoda",
    "Maradun",
    "Maru",
    "Shinkafi",
    "Talata Mafara",
    "Chafe",
    "Zurmi"
  ],
  "FCT": [
    "Abaji",
    "Abuja Municipal",
    "Bwari",
    "Gwagwalada",
    "Kuje",
    "Kwali"
  ]
};

const validationRules = {
  sender_name: { regex: /^[a-zA-Z\s.'-]{3,}$/, message: 'Name must be at least 3 characters' },
  sender_phone: { regex: /^\+?[0-9]{10,15}$/, message: 'Enter a valid phone number' },
  sender_email: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
  receiver_name: { regex: /^[a-zA-Z\s.'-]{3,}$/, message: 'Name must be at least 3 characters' },
  receiver_phone: { regex: /^\+?[0-9]{10,15}$/, message: 'Enter a valid phone number' },
  pickup_address: { regex: /^.{5,}$/, message: 'Address must be at least 5 characters' },
  pickup_state: { regex: /^.+$/, message: 'Select a pickup state' },
  pickup_lga: { regex: /^.{2,}$/, message: 'Select or type the pickup LGA' },
  delivery_state: { regex: /^.+$/, message: 'Select a delivery state' },
  delivery_lga: { regex: /^.{2,}$/, message: 'Select or type the delivery LGA' },
  delivery_address: { regex: /^.{5,}$/, message: 'Address must be at least 5 characters' },
};

function escapeHtml(value) {
  return String(value || '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;'
  }[char]));
}

function getLocalLgas(state) {
  if (!state) return [];
  const normalized = Object.keys(NIGERIA_LGAS).find((key) => key.toLowerCase() === state.toLowerCase());
  return normalized ? [...NIGERIA_LGAS[normalized]] : [];
}

async function fetchLgasForState(state) {
  if (!state) return [];
  const local = getLocalLgas(state);
  if (!LGA_API) return local;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    const response = await fetch(`${LGA_API}?state=${encodeURIComponent(state)}`, { signal: controller.signal });
    clearTimeout(timeout);
    const result = await response.json();
    if (response.ok && Array.isArray(result.lgas) && result.lgas.length) {
      return result.lgas;
    }
  } catch (error) {
    console.warn('Using local LGA list because API is unavailable:', error.message || error);
  }
  return local;
}

function populateLgaDatalist(datalist, lgas) {
  if (!datalist) return;
  datalist.innerHTML = lgas.map((lga) => `<option value="${escapeHtml(lga)}"></option>`).join('');
}

function renderLgaSuggestions(state, suggestionsEl, targetInput, lgas = []) {
  if (!suggestionsEl) return;
  if (!state) {
    suggestionsEl.hidden = true;
    suggestionsEl.textContent = '';
    return;
  }
  if (!lgas.length) {
    suggestionsEl.innerHTML = `<div class="lga-suggestions-title"><i class="fa-solid fa-pen-to-square"></i> Type your LGA manually</div>`;
    suggestionsEl.hidden = false;
    return;
  }
  suggestionsEl.innerHTML = `
    <div class="lga-suggestions-title"><i class="fa-solid fa-location-dot"></i> Choose an LGA in ${escapeHtml(state)}</div>
    <ul class="lga-suggestions-list">
      ${lgas.map((lga) => `<li role="option" tabindex="0" data-lga="${escapeHtml(lga)}"><i class="fa-regular fa-circle-dot"></i><span>${escapeHtml(lga)}</span></li>`).join('')}
    </ul>`;
  suggestionsEl.hidden = false;
  suggestionsEl.querySelectorAll('li').forEach((item) => {
    const select = () => {
      targetInput.value = item.dataset.lga;
      targetInput.dispatchEvent(new Event('input', { bubbles: true }));
      targetInput.dispatchEvent(new Event('blur', { bubbles: true }));
      suggestionsEl.hidden = true;
    };
    item.addEventListener('click', select);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); }
    });
  });
}

async function updateLgaSuggestions(stateSelect, lgaInput, suggestionsEl, datalistEl, showList = true) {
  if (!stateSelect || !lgaInput) return;
  const state = stateSelect.value;
  if (!state) {
    populateLgaDatalist(datalistEl, []);
    if (suggestionsEl) suggestionsEl.hidden = true;
    return;
  }
  lgaInput.disabled = true;
  lgaInput.placeholder = 'Loading LGAs...';
  const lgas = await fetchLgasForState(state);
  lgaInput.disabled = false;
  lgaInput.placeholder = 'Select or type Local Government Area';
  const filter = lgaInput.value.trim().toLowerCase();
  const filteredLgas = filter ? lgas.filter((lga) => lga.toLowerCase().includes(filter)) : lgas;
  populateLgaDatalist(datalistEl, filteredLgas);
  if (showList) renderLgaSuggestions(state, suggestionsEl, lgaInput, filteredLgas);
}

function validateField(input) {
  const fieldName = input.name;
  const value = input.value.trim();
  const rule = validationRules[fieldName];
  const isRequired = input.hasAttribute('required');
  if (isRequired && value === '') {
    setFieldError(input, 'This field is required');
    return false;
  }
  if (value === '') { clearFieldState(input); return true; }
  if (rule && !rule.regex.test(value)) { setFieldError(input, rule.message); return false; }
  setFieldSuccess(input);
  return true;
}

function setFieldError(input, message) {
  input.classList.add('error');
  input.classList.remove('success');
  let feedback = input.parentElement.querySelector('.form-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'form-feedback error';
    input.parentElement.appendChild(feedback);
  }
  feedback.textContent = message;
  feedback.style.display = 'block';
}

function setFieldSuccess(input) {
  input.classList.add('success');
  input.classList.remove('error');
  const feedback = input.parentElement.querySelector('.form-feedback');
  if (feedback) feedback.style.display = 'none';
}

function clearFieldState(input) {
  input.classList.remove('error', 'success');
  const feedback = input.parentElement.querySelector('.form-feedback');
  if (feedback) feedback.style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function () {
  const bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;
  const inputs = bookingForm.querySelectorAll('.form-input, .form-select, .form-textarea');
  inputs.forEach((input) => {
    input.addEventListener('blur', function () { validateField(this); });
    input.addEventListener('input', function () { if (this.classList.contains('error')) validateField(this); });
  });
  const pickupStateSelect = bookingForm.querySelector('#pickup_state');
  const pickupLgaInput = bookingForm.querySelector('#pickup_lga');
  const pickupLgaSuggestions = bookingForm.querySelector('#pickup_lga_suggestions');
  const pickupLgaDatalist = bookingForm.querySelector('#pickup_lga_options');
  const deliveryStateSelect = bookingForm.querySelector('#delivery_state');
  const deliveryLgaInput = bookingForm.querySelector('#delivery_lga');
  const deliveryLgaSuggestions = bookingForm.querySelector('#delivery_lga_suggestions');
  const deliveryLgaDatalist = bookingForm.querySelector('#delivery_lga_options');

  const bindLga = (stateSelect, lgaInput, suggestionsEl, datalistEl) => {
    if (!stateSelect || !lgaInput) return;
    stateSelect.addEventListener('change', async () => {
      lgaInput.value = '';
      clearFieldState(lgaInput);
      await updateLgaSuggestions(stateSelect, lgaInput, suggestionsEl, datalistEl, true);
    });
    lgaInput.addEventListener('focus', async () => {
      if (stateSelect.value) await updateLgaSuggestions(stateSelect, lgaInput, suggestionsEl, datalistEl, true);
    });
    lgaInput.addEventListener('input', async () => {
      if (stateSelect.value) await updateLgaSuggestions(stateSelect, lgaInput, suggestionsEl, datalistEl, true);
    });
  };
  bindLga(pickupStateSelect, pickupLgaInput, pickupLgaSuggestions, pickupLgaDatalist);
  bindLga(deliveryStateSelect, deliveryLgaInput, deliveryLgaSuggestions, deliveryLgaDatalist);

  document.addEventListener('click', (event) => {
    if (pickupLgaSuggestions && !pickupLgaSuggestions.contains(event.target) && event.target !== pickupLgaInput) pickupLgaSuggestions.hidden = true;
    if (deliveryLgaSuggestions && !deliveryLgaSuggestions.contains(event.target) && event.target !== deliveryLgaInput) deliveryLgaSuggestions.hidden = true;
  });

  bookingForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    let isValid = true;
    inputs.forEach((input) => { if (!validateField(input)) isValid = false; });
    if (!isValid) { showNotification('Please fix all highlighted fields before submitting.', 'error'); return; }

    const formData = new FormData(bookingForm);
    const bookingData = {
      sender_name: formData.get('sender_name').trim(),
      sender_phone: formData.get('sender_phone').trim(),
      sender_email: formData.get('sender_email').trim(),
      pickup_state: formData.get('pickup_state'),
      pickup_lga: formData.get('pickup_lga').trim(),
      pickup_address: formData.get('pickup_address').trim(),
      receiver_name: formData.get('receiver_name').trim(),
      receiver_phone: formData.get('receiver_phone').trim(),
      delivery_state: formData.get('delivery_state'),
      delivery_lga: formData.get('delivery_lga').trim(),
      delivery_address: formData.get('delivery_address').trim(),
      package_type: formData.get('package_type'),
      package_weight: formData.get('package_weight') || 0,
      delivery_type: formData.get('delivery_type') || 'express',
      special_instructions: formData.get('special_instructions').trim(),
    };

    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.style.pointerEvents = 'none';
    submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Processing...';

    try {
      let result = null;
      if (window.YegaSupabase && window.YegaSupabase.isEnabled && window.YegaSupabase.isEnabled()) {
        result = await window.YegaSupabase.createBookingAndShipment(bookingData);
      } else if (API_BASE) {
        const response = await fetch(`${API_BASE}/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookingData),
        });
        result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'Booking failed. Please try again.');
      } else {
        throw new Error('Supabase is not configured. Update assets/js/config.js with your Supabase URL and anon key.');
      }

      if (result && result.success) {
        showNotification('Booking successful. Your tracking number is ready.', 'success');
        showSuccessModal({
          title: 'Booking Successful',
          message: 'Your delivery has been booked successfully. Save your tracking number to monitor your shipment.',
          showTracking: true,
          trackingNumber: result.tracking_number,
        });
        bookingForm.reset();
        inputs.forEach((input) => clearFieldState(input));
        localStorage.setItem('lastBooking', JSON.stringify({ bookingId: result.booking.id, trackingNumber: result.tracking_number, timestamp: new Date().toISOString() }));
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 500);
      } else {
        throw new Error('Booking failed. Please try again.');
      }
    } catch (error) {
      showNotification(error.message || 'Unable to submit booking. Please confirm Supabase is configured.', 'error');
      console.error('Booking error:', error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.style.pointerEvents = 'auto';
      submitBtn.innerHTML = originalContent;
    }
  });
});

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `position: fixed; top: 20px; right: 20px; background: ${getNotificationBg(type)}; color: white; padding: 16px 24px; border-radius: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15); z-index: 10000; animation: slideInRight 0.4s ease; max-width: 420px; word-wrap: break-word; font-weight: 500; display: flex; align-items: center; gap: 12px;`;
  notification.innerHTML = `${getNotificationIcon(type)} <span>${escapeHtml(message)}</span>`;
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.4s ease';
    setTimeout(() => notification.remove(), 400);
  }, 5000);
}

function getNotificationBg(type) {
  return { success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#3b82f6' }[type] || '#3b82f6';
}

function getNotificationIcon(type) {
  const icons = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    warning: 'fa-triangle-exclamation',
    info: 'fa-circle-info',
  };
  return `<i class="fa-solid ${icons[type] || icons.info}" aria-hidden="true"></i>`;
}
