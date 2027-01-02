/* NSS 393 season and special-day themes.
   Everything is drawn on the device: no network, no external images.
   Movable festival dates are listed only for years where they were checked. */
(() => {
'use strict';

const MODE_KEY = 'nss393-season-mode';
const PLAYED_KEY = 'nss393-season-played';
const L = (en, ml, hi) => ({ en, ml, hi });
const PRIORITY = { nss: 100, national: 90, festival: 80, day: 60, other: 40, season: 10 };

/* ---------- theme catalogue ---------- */
const th = (kind, icon, fx, deco, colors, greet, idea, extra) => ({ kind, icon, fx, deco, colors, greet, idea, ...extra });
const SAFFRON = ['#ff9933', '#138808'];

const THEMES = {
  newyear: th('festival', '🎆', 'fireworks', 'lights', ['#f6c945', '#7c5cff'],
    L('Happy New Year', 'പുതുവത്സരാശംസകൾ', 'नव वर्ष की शुभकामनाएँ'),
    L('Choose one service goal for this year with your group and add it to the Action Plan.', 'ഈ വർഷത്തേക്ക് ഗ്രൂപ്പായി ഒരു സേവനലക്ഷ്യം തിരഞ്ഞെടുത്ത് ആക്ഷൻ പ്ലാനിൽ ചേർക്കൂ.', 'अपने समूह के साथ इस वर्ष का एक सेवा-लक्ष्य चुनें और उसे कार्य योजना में जोड़ें।')),
  newyearEve: th('festival', '🎇', 'fireworks', 'lights', ['#f6c945', '#e5484d'],
    L('Happy New Year’s Eve', 'പുതുവർഷത്തെ വരവേൽക്കാം', 'नए साल की पूर्व संध्या मुबारक'),
    L('Celebrate safely: no crackers near people, animals or hospitals, and clean up afterwards.', 'സുരക്ഷിതമായി ആഘോഷിക്കൂ: ആളുകൾക്കും മൃഗങ്ങൾക്കും ആശുപത്രികൾക്കും സമീപം പടക്കം വേണ്ട; ശേഷം പരിസരം വൃത്തിയാക്കൂ.', 'सुरक्षित जश्न मनाएँ: लोगों, जानवरों और अस्पतालों के पास पटाखे नहीं, और बाद में सफ़ाई करें।')),
  youth: th('day', '🧭', 'confetti', 'stars', ['#ff8a00', '#2057c9'],
    L('National Youth Day', 'ദേശീയ യുവജന ദിനം', 'राष्ट्रीय युवा दिवस'),
    L('Run a skill-sharing session led by volunteers.', 'വോളണ്ടിയർമാർ നയിക്കുന്ന ഒരു നൈപുണ്യ പങ്കിടൽ സെഷൻ സംഘടിപ്പിക്കൂ.', 'स्वयंसेवकों के नेतृत्व में कौशल-साझा सत्र आयोजित करें।')),
  sankranti: th('day', '🪁', 'kites', 'balloons', ['#f59e0b', '#e5484d'],
    L('Happy Makar Sankranti and Pongal', 'മകര സംക്രാന്തി, പൊങ്കൽ ആശംസകൾ', 'मकर संक्रांति और पोंगल की शुभकामनाएँ'),
    L('Learn about the harvest and thank a local farmer.', 'വിളവെടുപ്പിനെക്കുറിച്ച് അറിയൂ; നാട്ടിലെ ഒരു കർഷകനോട് നന്ദി പറയൂ.', 'फ़सल के बारे में जानें और किसी स्थानीय किसान का धन्यवाद करें।')),
  voters: th('day', '🗳️', 'tricolour', 'tricolour', SAFFRON,
    L('National Voters’ Day', 'ദേശീയ സമ്മതിദായക ദിനം', 'राष्ट्रीय मतदाता दिवस'),
    L('Talk about why every vote matters; help eligible adults check the electoral roll.', 'ഓരോ വോട്ടിന്റെയും പ്രാധാന്യം ചർച്ച ചെയ്യൂ; അർഹരായ മുതിർന്നവരെ വോട്ടർ പട്ടിക പരിശോധിക്കാൻ സഹായിക്കൂ.', 'हर वोट का महत्व समझाएँ; पात्र वयस्कों को मतदाता सूची जाँचने में मदद करें।')),
  republic: th('national', '🇮🇳', 'tricolour', 'tricolour', SAFFRON,
    L('Happy Republic Day', 'റിപ്പബ്ലിക് ദിനാശംസകൾ', 'गणतंत्र दिवस की शुभकामनाएँ'),
    L('Read the Preamble aloud together and act on one of its values.', 'ഭരണഘടനയുടെ ആമുഖം ഒരുമിച്ച് വായിച്ച്, അതിലെ ഒരു മൂല്യം പ്രവൃത്തിയിൽ കൊണ്ടുവരൂ.', 'प्रस्तावना को मिलकर पढ़ें और उसके किसी एक मूल्य को व्यवहार में लाएँ।')),
  martyrs: th('national', '🕯️', 'candles', 'candles', ['#c9a227', '#6b7280'],
    L('Martyrs’ Day — we remember', 'രക്തസാക്ഷി ദിനം — സ്മരണാഞ്ജലി', 'शहीद दिवस — श्रद्धांजलि'),
    L('Observe two minutes of silence at 11 am.', 'രാവിലെ 11 മണിക്ക് രണ്ട് മിനിറ്റ് മൗനം ആചരിക്കൂ.', 'सुबह 11 बजे दो मिनट का मौन रखें।'), { calm: true }),
  cancer: th('day', '🎗️', 'hearts', 'hearts', ['#8b5cf6', '#ec4899'],
    L('World Cancer Day', 'ലോക കാൻസർ ദിനം', 'विश्व कैंसर दिवस'),
    L('Share verified early warning signs and encourage screening with health workers.', 'സ്ഥിരീകരിച്ച മുന്നറിയിപ്പ് ലക്ഷണങ്ങൾ പങ്കുവയ്ക്കൂ; ആരോഗ്യ പ്രവർത്തകർ വഴി പരിശോധന പ്രോത്സാഹിപ്പിക്കൂ.', 'सत्यापित चेतावनी-संकेत साझा करें और स्वास्थ्य कर्मियों से जाँच को प्रोत्साहित करें।')),
  science: th('day', '🔬', 'stars', 'stars', ['#18a9d8', '#7c5cff'],
    L('National Science Day', 'ദേശീയ ശാസ്ത്ര ദിനം', 'राष्ट्रीय विज्ञान दिवस'),
    L('Show one simple experiment that explains something from daily life.', 'നിത്യജീവിതത്തിലെ ഒരു കാര്യം വിശദീകരിക്കുന്ന ലളിതമായ പരീക്ഷണം അവതരിപ്പിക്കൂ.', 'रोज़मर्रा की किसी बात को समझाने वाला एक सरल प्रयोग दिखाएँ।')),
  women: th('day', '♀️', 'petals', 'pookalam', ['#ec4899', '#8b5cf6'],
    L('Happy International Women’s Day', 'അന്താരാഷ്ട്ര വനിതാ ദിനാശംസകൾ', 'अंतरराष्ट्रीय महिला दिवस की शुभकामनाएँ'),
    L('Make a board of support services and honour women who serve your community.', 'സഹായ സേവനങ്ങളുടെ ഒരു ബോർഡ് തയ്യാറാക്കൂ; നാടിനെ സേവിക്കുന്ന സ്ത്രീകളെ ആദരിക്കൂ.', 'सहायता सेवाओं का बोर्ड बनाएँ और समुदाय की सेवा करने वाली महिलाओं का सम्मान करें।')),
  forest: th('day', '🌳', 'leaves', 'leaves', ['#22a35a', '#a3c94b'],
    L('International Day of Forests', 'ലോക വനദിനം', 'अंतरराष्ट्रीय वन दिवस'),
    L('Plant native saplings and label them.', 'നാടൻ തൈകൾ നട്ട് പേരെഴുതിയ ടാഗ് വയ്ക്കൂ.', 'देशी पौधे लगाएँ और उन पर नाम-पट्टी लगाएँ।')),
  water: th('day', '💧', 'drops', 'waves', ['#18a9d8', '#2057c9'],
    L('World Water Day', 'ലോക ജലദിനം', 'विश्व जल दिवस'),
    L('Find and report leaking taps, and save water every day.', 'ചോരുന്ന ടാപ്പുകൾ കണ്ടെത്തി അറിയിക്കൂ; ദിവസവും ജലം സംരക്ഷിക്കൂ.', 'टपकते नल ढूँढकर सूचना दें और रोज़ पानी बचाएँ।')),
  health: th('day', '🩺', 'hearts', 'hearts', ['#e5484d', '#18a9d8'],
    L('World Health Day', 'ലോകാരോഗ്യ ദിനം', 'विश्व स्वास्थ्य दिवस'),
    L('Set up a healthy-habits corner: sleep, water, movement and hygiene.', 'ആരോഗ്യ ശീലങ്ങളുടെ ഒരു കോർണർ ഒരുക്കൂ: ഉറക്കം, വെള്ളം, വ്യായാമം, ശുചിത്വം.', 'स्वस्थ आदतों का कोना लगाएँ: नींद, पानी, व्यायाम और स्वच्छता।')),
  ambedkar: th('national', '📘', 'stars', 'wheels', ['#2057c9', '#f6c945'],
    L('Ambedkar Jayanti', 'അംബേദ്കർ ജയന്തി', 'अंबेडकर जयंती'),
    L('Discuss equality and constitutional rights, and make sure everyone is included.', 'സമത്വവും ഭരണഘടനാ അവകാശങ്ങളും ചർച്ച ചെയ്യൂ; എല്ലാവരെയും ഉൾപ്പെടുത്തൂ.', 'समानता और संवैधानिक अधिकारों पर चर्चा करें और सबको शामिल करें।')),
  earth: th('day', '🌍', 'leaves', 'leaves', ['#22a35a', '#18a9d8'],
    L('Earth Day', 'ലോക ഭൗമദിനം', 'पृथ्वी दिवस'),
    L('Stop one kind of single-use plastic on campus.', 'ക്യാമ്പസിൽ ഒറ്റത്തവണ ഉപയോഗിക്കുന്ന ഒരു തരം പ്ലാസ്റ്റിക് ഒഴിവാക്കൂ.', 'परिसर में एक तरह का एकल-उपयोग प्लास्टिक बंद करें।')),
  mayday: th('day', '🛠️', 'confetti', 'wheels', ['#e5484d', '#f59e0b'],
    L('Happy May Day', 'മേയ് ദിനാശംസകൾ', 'मज़दूर दिवस की शुभकामनाएँ'),
    L('Thank the support staff and workers who keep your school running.', 'സ്കൂൾ പ്രവർത്തിപ്പിക്കുന്ന ജീവനക്കാരോടും തൊഴിലാളികളോടും നന്ദി പറയൂ.', 'विद्यालय को चलाने वाले कर्मचारियों और श्रमिकों का धन्यवाद करें।')),
  redcross: th('day', '⛑️', 'hearts', 'hearts', ['#e5484d', '#ffffff'],
    L('World Red Cross Day', 'ലോക റെഡ് ക്രോസ് ദിനം', 'विश्व रेड क्रॉस दिवस'),
    L('Learn basic first aid from a trained instructor.', 'പരിശീലനം ലഭിച്ച ഒരാളിൽ നിന്ന് പ്രഥമശുശ്രൂഷ പഠിക്കൂ.', 'किसी प्रशिक्षित व्यक्ति से प्राथमिक उपचार सीखें।')),
  environment: th('day', '🌱', 'leaves', 'leaves', ['#16a34a', '#84cc16'],
    L('World Environment Day', 'ലോക പരിസ്ഥിതി ദിനം', 'विश्व पर्यावरण दिवस'),
    L('Plant and protect a sapling, and sort waste at source.', 'ഒരു തൈ നട്ട് സംരക്ഷിക്കൂ; മാലിന്യം ഉറവിടത്തിൽ തന്നെ തരംതിരിക്കൂ.', 'एक पौधा लगाएँ और उसकी रक्षा करें; कचरे को स्रोत पर ही अलग करें।')),
  bloodDonor: th('day', '🩸', 'drops', 'hearts', ['#c8102e', '#ff6b6b'],
    L('World Blood Donor Day', 'ലോക രക്തദാതാ ദിനം', 'विश्व रक्तदाता दिवस'),
    L('Share donor facts and support an authorised blood bank’s awareness drive.', 'രക്തദാനത്തെക്കുറിച്ചുള്ള വസ്തുതകൾ പങ്കുവയ്ക്കൂ; അംഗീകൃത ബ്ലഡ് ബാങ്കിനൊപ്പം ബോധവൽക്കരണം നടത്തൂ.', 'रक्तदान के तथ्य साझा करें और अधिकृत ब्लड बैंक के साथ जागरूकता करें।'), { colorsFx: ['#c8102e', '#e5484d'] }),
  reading: th('day', '📚', 'stars', 'stars', ['#7c5cff', '#f59e0b'],
    L('Reading Day', 'വായനാദിനം', 'पठन दिवस'),
    L('In memory of P. N. Panicker, share a book and start a reading corner.', 'പി. എൻ. പണിക്കരുടെ സ്മരണയിൽ ഒരു പുസ്തകം പങ്കിട്ട് വായനമൂല തുടങ്ങൂ.', 'पी. एन. पणिक्कर की स्मृति में एक किताब साझा करें और पठन-कोना शुरू करें।')),
  yoga: th('day', '🧘', 'petals', 'pookalam', ['#f59e0b', '#22a35a'],
    L('International Day of Yoga', 'അന്താരാഷ്ട്ര യോഗ ദിനം', 'अंतरराष्ट्रीय योग दिवस'),
    L('Hold a calm ten-minute stretching and breathing session for everyone.', 'എല്ലാവർക്കുമായി പത്ത് മിനിറ്റ് ശാന്തമായ സ്ട്രെച്ചിംഗും ശ്വസന വ്യായാമവും നടത്തൂ.', 'सबके लिए दस मिनट का शांत स्ट्रेचिंग और श्वास अभ्यास कराएँ।')),
  kargil: th('national', '🎖️', 'tricolour', 'tricolour', SAFFRON,
    L('Kargil Vijay Diwas', 'കാർഗിൽ വിജയ ദിവസം', 'कारगिल विजय दिवस'),
    L('Remember our soldiers; write a thank-you note to a veteran.', 'സൈനികരെ സ്മരിക്കൂ; ഒരു വിമുക്തഭടന് നന്ദിക്കുറിപ്പ് എഴുതൂ.', 'सैनिकों को याद करें और किसी पूर्व सैनिक को धन्यवाद-पत्र लिखें।')),
  hiroshima: th('day', '🕊️', 'candles', 'candles', ['#64748b', '#93c5fd'],
    L('Hiroshima Day — for peace', 'ഹിരോഷിമ ദിനം — സമാധാനത്തിനായി', 'हिरोशिमा दिवस — शांति के लिए'),
    L('Fold paper cranes and talk about peace.', 'കടലാസ് കൊക്കുകളെ ഉണ്ടാക്കി സമാധാനത്തെക്കുറിച്ച് സംസാരിക്കൂ.', 'काग़ज़ के सारस बनाएँ और शांति पर बात करें।'), { calm: true }),
  youthIntl: th('day', '🤝', 'confetti', 'stars', ['#18a9d8', '#ff8a00'],
    L('International Youth Day', 'അന്താരാഷ്ട്ര യുവജന ദിനം', 'अंतरराष्ट्रीय युवा दिवस'),
    L('Let volunteers plan one youth-led action.', 'യുവജനങ്ങൾ നയിക്കുന്ന ഒരു പ്രവർത്തനം വോളണ്ടിയർമാർ ആസൂത്രണം ചെയ്യട്ടെ.', 'स्वयंसेवक युवाओं के नेतृत्व वाला एक कार्य तय करें।')),
  independence: th('national', '🇮🇳', 'tricolour', 'tricolour', SAFFRON,
    L('Happy Independence Day', 'സ്വാതന്ത്ര്യദിനാശംസകൾ', 'स्वतंत्रता दिवस की शुभकामनाएँ'),
    L('Hoist the flag with respect, then leave the ground cleaner than you found it.', 'ആദരവോടെ പതാക ഉയർത്തൂ; പരിപാടിക്കു ശേഷം മൈതാനം മുമ്പത്തേക്കാൾ വൃത്തിയാക്കൂ.', 'सम्मान से झंडा फहराएँ और मैदान को पहले से साफ़ छोड़ें।')),
  ayyankali: th('day', '📜', 'stars', 'wheels', ['#2057c9', '#c8102e'],
    L('Ayyankali Jayanti', 'അയ്യങ്കാളി ജയന്തി', 'अय्यनकाली जयंती'),
    L('Learn how Ayyankali fought for the right to education and to use public roads.', 'വിദ്യാഭ്യാസത്തിനും പൊതുവഴികൾക്കുമുള്ള അവകാശത്തിനായി അയ്യങ്കാളി നടത്തിയ പോരാട്ടം അറിയൂ.', 'जानें कि अय्यनकाली ने शिक्षा और सार्वजनिक रास्तों के अधिकार के लिए कैसे संघर्ष किया।')),
  sports: th('day', '⚽', 'confetti', 'balloons', ['#16a34a', '#f59e0b'],
    L('National Sports Day', 'ദേശീയ കായിക ദിനം', 'राष्ट्रीय खेल दिवस'),
    L('Play a fair, inclusive game where everyone gets a turn.', 'എല്ലാവർക്കും അവസരമുള്ള ന്യായമായ ഒരു കളി സംഘടിപ്പിക്കൂ.', 'ऐसा निष्पक्ष खेल खेलें जिसमें सबको बारी मिले।')),
  teachers: th('day', '🍎', 'petals', 'pookalam', ['#f59e0b', '#e5484d'],
    L('Happy Teachers’ Day', 'അധ്യാപക ദിനാശംസകൾ', 'शिक्षक दिवस की शुभकामनाएँ'),
    L('Thank a teacher in your own words.', 'സ്വന്തം വാക്കുകളിൽ ഒരു അധ്യാപകന് നന്ദി പറയൂ.', 'अपने शब्दों में किसी शिक्षक का धन्यवाद करें।')),
  literacy: th('day', '✏️', 'stars', 'stars', ['#2057c9', '#22a35a'],
    L('International Literacy Day', 'ലോക സാക്ഷരതാ ദിനം', 'अंतरराष्ट्रीय साक्षरता दिवस'),
    L('Help someone read one page today.', 'ഇന്ന് ഒരാളെ ഒരു പേജ് വായിക്കാൻ സഹായിക്കൂ.', 'आज किसी को एक पन्ना पढ़ने में मदद करें।')),
  hindi: th('day', '🔤', 'confetti', 'stars', ['#ff9933', '#2057c9'],
    L('Hindi Diwas', 'ഹിന്ദി ദിനം', 'हिन्दी दिवस की शुभकामनाएँ'),
    L('Read or recite something in Hindi with your group.', 'ഗ്രൂപ്പിൽ ഹിന്ദിയിൽ എന്തെങ്കിലും വായിക്കൂ.', 'अपने समूह में हिन्दी में कुछ पढ़ें या सुनाएँ।')),
  nssDay: th('nss', '🎡', 'wheelsFireworks', 'wheels', ['#c8102e', '#2b3990'],
    L('Happy NSS Day — Not Me But You', 'NSS ദിനാശംസകൾ — Not Me But You', 'एनएसएस दिवस की शुभकामनाएँ — Not Me But You'),
    L('Look back at the year’s service and plan one new action for the community.', 'ഈ വർഷത്തെ സേവനം വിലയിരുത്തി നാടിനായി ഒരു പുതിയ പ്രവർത്തനം ആസൂത്രണം ചെയ്യൂ.', 'वर्ष भर की सेवा को याद करें और समुदाय के लिए एक नया कार्य तय करें।')),
  elders: th('day', '👵', 'petals', 'pookalam', ['#f59e0b', '#8b5cf6'],
    L('International Day of Older Persons', 'ലോക വയോജന ദിനം', 'अंतरराष्ट्रीय वृद्धजन दिवस'),
    L('Spend time with an elder and listen to their story.', 'ഒരു മുതിർന്ന വ്യക്തിക്കൊപ്പം സമയം ചെലവഴിച്ച് അവരുടെ കഥ കേൾക്കൂ.', 'किसी बुज़ुर्ग के साथ समय बिताएँ और उनकी कहानी सुनें।')),
  gandhi: th('national', '👓', 'petals', 'wheels', ['#a16207', '#22a35a'],
    L('Gandhi Jayanti', 'ഗാന്ധി ജയന്തി', 'गांधी जयंती'),
    L('Shramadan: clean one shared place together.', 'ശ്രമദാനം: ഒരു പൊതുസ്ഥലം ഒരുമിച്ച് വൃത്തിയാക്കൂ.', 'श्रमदान: किसी एक साझा जगह को मिलकर साफ़ करें।')),
  mentalHealth: th('day', '💚', 'hearts', 'hearts', ['#16a34a', '#18a9d8'],
    L('World Mental Health Day', 'ലോക മാനസികാരോഗ്യ ദിനം', 'विश्व मानसिक स्वास्थ्य दिवस'),
    L('Build a kindness wall and remind friends that asking for help is okay.', 'കരുണയുടെ ഒരു ചുവർ ഒരുക്കൂ; സഹായം ചോദിക്കുന്നത് തെറ്റല്ലെന്ന് കൂട്ടുകാരെ ഓർമ്മിപ്പിക്കൂ.', 'दयालुता की दीवार बनाएँ और दोस्तों को याद दिलाएँ कि मदद माँगना ठीक है।')),
  food: th('day', '🌾', 'leaves', 'leaves', ['#ca8a04', '#16a34a'],
    L('World Food Day', 'ലോക ഭക്ഷ്യ ദിനം', 'विश्व खाद्य दिवस'),
    L('Check food waste at lunch and plan how to reduce it.', 'ഉച്ചഭക്ഷണത്തിലെ ഭക്ഷ്യമാലിന്യം കണക്കാക്കി കുറയ്ക്കാൻ പദ്ധതിയിടൂ.', 'दोपहर के भोजन की बर्बादी जाँचें और उसे घटाने की योजना बनाएँ।')),
  unity: th('national', '🤝', 'tricolour', 'tricolour', SAFFRON,
    L('National Unity Day', 'ദേശീയ ഐക്യ ദിനം', 'राष्ट्रीय एकता दिवस'),
    L('Join a unity run or walk and take the pledge.', 'ഐക്യ ഓട്ടത്തിലോ നടത്തത്തിലോ പങ്കുചേർന്ന് പ്രതിജ്ഞയെടുക്കൂ.', 'एकता दौड़ या पदयात्रा में शामिल हों और शपथ लें।')),
  piravi: th('national', '🌴', 'petals', 'konna', ['#16a34a', '#f6c945'],
    L('Happy Kerala Piravi', 'കേരളപ്പിറവി ദിനാശംസകൾ', 'केरल पिरवी की शुभकामनाएँ'),
    L('Share one thing you love about Kerala, then do something to protect it.', 'കേരളത്തിൽ നിങ്ങൾ സ്നേഹിക്കുന്ന ഒന്ന് പങ്കുവയ്ക്കൂ; അതിനെ സംരക്ഷിക്കാൻ എന്തെങ്കിലും ചെയ്യൂ.', 'केरल की अपनी कोई प्रिय बात बताएँ और उसे बचाने के लिए कुछ करें।')),
  education: th('day', '🎓', 'stars', 'stars', ['#2057c9', '#f59e0b'],
    L('National Education Day', 'ദേശീയ വിദ്യാഭ്യാസ ദിനം', 'राष्ट्रीय शिक्षा दिवस'),
    L('Help a younger student with a lesson.', 'ഒരു ഇളയ വിദ്യാർത്ഥിയെ പാഠത്തിൽ സഹായിക്കൂ.', 'किसी छोटे विद्यार्थी की पढ़ाई में मदद करें।')),
  children: th('day', '🎈', 'balloons', 'balloons', ['#ec4899', '#18a9d8'],
    L('Happy Children’s Day', 'ശിശുദിനാശംസകൾ', 'बाल दिवस की शुभकामनाएँ'),
    L('Run a child-friendly activity with games and stories.', 'കളികളും കഥകളുമായി കുട്ടികൾക്കായി ഒരു പരിപാടി നടത്തൂ.', 'खेल और कहानियों वाला बच्चों का कार्यक्रम करें।')),
  constitution: th('national', '⚖️', 'tricolour', 'wheels', ['#2b3990', '#ff9933'],
    L('Constitution Day', 'ഭരണഘടനാ ദിനം', 'संविधान दिवस'),
    L('Read the Preamble and hold a short civic quiz.', 'ആമുഖം വായിച്ച് ഒരു ചെറിയ പൗരബോധ ക്വിസ് നടത്തൂ.', 'प्रस्तावना पढ़ें और एक छोटी नागरिक प्रश्नोत्तरी करें।')),
  aids: th('day', '🎗️', 'ribbons', 'ribbons', ['#c8102e', '#ff6b6b'],
    L('World AIDS Day', 'ലോക എയ്ഡ്സ് ദിനം', 'विश्व एड्स दिवस'),
    L('Share facts, not fear, and stand against stigma.', 'ഭയമല്ല, വസ്തുതകൾ പങ്കുവയ്ക്കൂ; വിവേചനത്തിനെതിരെ നിൽക്കൂ.', 'डर नहीं, तथ्य साझा करें और भेदभाव के ख़िलाफ़ खड़े हों।')),
  disability: th('day', '♿', 'hearts', 'hearts', ['#2057c9', '#f59e0b'],
    L('International Day of Persons with Disabilities', 'ലോക ഭിന്നശേഷി ദിനം', 'अंतरराष्ट्रीय दिव्यांगजन दिवस'),
    L('Check one building or event for accessibility and fix what you can.', 'ഒരു കെട്ടിടമോ പരിപാടിയോ എല്ലാവർക്കും പ്രാപ്യമാണോ എന്ന് പരിശോധിച്ച് കഴിയുന്നത് ശരിയാക്കൂ.', 'किसी भवन या कार्यक्रम की सुगमता जाँचें और जो हो सके, सुधारें।')),
  volunteer: th('nss', '🙌', 'hearts', 'hearts', ['#c8102e', '#2b3990'],
    L('International Volunteer Day', 'അന്താരാഷ്ട്ര സന്നദ്ധസേവക ദിനം', 'अंतरराष्ट्रीय स्वयंसेवक दिवस'),
    L('Recognise volunteers for the specific things they did.', 'വോളണ്ടിയർമാർ ചെയ്ത പ്രവർത്തനങ്ങൾ എടുത്തുപറഞ്ഞ് അവരെ അഭിനന്ദിക്കൂ.', 'स्वयंसेवकों के किए ख़ास कामों के लिए उन्हें सम्मानित करें।')),
  rights: th('day', '⚖️', 'stars', 'wheels', ['#2057c9', '#18a9d8'],
    L('Human Rights Day', 'മനുഷ്യാവകാശ ദിനം', 'मानवाधिकार दिवस'),
    L('Talk about one right and the responsibility that goes with it.', 'ഒരു അവകാശവും അതിനൊപ്പമുള്ള ഉത്തരവാദിത്തവും ചർച്ച ചെയ്യൂ.', 'किसी एक अधिकार और उससे जुड़ी ज़िम्मेदारी पर बात करें।')),
  maths: th('day', '➗', 'stars', 'stars', ['#7c5cff', '#18a9d8'],
    L('National Mathematics Day', 'ദേശീയ ഗണിത ദിനം', 'राष्ट्रीय गणित दिवस'),
    L('Solve a puzzle together in honour of Srinivasa Ramanujan.', 'ശ്രീനിവാസ രാമാനുജന്റെ സ്മരണയ്ക്കായി ഒരുമിച്ച് ഒരു ഗണിത പസിൽ പരിഹരിക്കൂ.', 'श्रीनिवास रामानुजन की स्मृति में मिलकर कोई पहेली हल करें।')),
  christmas: th('festival', '🎄', 'snow', 'snow', ['#c8102e', '#15803d'],
    L('Merry Christmas', 'ക്രിസ്മസ് ആശംസകൾ', 'क्रिसमस की शुभकामनाएँ'),
    L('Share joy: run a gift or food drive, or visit an old-age home with permission.', 'സന്തോഷം പങ്കിടൂ: സമ്മാന-ഭക്ഷണ ശേഖരണം നടത്തൂ, അല്ലെങ്കിൽ അനുമതിയോടെ ഒരു വൃദ്ധസദനം സന്ദർശിക്കൂ.', 'खुशी बाँटें: उपहार या भोजन संग्रह करें, या अनुमति लेकर वृद्धाश्रम जाएँ।')),
  onam: th('festival', '🌼', 'petals', 'pookalam', ['#f7b500', '#ff7b00'],
    L('Happy Onam', 'ഓണാശംസകൾ', 'ओणम की शुभकामनाएँ'),
    L('Make a pookalam with local flowers and keep the Onam sadya zero-waste.', 'നാടൻ പൂക്കൾ കൊണ്ട് പൂക്കളമിടൂ; ഓണസദ്യ മാലിന്യരഹിതമാക്കൂ.', 'स्थानीय फूलों से पूक्कलम बनाएँ और ओणम भोज को कचरा-मुक्त रखें।')),
  thiruvonam: th('festival', '🌼', 'petals', 'pookalam', ['#f7b500', '#ff7b00'],
    L('Happy Thiruvonam', 'തിരുവോണാശംസകൾ', 'तिरुवोणम की शुभकामनाएँ'),
    L('Share the Onam sadya with someone who might celebrate alone.', 'ഒറ്റയ്ക്ക് ഓണം ആഘോഷിക്കേണ്ടി വരുന്ന ഒരാളുമായി ഓണസദ്യ പങ്കിടൂ.', 'जो अकेले ओणम मना सकता हो, उसके साथ भोज बाँटें।')),
  vishu: th('festival', '🌻', 'konna', 'konna', ['#eab308', '#16a34a'],
    L('Happy Vishu', 'വിഷു ആശംസകൾ', 'विशु की शुभकामनाएँ'),
    L('Plant a konna or a fruit sapling for the new year.', 'പുതുവർഷത്തിനായി ഒരു കണിക്കൊന്നയോ ഫലവൃക്ഷത്തൈയോ നടൂ.', 'नए साल के लिए अमलतास या कोई फलदार पौधा लगाएँ।')),
  fitr: th('festival', '🌙', 'crescent', 'crescent', ['#0f766e', '#f6c945'],
    L('Eid Mubarak', 'ഈദ് മുബാറക് — ചെറിയ പെരുന്നാൾ ആശംസകൾ', 'ईद मुबारक'),
    L('Share food and make sure no neighbour is left alone.', 'ഭക്ഷണം പങ്കിടൂ; ഒരു അയൽക്കാരനും ഒറ്റയ്ക്കാകുന്നില്ലെന്ന് ഉറപ്പാക്കൂ.', 'भोजन बाँटें और ध्यान रखें कि कोई पड़ोसी अकेला न रहे।')),
  adha: th('festival', '🌙', 'crescent', 'crescent', ['#0f766e', '#f6c945'],
    L('Eid al-Adha Mubarak', 'ബലിപെരുന്നാൾ ആശംസകൾ', 'ईद-उल-अज़हा मुबारक'),
    L('Share with people in need and keep the surroundings clean.', 'ആവശ്യക്കാരുമായി പങ്കുവയ്ക്കൂ; പരിസരം വൃത്തിയായി സൂക്ഷിക്കൂ.', 'ज़रूरतमंदों के साथ बाँटें और आसपास सफ़ाई रखें।')),
  milad: th('festival', '🌙', 'crescent', 'crescent', ['#15803d', '#f6c945'],
    L('Milad-un-Nabi greetings', 'നബിദിനാശംസകൾ', 'मिलाद-उन-नबी मुबारक'),
    L('A day for kindness: help someone quietly.', 'കാരുണ്യത്തിന്റെ ദിനം: ആരെയെങ്കിലും നിശ്ശബ്ദമായി സഹായിക്കൂ.', 'दया का दिन: किसी की चुपचाप मदद करें।')),
  deepavali: th('festival', '🪔', 'diyas', 'diyas', ['#f59e0b', '#c2410c'],
    L('Happy Deepavali', 'ദീപാവലി ആശംസകൾ', 'दीपावली की शुभकामनाएँ'),
    L('Light lamps, skip loud crackers, and keep pets and birds safe.', 'ദീപങ്ങൾ തെളിക്കൂ; വലിയ ശബ്ദമുള്ള പടക്കങ്ങൾ ഒഴിവാക്കൂ; വളർത്തുമൃഗങ്ങളെയും പക്ഷികളെയും സംരക്ഷിക്കൂ.', 'दीये जलाएँ, तेज़ पटाखों से बचें और पालतू जानवरों व पक्षियों को सुरक्षित रखें।')),
  vidyarambham: th('festival', '🖋️', 'petals', 'pookalam', ['#f59e0b', '#c8102e'],
    L('Vijayadashami and Vidyarambham greetings', 'വിജയദശമി, വിദ്യാരംഭം ആശംസകൾ', 'विजयदशमी की शुभकामनाएँ'),
    L('Gift a book, or help a child begin learning.', 'ഒരു പുസ്തകം സമ്മാനിക്കൂ, അല്ലെങ്കിൽ ഒരു കുട്ടിയെ പഠനം തുടങ്ങാൻ സഹായിക്കൂ.', 'किसी को किताब भेंट करें या किसी बच्चे को पढ़ना शुरू करने में मदद करें।')),
  goodFriday: th('festival', '✝️', 'candles', 'candles', ['#6b21a8', '#64748b'],
    L('Good Friday', 'ദുഃഖവെള്ളി', 'गुड फ्राइडे'),
    L('A quiet day: reflect, and serve someone without expecting anything back.', 'ശാന്തമായി ചിന്തിക്കാനുള്ള ദിനം; പ്രതിഫലം പ്രതീക്ഷിക്കാതെ ഒരാളെ സേവിക്കൂ.', 'शांत दिन: विचार करें और बिना अपेक्षा किसी की सेवा करें।'), { calm: true }),
  easter: th('festival', '🌷', 'petals', 'pookalam', ['#a855f7', '#f6c945'],
    L('Happy Easter', 'ഈസ്റ്റർ ആശംസകൾ', 'ईस्टर की शुभकामनाएँ'),
    L('A day of hope: check on someone who needs support.', 'പ്രത്യാശയുടെ ദിനം: സഹായം വേണ്ട ഒരാളുടെ വിവരം അന്വേഷിക്കൂ.', 'आशा का दिन: जिसे सहारे की ज़रूरत हो, उसका हाल पूछें।')),
  // Kerala's weather seasons
  cool: th('season', '🌫️', 'mist', 'stars', ['#38bdf8', '#94a3b8'],
    L('Cool season', 'മഞ്ഞുകാലം', 'ठंड का मौसम'),
    L('Dry, cool days: save water now, because summer is coming.', 'തണുപ്പും വരൾച്ചയും തുടങ്ങുന്ന കാലം: വേനൽ വരുന്നു, ഇപ്പോഴേ ജലം സംരക്ഷിക്കൂ.', 'सूखे, ठंडे दिन: गर्मी आने वाली है, अभी से पानी बचाएँ।')),
  summer: th('season', '☀️', 'konna', 'sun', ['#f59e0b', '#ef4444'],
    L('Summer', 'വേനൽക്കാലം', 'गर्मी का मौसम'),
    L('Keep a water bowl for birds and offer drinking water to people working outdoors.', 'പക്ഷികൾക്ക് ഒരു പാത്രം വെള്ളം വയ്ക്കൂ; പുറത്ത് ജോലി ചെയ്യുന്നവർക്ക് കുടിവെള്ളം നൽകൂ.', 'पक्षियों के लिए पानी का बर्तन रखें और बाहर काम करने वालों को पानी दें।')),
  monsoon: th('season', '🌧️', 'rain', 'clouds', ['#2563eb', '#0891b2'],
    L('Monsoon (Edavappathi)', 'കാലവർഷം (ഇടവപ്പാതി)', 'मानसून'),
    L('Remove standing water so mosquitoes cannot breed, and clear blocked drains safely.', 'കൊതുക് പെരുകാതിരിക്കാൻ കെട്ടിനിൽക്കുന്ന വെള്ളം ഒഴിവാക്കൂ; അടഞ്ഞ ഓടകൾ സുരക്ഷിതമായി വൃത്തിയാക്കൂ.', 'मच्छर न पनपें, इसलिए रुका पानी हटाएँ और बंद नालियाँ सुरक्षित रूप से साफ़ करें।')),
  thulavarsham: th('season', '⛈️', 'rain', 'clouds', ['#4f46e5', '#0ea5e9'],
    L('Thulavarsham rains', 'തുലാവർഷം', 'लौटता मानसून'),
    L('During lightning, stay indoors and unplug devices.', 'ഇടിമിന്നൽ സമയത്ത് വീടിനകത്ത് തുടരൂ; വൈദ്യുത ഉപകരണങ്ങളുടെ പ്ലഗ് ഊരിയിടൂ.', 'बिजली कड़कते समय घर के अंदर रहें और उपकरणों के प्लग निकाल दें।'))
};

/* Plain names, used where a greeting would read oddly (lists of coming days). */
const NAMES = {
  newyear: L('New Year', 'പുതുവർഷം', 'नव वर्ष'), newyearEve: L('New Year’s Eve', 'പുതുവർഷത്തലേന്ന്', 'नए साल की पूर्व संध्या'),
  sankranti: L('Makar Sankranti and Pongal', 'മകര സംക്രാന്തി, പൊങ്കൽ', 'मकर संक्रांति और पोंगल'), republic: L('Republic Day', 'റിപ്പബ്ലിക് ദിനം', 'गणतंत्र दिवस'),
  martyrs: L('Martyrs’ Day', 'രക്തസാക്ഷി ദിനം', 'शहीद दिवस'), women: L('Women’s Day', 'വനിതാ ദിനം', 'महिला दिवस'), mayday: L('May Day', 'മേയ് ദിനം', 'मज़दूर दिवस'),
  hiroshima: L('Hiroshima Day', 'ഹിരോഷിമ ദിനം', 'हिरोशिमा दिवस'), independence: L('Independence Day', 'സ്വാതന്ത്ര്യദിനം', 'स्वतंत्रता दिवस'),
  teachers: L('Teachers’ Day', 'അധ്യാപക ദിനം', 'शिक्षक दिवस'), nssDay: L('NSS Day', 'NSS ദിനം', 'एनएसएस दिवस'),
  piravi: L('Kerala Piravi', 'കേരളപ്പിറവി', 'केरल पिरवी'), children: L('Children’s Day', 'ശിശുദിനം', 'बाल दिवस'),
  christmas: L('Christmas', 'ക്രിസ്മസ്', 'क्रिसमस'), onam: L('Onam', 'ഓണം', 'ओणम'), thiruvonam: L('Thiruvonam', 'തിരുവോണം', 'तिरुवोणम'),
  vishu: L('Vishu', 'വിഷു', 'विशु'), fitr: L('Eid al-Fitr', 'ചെറിയ പെരുന്നാൾ', 'ईद-उल-फ़ित्र'), adha: L('Eid al-Adha', 'ബലിപെരുന്നാൾ', 'ईद-उल-अज़हा'),
  milad: L('Milad-un-Nabi', 'നബിദിനം', 'मिलाद-उन-नबी'), deepavali: L('Deepavali', 'ദീപാവലി', 'दीपावली'),
  vidyarambham: L('Vijayadashami', 'വിജയദശമി', 'विजयदशमी'), easter: L('Easter', 'ഈസ്റ്റർ', 'ईस्टर')
};
const EARLY = { eid: L('Eid is near', 'പെരുന്നാൾ അടുത്തെത്തി', 'ईद आने वाली है'), milad: L('Milad-un-Nabi is near', 'നബിദിനം അടുത്തെത്തി', 'मिलाद-उन-नबी निकट है') };

const FIXED = {
  '01-01': 'newyear', '01-12': 'youth', '01-14': 'sankranti', '01-25': 'voters', '01-26': 'republic', '01-30': 'martyrs',
  '02-04': 'cancer', '02-28': 'science', '03-08': 'women', '03-21': 'forest', '03-22': 'water', '04-07': 'health',
  '04-14': 'ambedkar', '04-22': 'earth', '05-01': 'mayday', '05-08': 'redcross', '06-05': 'environment',
  '06-14': 'bloodDonor', '06-19': 'reading', '06-21': 'yoga', '07-26': 'kargil', '08-06': 'hiroshima',
  '08-12': 'youthIntl', '08-15': 'independence', '08-28': 'ayyankali', '08-29': 'sports', '09-05': 'teachers',
  '09-08': 'literacy', '09-14': 'hindi', '09-24': 'nssDay', '10-01': 'elders', '10-02': 'gandhi',
  '10-10': 'mentalHealth', '10-16': 'food', '10-31': 'unity', '11-01': 'piravi', '11-11': 'education',
  '11-14': 'children', '11-26': 'constitution', '12-01': 'aids', '12-03': 'disability', '12-05': 'volunteer',
  '12-10': 'rights', '12-22': 'maths', '12-31': 'newyearEve'
};

/* Checked dates. Eid and Nabi days depend on moon sighting, so they cover a day either side. */
const MOVABLE = {
  onam: { 2027: '2027-09-12', 2028: '2028-09-01', 2029: '2029-08-22', 2030: '2030-09-09' },
  vishu: { 2027: '2027-04-15', 2028: '2028-04-14', 2029: '2029-04-14', 2030: '2030-04-15' },
  fitr: { 2027: '2027-03-10', 2028: '2028-02-27', 2029: '2029-02-15', 2030: '2030-02-05' },
  adha: { 2027: '2027-05-17', 2028: '2028-05-05', 2029: '2029-04-24', 2030: '2030-04-13' },
  milad: { 2027: '2027-08-15', 2028: '2028-08-03' },
  deepavali: { 2027: '2027-10-29', 2028: '2028-10-17', 2029: '2029-11-05', 2030: '2030-10-26' },
  vidyarambham: { 2027: ['2027-10-09', '2027-10-10'], 2028: ['2028-09-27', '2028-09-28'], 2029: ['2029-10-16'], 2030: ['2030-10-06'] }
};

const CATEGORY = [
  [/water|ocean|drown|wetland|tsunami/i, 'water'], [/environment|earth|forest|wildlife|bee\b|biological|ozone|cleanup|clean air|mountain|soil|waste|desert|pulses|cities/i, 'nature'],
  [/health|\btb\b|malaria|cancer|hepatitis|tobacco|mental|autism|aids|patient|breastfeeding|drug|food safety|epidemic|diabetes|down syndrome|disabilit|yoga|meditation|braille|toilet/i, 'care'],
  [/peace|human|right|democracy|justice|discrimination|refugee|migrant|slave|genocide|violence|terror|disappear|holocaust|coexist|fraternity|solidarity|friendship|nuclear|corruption|women|girls|elder|labour|indigenous|rural/i, 'peace'],
  [/science|technology|space|radio|math|information|copyright|book|literacy|education|language|translation|asteroid|moon|heritage|creativity|light|telecommunication|meteorolog|aviation|army|voters|diaspora|bharatiya/i, 'learn'],
  [/youth|child|play|happiness|sport|football|bicycle|chess|skill|jazz|tea\b|coffee|tourism|parents|famil/i, 'joy']
];
const GENERIC = {
  water: ['💧', 'drops', 'waves', ['#18a9d8', '#2057c9'], L('Save water and keep water sources clean.', 'ജലം സംരക്ഷിക്കൂ; ജലസ്രോതസ്സുകൾ വൃത്തിയായി സൂക്ഷിക്കൂ.', 'पानी बचाएँ और जल-स्रोत साफ़ रखें।')],
  nature: ['🌿', 'leaves', 'leaves', ['#16a34a', '#84cc16'], L('Do one small thing for nature today.', 'ഇന്ന് പ്രകൃതിക്കായി ഒരു ചെറിയ കാര്യം ചെയ്യൂ.', 'आज प्रकृति के लिए एक छोटा काम करें।')],
  care: ['💗', 'hearts', 'hearts', ['#e5484d', '#ec4899'], L('Share one verified health fact and where to get help.', 'സ്ഥിരീകരിച്ച ഒരു ആരോഗ്യ അറിവും സഹായം എവിടെ കിട്ടുമെന്നും പങ്കുവയ്ക്കൂ.', 'एक सत्यापित स्वास्थ्य-जानकारी और मदद कहाँ मिले, यह बताएँ।')],
  peace: ['🕊️', 'stars', 'wheels', ['#38bdf8', '#2b3990'], L('Listen with respect to someone whose view is different.', 'വ്യത്യസ്ത അഭിപ്രായമുള്ള ഒരാളെ ആദരവോടെ കേൾക്കൂ.', 'अलग राय रखने वाले को आदर से सुनें।')],
  learn: ['💡', 'stars', 'stars', ['#7c5cff', '#18a9d8'], L('Learn one new fact and teach it to a friend.', 'പുതിയൊരു വസ്തുത പഠിച്ച് ഒരു കൂട്ടുകാരനെ പഠിപ്പിക്കൂ.', 'एक नया तथ्य सीखें और किसी मित्र को सिखाएँ।')],
  joy: ['🎉', 'confetti', 'balloons', ['#f59e0b', '#ec4899'], L('Make someone smile with a small activity.', 'ചെറിയൊരു പ്രവൃത്തിയിലൂടെ ആരുടെയെങ്കിലും മുഖത്ത് ചിരി വിരിയിക്കൂ.', 'किसी छोटे काम से किसी के चेहरे पर मुस्कान लाएँ।')],
  other: ['✨', 'stars', 'stars', ['#2057c9', '#f6c945'], L('Mark the day with one small act of service.', 'ഒരു ചെറിയ സേവനത്തിലൂടെ ഈ ദിനം അടയാളപ്പെടുത്തൂ.', 'एक छोटी सेवा से इस दिन को यादगार बनाएँ।')]
};

/* ---------- date helpers ---------- */
const pad = n => String(n).padStart(2, '0');
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const mdOf = d => `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayNumber = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 86400000; };
const plusDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
function easterSunday(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1, 12);
}
function weatherSeason(d) {
  const m = d.getMonth() + 1;
  return m >= 3 && m <= 5 ? 'summer' : m >= 6 && m <= 9 ? 'monsoon' : m === 10 || m === 11 ? 'thulavarsham' : 'cool';
}
function listedObservance(md) {
  try {
    // These lists live in the main page script; they are not available before it has run.
    const own = typeof nss !== 'undefined' ? nss.find(x => x[0] === md) : null;
    if (own) return own[1];
    if (typeof intl !== 'undefined' && intl[md]) return intl[md];
  } catch (_) {}
  return '';
}

function matches(date) {
  const found = [], iso = isoOf(date), md = mdOf(date), y = date.getFullYear(), today = dayNumber(iso);
  const add = (id, extra) => found.push({ id, ...THEMES[id], ...extra });
  if (FIXED[md]) add(FIXED[md]);
  if (md === '01-15') add('sankranti');
  if (md >= '12-20' && md <= '12-26') add('christmas');
  const diff = key => { const s = MOVABLE[key][y]; return s ? today - dayNumber(s) : null; };
  const onam = diff('onam');
  if (onam !== null && onam >= -9 && onam <= 1) add(onam === 0 ? 'thiruvonam' : 'onam');
  for (const key of ['vishu', 'deepavali']) if (diff(key) === 0) add(key);
  for (const key of ['fitr', 'adha', 'milad']) {
    const n = diff(key);
    if (n !== null && n >= -1 && n <= 1) add(key, n < 0 ? { early: true } : undefined);
  }
  if ((MOVABLE.vidyarambham[y] || []).includes(iso)) add('vidyarambham');
  const easter = dayNumber(isoOf(easterSunday(y)));
  if (today === easter) add('easter');
  if (today === easter - 2) add('goodFriday');
  const listed = listedObservance(md);
  if (listed && !found.some(t => t.kind !== 'festival')) {
    const category = (CATEGORY.find(([re]) => re.test(listed)) || [null, 'other'])[1];
    const [icon, fx, deco, colors, idea] = GENERIC[category];
    found.push({ id: 'listed:' + md, kind: 'other', icon, fx, deco, colors, idea, listed, greet: null });
  }
  found.sort((a, b) => PRIORITY[b.kind] - PRIORITY[a.kind]);
  const season = weatherSeason(date);
  found.push({ id: season, ...THEMES[season] });
  return found;
}

/* ---------- language ---------- */
function lang() {
  const l = document.documentElement.lang;
  if (l === 'ml' || l === 'hi') return l;
  try { if (typeof S !== 'undefined' && (S.settings.lang === 'ml' || S.settings.lang === 'hi')) return S.settings.lang; } catch (_) {}
  return 'en';
}
function greetingOf(t, l) {
  if (t.listed) return window.NSS393_I18N?.t?.(t.listed, l) || t.listed;
  if (t.early) return EARLY[t.id === 'milad' ? 'milad' : 'eid'][l];
  return t.greet[l] || t.greet.en;
}
const nameOf = (t, l) => NAMES[t.id]?.[l] || greetingOf(t, l);
const TXT = {
  en: { also: 'Also today', coming: 'Coming up', tomorrow: 'tomorrow', inDays: n => `in ${n} days`, idea: 'Service idea', add: 'Add idea to plan', added: 'Added to your plan', play: 'Play the animation', label: 'Seasonal themes', on: 'On — colours, header art and gentle animation', calm: 'Calm — colours and header art only', off: 'Off', preview: 'Preview a theme', todayTheme: 'Today’s theme' },
  ml: { also: 'ഇന്നുതന്നെ', coming: 'വരാനിരിക്കുന്നവ', tomorrow: 'നാളെ', inDays: n => `${n} ദിവസത്തിനുള്ളിൽ`, idea: 'സേവന ആശയം', add: 'ആശയം പ്ലാനിൽ ചേർക്കുക', added: 'നിങ്ങളുടെ പ്ലാനിൽ ചേർത്തു', play: 'ആനിമേഷൻ കാണുക', label: 'ഋതു-ഉത്സവ തീമുകൾ', on: 'ഓൺ — നിറങ്ങൾ, ഹെഡർ ചിത്രം, ലഘു ആനിമേഷൻ', calm: 'ശാന്തം — നിറങ്ങളും ഹെഡർ ചിത്രവും മാത്രം', off: 'ഓഫ്', preview: 'ഒരു തീം കണ്ടുനോക്കുക', todayTheme: 'ഇന്നത്തെ തീം' },
  hi: { also: 'आज यह भी', coming: 'आने वाले दिन', tomorrow: 'कल', inDays: n => `${n} दिन बाद`, idea: 'सेवा सुझाव', add: 'सुझाव योजना में जोड़ें', added: 'आपकी योजना में जोड़ा गया', play: 'एनिमेशन चलाएँ', label: 'मौसमी और त्योहार थीम', on: 'चालू — रंग, हेडर कला और हल्का एनिमेशन', calm: 'शांत — केवल रंग और हेडर कला', off: 'बंद', preview: 'कोई थीम देखें', todayTheme: 'आज की थीम' }
};

/* ---------- preferences ---------- */
const read = (store, key) => { try { return store.getItem(key); } catch (_) { return null; } };
const write = (store, key, value) => { try { store.setItem(key, value); } catch (_) {} };
const mode = () => { const m = read(localStorage, MODE_KEY); return m === 'off' || m === 'calm' ? m : 'on'; };
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let previewId = '';
function current(date = new Date()) {
  const list = matches(date);
  if (previewId && THEMES[previewId]) return [{ id: previewId, ...THEMES[previewId] }];
  return list;
}

function upcoming(from = new Date(), count = 3) {
  const out = [], seen = new Set(matches(from).map(t => t.id));
  seen.add('thiruvonam');
  for (let i = 1; i <= 200 && out.length < count; i++) {
    const date = plusDays(from, i);
    const t = matches(date).find(x => (x.kind === 'festival' && !x.early) || x.kind === 'national' || x.kind === 'nss');
    if (t && !seen.has(t.id)) { seen.add(t.id); out.push({ date, days: i, theme: t }); }
  }
  return out;
}

/* ---------- particle effects ---------- */
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];
function sprite(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size * 2;
  const g = c.getContext('2d');
  g.scale(2, 2);
  draw(g, size);
  return c;
}
const PATHS = {
  flake(g, s) {
    const r = s / 2;
    g.translate(r, r); g.strokeStyle = '#6fa8f5'; g.lineCap = 'round'; g.lineWidth = s * .09;
    for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * .9); g.moveTo(0, -r * .5); g.lineTo(r * .22, -r * .72); g.moveTo(0, -r * .5); g.lineTo(-r * .22, -r * .72); g.stroke(); }
    g.strokeStyle = '#ffffff'; g.lineWidth = s * .035;
    for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * .86); g.stroke(); }
  },
  snowdot(g, s) { const r = s / 2, f = g.createRadialGradient(r, r, 0, r, r, r); f.addColorStop(0, '#ffffff'); f.addColorStop(.55, '#cfe4ff'); f.addColorStop(1, 'rgba(120,170,240,0)'); g.fillStyle = f; g.fillRect(0, 0, s, s); },
  petal(g, s, color) { g.fillStyle = color; g.strokeStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.moveTo(s / 2, s * .04); g.bezierCurveTo(s * .95, s * .25, s * .8, s * .8, s / 2, s * .96); g.bezierCurveTo(s * .2, s * .8, s * .05, s * .25, s / 2, s * .04); g.fill(); g.stroke(); },
  blossom(g, s, color) { g.translate(s / 2, s / 2); g.fillStyle = color; for (let i = 0; i < 5; i++) { g.rotate(Math.PI * .4); g.beginPath(); g.ellipse(0, -s * .26, s * .17, s * .25, 0, 0, 7); g.fill(); } g.fillStyle = '#b45309'; g.beginPath(); g.arc(0, 0, s * .1, 0, 7); g.fill(); },
  leaf(g, s, color) { g.fillStyle = color; g.beginPath(); g.moveTo(s * .08, s * .92); g.quadraticCurveTo(s * .02, s * .18, s * .92, s * .08); g.quadraticCurveTo(s * .84, s * .96, s * .08, s * .92); g.fill(); g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = s * .04; g.beginPath(); g.moveTo(s * .12, s * .88); g.quadraticCurveTo(s * .45, s * .5, s * .82, s * .18); g.stroke(); },
  drop(g, s, color) { g.fillStyle = color; g.beginPath(); g.moveTo(s / 2, s * .04); g.bezierCurveTo(s * .62, s * .34, s * .84, s * .46, s * .84, s * .66); g.arc(s / 2, s * .66, s * .34, 0, Math.PI); g.bezierCurveTo(s * .16, s * .46, s * .38, s * .34, s / 2, s * .04); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(s * .38, s * .62, s * .08, 0, 7); g.fill(); },
  chip(g, s, color) { g.fillStyle = color; g.fillRect(s * .2, s * .3, s * .6, s * .4); if (color === '#ffffff') { g.strokeStyle = '#c7d2e5'; g.strokeRect(s * .2, s * .3, s * .6, s * .4); } },
  heart(g, s, color) { g.fillStyle = color; g.beginPath(); g.moveTo(s / 2, s * .9); g.bezierCurveTo(s * -.1, s * .5, s * .12, s * .06, s / 2, s * .32); g.bezierCurveTo(s * .88, s * .06, s * 1.1, s * .5, s / 2, s * .9); g.fill(); },
  star(g, s, color) { g.fillStyle = color; g.translate(s / 2, s / 2); g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .12 : s * .48; g.lineTo(Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r); } g.fill(); },
  moon(g, s, color) { g.fillStyle = color; g.beginPath(); g.arc(s * .46, s * .5, s * .42, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(s * .66, s * .4, s * .36, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; PATHS.tinyStar(g, s * .78, s * .46, s * .13, color); },
  tinyStar(g, x, y, r, color) { g.fillStyle = color; g.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); },
  diya(g, s) { const f = g.createRadialGradient(s / 2, s * .34, 1, s / 2, s * .34, s * .34); f.addColorStop(0, 'rgba(255,220,120,.95)'); f.addColorStop(1, 'rgba(255,160,40,0)'); g.fillStyle = f; g.fillRect(0, 0, s, s * .7); g.fillStyle = '#ffb020'; g.beginPath(); g.moveTo(s / 2, s * .14); g.quadraticCurveTo(s * .66, s * .42, s / 2, s * .52); g.quadraticCurveTo(s * .34, s * .42, s / 2, s * .14); g.fill(); g.fillStyle = '#fff6c2'; g.beginPath(); g.ellipse(s / 2, s * .42, s * .05, s * .08, 0, 0, 7); g.fill(); g.fillStyle = '#b4532a'; g.beginPath(); g.moveTo(s * .14, s * .56); g.quadraticCurveTo(s / 2, s * .98, s * .86, s * .56); g.closePath(); g.fill(); g.strokeStyle = '#f6c945'; g.lineWidth = s * .04; g.beginPath(); g.moveTo(s * .14, s * .56); g.lineTo(s * .86, s * .56); g.stroke(); },
  balloon(g, s, color) { g.fillStyle = color; g.beginPath(); g.ellipse(s / 2, s * .36, s * .26, s * .33, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(s * .46, s * .72); g.lineTo(s * .54, s * .72); g.lineTo(s / 2, s * .67); g.fill(); g.strokeStyle = '#64748b'; g.lineWidth = s * .02; g.beginPath(); g.moveTo(s / 2, s * .72); g.quadraticCurveTo(s * .62, s * .84, s / 2, s * .99); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(s * .4, s * .25, s * .05, s * .09, .5, 0, 7); g.fill(); },
  kite(g, s, color) { g.fillStyle = color; g.beginPath(); g.moveTo(s / 2, s * .03); g.lineTo(s * .8, s * .33); g.lineTo(s / 2, s * .68); g.lineTo(s * .2, s * .33); g.closePath(); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = s * .025; g.beginPath(); g.moveTo(s / 2, s * .03); g.lineTo(s / 2, s * .68); g.moveTo(s * .2, s * .33); g.lineTo(s * .8, s * .33); g.stroke(); g.strokeStyle = color; g.beginPath(); g.moveTo(s / 2, s * .68); g.bezierCurveTo(s * .72, s * .78, s * .28, s * .86, s * .55, s * .99); g.stroke(); },
  ribbon(g, s, color) { g.strokeStyle = color; g.lineWidth = s * .14; g.lineCap = 'butt'; g.beginPath(); g.moveTo(s * .28, s * .92); g.bezierCurveTo(s * .72, s * .42, s * .86, s * .1, s / 2, s * .1); g.bezierCurveTo(s * .14, s * .1, s * .28, s * .42, s * .72, s * .92); g.stroke(); },
  wheel(g, s, color) { g.translate(s / 2, s / 2); g.strokeStyle = color; g.lineWidth = s * .08; g.beginPath(); g.arc(0, 0, s * .42, 0, 7); g.stroke(); g.lineWidth = s * .05; for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * .42); g.stroke(); } g.fillStyle = color; g.beginPath(); g.arc(0, 0, s * .1, 0, 7); g.fill(); }
};
const sprites = (name, colors, size = 28) => colors.map(c => sprite(size, (g, s) => PATHS[name](g, s, c)));

/* Generic drifting particles: falls or rises, sways, spins and can flip like paper. */
function drift(W, H, o) {
  const make = (initial) => {
    const size = rnd(o.size[0], o.size[1]);
    return {
      x: rnd(-20, W + 20), y: initial ? (o.rise ? rnd(H * .35, H * 1.5) : rnd(-H * .9, H * .15)) : (o.rise ? H + size : -size),
      size, v: rnd(o.speed[0], o.speed[1]), phase: rnd(0, 7), sway: rnd(o.sway * .4, o.sway), rot: o.spin ? rnd(0, 7) : rnd(-.25, .25),
      vr: o.spin ? rnd(-o.spin, o.spin) : 0, img: pick(o.sprites), alpha: rnd(.7, 1)
    };
  };
  const items = Array.from({ length: o.count }, () => make(true));
  return (ctx, t, dt, w, h, master) => {
    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      p.y += (o.rise ? -p.v : p.v) * dt;
      p.x += (Math.sin(t * 1.3 + p.phase) * p.sway + (o.wind || 0)) * dt;
      p.rot += p.vr * dt;
      if (o.rise ? p.y < -p.size : p.y > h + p.size) items[i] = make(false);
      ctx.save();
      ctx.globalAlpha = master * p.alpha * (o.twinkle ? .55 + .45 * Math.sin(t * 5 + p.phase * 3) : 1);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (o.flip) ctx.scale(Math.cos(t * 3 + p.phase) || .1, 1);
      ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }
  };
}
function fireworks(W, H, colors) {
  const sparks = [];
  let next = .1;
  const burst = () => {
    const x = rnd(W * .12, W * .88), y = rnd(H * .12, H * .5), color = pick(colors), power = rnd(90, 170);
    for (let i = 0; i < 46; i++) {
      const a = i / 46 * Math.PI * 2 + rnd(-.05, .05), v = power * rnd(.55, 1);
      sparks.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(1, 1.6), age: 0, color });
    }
  };
  return (ctx, t, dt, w, h, master) => {
    if (t > next && t < 8) { burst(); next = t + rnd(.45, .85); }
    ctx.lineCap = 'round';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.age += dt;
      if (s.age > s.life) { sparks.splice(i, 1); continue; }
      s.px = s.x; s.py = s.y;
      s.vx *= .97; s.vy = s.vy * .97 + 70 * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
      ctx.globalAlpha = master * (1 - s.age / s.life);
      ctx.strokeStyle = s.color; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(s.px - s.vx * .03, s.py - s.vy * .03); ctx.lineTo(s.x, s.y); ctx.stroke();
    }
  };
}
function rain(W, H) {
  const items = Array.from({ length: 120 }, () => ({ x: rnd(-40, W + 40), y: rnd(-H, H), l: rnd(9, 20), v: rnd(520, 760) }));
  return (ctx, t, dt, w, h, master) => {
    ctx.globalAlpha = master * .5; ctx.strokeStyle = '#4f8fe8'; ctx.lineWidth = 1.3; ctx.beginPath();
    for (const p of items) {
      p.y += p.v * dt; p.x -= p.v * .12 * dt;
      if (p.y > h) { p.y = -p.l; p.x = rnd(0, w + 60); }
      ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.l * .12, p.y + p.l);
    }
    ctx.stroke();
  };
}
function mist(W, H) {
  const puff = sprite(64, (g, s) => { const f = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); f.addColorStop(0, 'rgba(176,204,236,.55)'); f.addColorStop(1, 'rgba(176,204,236,0)'); g.fillStyle = f; g.fillRect(0, 0, s, s); });
  const items = Array.from({ length: 16 }, () => ({ x: rnd(-200, W), y: rnd(0, H), s: rnd(140, 320), v: rnd(10, 32) }));
  return (ctx, t, dt, w, h, master) => {
    ctx.globalAlpha = master * .75;
    for (const p of items) { p.x += p.v * dt; if (p.x > w) p.x = -p.s; ctx.drawImage(puff, p.x, p.y - p.s / 2, p.s, p.s * .6); }
  };
}
function candles(W, H) {
  const n = Math.max(5, Math.round(W / 70));
  return (ctx, t, dt, w, h, master) => {
    for (let i = 0; i < n; i++) {
      const x = (i + .5) * w / n, y = h - 34, flick = 1 + Math.sin(t * 9 + i * 2.1) * .08 + Math.sin(t * 23 + i) * .05;
      ctx.globalAlpha = master * .5;
      const glow = ctx.createRadialGradient(x, y - 14, 1, x, y - 14, 36 * flick);
      glow.addColorStop(0, 'rgba(255,196,84,.9)'); glow.addColorStop(1, 'rgba(255,160,40,0)');
      ctx.fillStyle = glow; ctx.fillRect(x - 40, y - 54, 80, 80);
      ctx.globalAlpha = master;
      ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - 4, y - 4, 8, 28);
      ctx.fillStyle = '#ffb020'; ctx.beginPath(); ctx.moveTo(x, y - 24 * flick); ctx.quadraticCurveTo(x + 7, y - 10, x, y - 5); ctx.quadraticCurveTo(x - 7, y - 10, x, y - 24 * flick); ctx.fill();
    }
  };
}
const EFFECTS = {
  snow: (W, H) => { const a = drift(W, H, { count: 34, sprites: [sprite(26, PATHS.flake)], size: [11, 24], speed: [28, 62], sway: 26, spin: .8 }), b = drift(W, H, { count: 60, sprites: [sprite(16, PATHS.snowdot)], size: [5, 11], speed: [40, 90], sway: 18 }); return (...args) => { a(...args); b(...args); }; },
  petals: (W, H) => drift(W, H, { count: 56, sprites: sprites('petal', ['#f7b500', '#ff7b00', '#ffffff', '#a855f7', '#ec4899', '#e11d48']), size: [12, 22], speed: [45, 100], sway: 40, spin: 2.2, flip: true }),
  konna: (W, H) => drift(W, H, { count: 40, sprites: sprites('blossom', ['#facc15', '#fbbf24', '#fde047']), size: [12, 24], speed: [35, 80], sway: 30, spin: 1.2 }),
  leaves: (W, H) => drift(W, H, { count: 40, sprites: sprites('leaf', ['#16a34a', '#65a30d', '#0f766e', '#84cc16']), size: [14, 26], speed: [40, 85], sway: 46, spin: 1.6, flip: true }),
  drops: (W, H, colors) => drift(W, H, { count: 46, sprites: sprites('drop', colors), size: [9, 18], speed: [110, 190], sway: 6 }),
  confetti: (W, H, colors) => drift(W, H, { count: 90, sprites: sprites('chip', [...colors, '#f6c945', '#18a9d8', '#22c55e'], 16), size: [9, 15], speed: [80, 170], sway: 34, spin: 4, flip: true }),
  tricolour: (W, H) => drift(W, H, { count: 90, sprites: sprites('chip', ['#ff9933', '#ffffff', '#138808'], 16), size: [10, 16], speed: [70, 140], sway: 28, spin: 3, flip: true }),
  hearts: (W, H, colors) => drift(W, H, { count: 30, rise: true, sprites: sprites('heart', colors[1] === '#ffffff' ? ['#e5484d', '#f87171'] : colors), size: [11, 22], speed: [40, 90], sway: 22 }),
  balloons: (W, H) => drift(W, H, { count: 16, rise: true, sprites: sprites('balloon', ['#ef4444', '#3b82f6', '#f59e0b', '#22c55e', '#a855f7'], 48), size: [34, 56], speed: [50, 100], sway: 18 }),
  diyas: (W, H) => drift(W, H, { count: 16, rise: true, sprites: [sprite(40, PATHS.diya)], size: [26, 46], speed: [22, 52], sway: 14 }),
  crescent: (W, H) => { const a = drift(W, H, { count: 11, sprites: sprites('moon', ['#e7b416', '#f6c945'], 34), size: [20, 36], speed: [22, 48], sway: 14 }), b = drift(W, H, { count: 26, sprites: sprites('star', ['#e7b416', '#0f9488'], 16), size: [8, 14], speed: [18, 40], sway: 8, twinkle: true }); return (...args) => { a(...args); b(...args); }; },
  stars: (W, H, colors) => drift(W, H, { count: 40, sprites: sprites('star', [...colors, '#e7b416'], 18), size: [8, 18], speed: [18, 46], sway: 10, twinkle: true }),
  kites: (W, H) => drift(W, H, { count: 9, rise: true, sprites: sprites('kite', ['#ef4444', '#2563eb', '#f59e0b', '#16a34a', '#a855f7'], 56), size: [38, 64], speed: [26, 60], sway: 46, wind: 16 }),
  ribbons: (W, H) => drift(W, H, { count: 26, sprites: sprites('ribbon', ['#c8102e', '#e11d48'], 30), size: [18, 30], speed: [30, 70], sway: 20 }),
  wheelsFireworks: (W, H) => { const a = drift(W, H, { count: 18, sprites: sprites('wheel', ['#2b3990', '#c8102e'], 36), size: [20, 38], speed: [28, 62], sway: 14, spin: 1.4 }), b = fireworks(W, H, ['#c8102e', '#f6c945', '#3b5bdb', '#ffffff']); return (...args) => { a(...args); b(...args); }; },
  fireworks: (W, H, colors) => fireworks(W, H, [...colors, '#18a9d8', '#22c55e', '#f472b6']),
  rain, mist, candles
};

let running = null;
function stop() {
  if (!running) return;
  cancelAnimationFrame(running.raf);
  removeEventListener('resize', running.resize);
  running.canvas.remove();
  running = null;
}
function play(theme, seconds = 10) {
  if (mode() !== 'on' || reducedMotion() || !theme || !EFFECTS[theme.fx]) return false;
  stop();
  const canvas = document.createElement('canvas');
  canvas.className = 'nss-fx noPrint';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.dataset.fx = theme.fx;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  document.body.appendChild(canvas);
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let W = 0, H = 0;
  const resize = () => { W = innerWidth; H = innerHeight; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize();
  addEventListener('resize', resize);
  const system = EFFECTS[theme.fx](W, H, theme.colorsFx || theme.colors);
  let start = 0, last = 0, slow = 0;
  const frame = now => {
    if (!running || running.canvas !== canvas) return;
    if (!start) start = last = now;
    const t = (now - start) / 1000, raw = (now - last) / 1000, dt = Math.min(.05, raw);
    last = now;
    // A phone that cannot keep up should not be made to struggle.
    if (raw > .07) slow++; else if (slow) slow--;
    if (t >= seconds || slow > 24) { stop(); return; }
    ctx.clearRect(0, 0, W, H);
    const master = Math.max(0, Math.min(1, t / .5, (seconds - t) / 1.8));
    ctx.globalAlpha = master;
    system(ctx, t, dt, W, H, master);
    running.raf = requestAnimationFrame(frame);
  };
  running = { canvas, resize, raf: 0 };
  running.raf = requestAnimationFrame(frame);
  return true;
}

/* ---------- header art (small SVG tiles) ---------- */
const svg = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)}")`;
const bulbs = ['#ff5c5c', '#ffd24a', '#4ade80', '#60a5fa', '#f472b6'].map((c, i) => `<ellipse cx='${12 + i * 24}' cy='${i % 2 ? 11 : 10}' rx='3.2' ry='4.4' fill='${c}'/><rect x='${10 + i * 24}' y='${i % 2 ? 4.6 : 3.6}' width='4' height='3' fill='#cbd5e1'/>`).join('');
const wheelArt = (x, y, r, c) => `<g transform='translate(${x} ${y})' stroke='${c}' fill='none' stroke-width='1.3'><circle r='${r}'/><path d='M0-${r}V${r}M-${r} 0H${r}M-${r * .7}-${r * .7}L${r * .7} ${r * .7}M${r * .7}-${r * .7}L-${r * .7} ${r * .7}'/><circle r='1.4' fill='${c}'/></g>`;
const flower = (x, y, r, outer, inner) => `<g transform='translate(${x} ${y})'>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy='-${r * .62}' rx='${r * .36}' ry='${r * .55}' fill='${outer}' transform='rotate(${a})'/>`).join('')}<circle r='${r * .36}' fill='${inner}'/></g>`;
const DECO = {
  snow: { at: 'top', h: 16, image: svg(160, 16, `<path fill='#fff' d='M0 0h160v5c-8 0-9 9-16 9s-6-8-15-8-9 6-17 6-7-9-18-8-8 11-17 11-8-9-18-9-8 6-16 6-9-8-18-7-7 7-13 7S6 5 0 5z'/><g fill='#e8f2ff'><circle cx='38' cy='13' r='1.3'/><circle cx='112' cy='14' r='1'/><circle cx='150' cy='11' r='1.4'/></g>`) },
  lights: { at: 'top', h: 16, image: svg(120, 16, `<path d='M0 2Q12 8 24 4T48 4T72 4T96 4T120 2' fill='none' stroke='#94a3b8' stroke-width='1'/>${bulbs}`) },
  tricolour: { at: 'bottom', h: 9, image: svg(40, 9, `<rect width='40' height='3' fill='#ff9933'/><rect y='3' width='40' height='3' fill='#fff'/><rect y='6' width='40' height='3' fill='#138808'/><circle cx='20' cy='4.5' r='1.3' fill='none' stroke='#0b2a8a' stroke-width='.6'/>`) },
  diyas: { at: 'bottom', h: 17, image: svg(46, 17, `<path d='M23 2q4 5 0 7-4-2 0-7z' fill='#ffc53d'/><path d='M13 10h20q-2 7-10 7t-10-7z' fill='#c2410c'/><path d='M13 10h20' stroke='#f6c945' stroke-width='1.4'/>`) },
  pookalam: { at: 'bottom', h: 16, image: svg(64, 16, flower(14, 8, 7, '#ff8a1f', '#fde047') + flower(46, 8, 7, '#e879f9', '#ffffff')) },
  konna: { at: 'top', h: 18, image: svg(48, 18, `<g fill='#facc15'><circle cx='12' cy='3' r='2.6'/><circle cx='9' cy='8' r='2.3'/><circle cx='14' cy='11' r='2.1'/><circle cx='11' cy='15' r='1.7'/><circle cx='34' cy='2' r='2.4'/><circle cx='37' cy='6' r='2'/><circle cx='33' cy='9' r='1.6'/></g><path d='M0 1h48' stroke='#65a30d' stroke-width='1.4'/>`) },
  leaves: { at: 'top', h: 16, image: svg(60, 16, `<path d='M0 2q15 6 30 0t30 0' fill='none' stroke='#4ade80' stroke-width='1.2'/><g fill='#22c55e'><path d='M12 4q8 1 7 10-8-1-7-10z'/><path d='M40 3q-8 1-7 10 8-1 7-10z'/></g>`) },
  waves: { at: 'bottom', h: 10, image: svg(40, 10, `<path d='M0 5q10-6 20 0t20 0v5H0z' fill='#38bdf8' opacity='.75'/>`) },
  wheels: { at: 'bottom', h: 16, image: svg(44, 16, wheelArt(22, 8, 6.4, '#f6c945')) },
  balloons: { at: 'top', h: 18, image: svg(72, 18, `<g><ellipse cx='14' cy='7' rx='4.6' ry='5.8' fill='#f87171'/><ellipse cx='38' cy='9' rx='4.6' ry='5.8' fill='#60a5fa'/><ellipse cx='60' cy='6' rx='4.6' ry='5.8' fill='#fbbf24'/><path d='M14 13v5M38 15v3M60 12v6' stroke='#cbd5e1' stroke-width='.7'/></g>`) },
  crescent: { at: 'top', h: 16, image: svg(80, 16, `<path d='M20 2a7 7 0 1 0 6 11 6 6 0 0 1-6-11z' fill='#f6c945'/><path d='M56 4l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.7-2.9 1.7.7-3.2-2.4-2.2 3.2-.4z' fill='#f6c945'/>`) },
  ribbons: { at: 'bottom', h: 17, image: svg(44, 17, `<path d='M17 16C27 7 29 2 22 2s-5 5 5 14' fill='none' stroke='#ff4d5e' stroke-width='2.6'/>`) },
  candles: { at: 'bottom', h: 17, image: svg(52, 17, `<rect x='24' y='8' width='4' height='9' fill='#e5e7eb'/><path d='M26 1q3 4 0 6-3-2 0-6z' fill='#fbbf24'/>`) },
  hearts: { at: 'bottom', h: 14, image: svg(44, 14, `<path d='M22 13C10 7 14 0 22 5c8-5 12 2 0 8z' fill='#ff7a90'/>`) },
  clouds: { at: 'top', h: 18, image: svg(96, 18, `<g fill='#cbd5e1'><circle cx='14' cy='2' r='8'/><circle cx='28' cy='0' r='10'/><circle cx='44' cy='2' r='7'/><circle cx='70' cy='0' r='8'/><circle cx='84' cy='1' r='7'/></g><path d='M16 11l-2 5M32 12l-2 5M46 10l-2 5M74 10l-2 5M88 11l-2 5' stroke='#7dd3fc' stroke-width='1.3' stroke-linecap='round'/>`) },
  sun: { at: 'top', h: 16, image: svg(56, 16, `<circle cx='28' cy='0' r='7' fill='#fbbf24'/><path d='M28 10v5M19 7l-4 4M37 7l4 4M15 1H9M41 1h6' stroke='#fbbf24' stroke-width='1.6' stroke-linecap='round'/>`) },
  stars: { at: 'top', h: 16, image: svg(90, 16, `<g fill='#fde68a'><path d='M16 2l1.2 4.4L22 8l-4.8 1.6L16 14l-1.2-4.4L10 8l4.8-1.6z'/><circle cx='50' cy='5' r='1.4'/><path d='M72 1l.8 2.8L76 5l-3.2 1.2L72 9l-.8-2.8L68 5l3.2-1.2z'/></g>`) }
};

/* ---------- page dressing ---------- */
const CSS = `
.nss-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90}
header.top{position:relative;overflow:hidden}
.nss-season-deco{position:absolute;left:0;right:0;pointer-events:none;background-repeat:repeat-x;background-position:center}
.nss-mark-wrap{position:relative;display:inline-block;flex:0 0 auto;line-height:0}
.nss-season-badge{position:absolute;right:-5px;bottom:-4px;width:26px;height:26px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1;box-shadow:0 2px 8px #0006;border:2px solid var(--season-a,#f6c945)}
html[data-season] .brand .mark{border-color:var(--season-a);box-shadow:0 0 0 3px var(--season-b),0 5px 20px #0005}
html[data-season] .view .titlebar h2::after,html[data-season] .view .card>h2::after,html[data-season] .view .card>h3::after{content:"";display:block;width:38px;height:3px;border-radius:3px;margin-top:4px;background:linear-gradient(90deg,var(--season-a),var(--season-b))}
html[data-season] #home .titlebar h2::before{content:var(--season-glyph);margin-right:6px;font-size:.82em}
html[data-season] .nav button.on{box-shadow:inset 0 -3px 0 var(--season-a)}
.nss-season-card{border-top:4px solid var(--season-a,#f6c945)!important;position:relative;overflow:hidden}
.nss-season-card::before{content:"";position:absolute;inset:0;background:linear-gradient(135deg,var(--season-a),var(--season-b));opacity:.09;pointer-events:none}
.nss-season-card>*{position:relative}
.nss-season-head{display:flex;gap:11px;align-items:center}
.nss-season-icon{width:48px;height:48px;flex:0 0 auto;border:0;border-radius:15px;font-size:25px;background:linear-gradient(145deg,var(--season-a),var(--season-b));box-shadow:0 4px 14px #0003}
.nss-season-head strong{display:block;font-size:16px;line-height:1.3}
.nss-season-card p{margin:8px 0 0;font-size:12px;line-height:1.5}
.nss-season-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;align-items:center}
.nss-season-chips .chip{font-size:10px}
`;
let styleAdded = false;
function ensureStyle() {
  if (styleAdded) return;
  styleAdded = true;
  const style = document.createElement('style');
  style.id = 'nss393SeasonCss';
  style.textContent = CSS;
  document.head.appendChild(style);
}
const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; };

function dress(theme) {
  const root = document.documentElement, header = document.querySelector('header.top'), mark = document.querySelector('.brand .mark');
  document.querySelector('.nss-season-deco')?.remove();
  document.querySelector('.nss-season-badge')?.remove();
  if (!theme) { delete root.dataset.season; return; }
  root.dataset.season = theme.id;
  root.style.setProperty('--season-a', theme.colors[0]);
  root.style.setProperty('--season-b', theme.colors[1]);
  root.style.setProperty('--season-glyph', JSON.stringify(theme.icon));
  const art = DECO[theme.deco];
  if (header && art) {
    const strip = el('div', 'nss-season-deco noPrint');
    strip.setAttribute('aria-hidden', 'true');
    strip.style.backgroundImage = art.image;
    strip.style.height = art.h + 'px';
    strip.style[art.at] = art.at === 'top' ? 'var(--sat,0px)' : '0';
    header.appendChild(strip);
  }
  if (mark) {
    let wrap = mark.closest('.nss-mark-wrap');
    if (!wrap) { wrap = el('span', 'nss-mark-wrap'); mark.before(wrap); wrap.appendChild(mark); }
    const badge = el('span', 'nss-season-badge noPrint', theme.icon);
    badge.setAttribute('aria-hidden', 'true');
    wrap.appendChild(badge);
  }
}

function localDate(date, l) {
  return date.toLocaleDateString(l === 'ml' ? 'ml-IN' : l === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' });
}
function addToPlan(theme, l, button) {
  try {
    const title = greetingOf(theme, l), note = theme.idea[l] || theme.idea.en, date = isoOf(new Date());
    S.custom = S.custom || [];
    if (!S.custom.some(x => x.date === date && x.title === title)) { S.custom.push({ title, date, note, type: 'idea' }); save(); }
    button.textContent = TXT[l].added;
    button.disabled = true;
    if (typeof renderPlan === 'function') renderPlan();
  } catch (_) {}
}
function card(list) {
  const home = document.getElementById('home');
  if (!home) return;
  document.getElementById('nssSeasonCard')?.remove();
  if (mode() === 'off' && !previewId) return;
  const l = lang(), t = TXT[l], main = list[0];
  const box = el('div', 'card nss-season-card noPrint');
  box.id = 'nssSeasonCard';
  const head = el('div', 'nss-season-head');
  const icon = el('button', 'nss-season-icon', main.icon);
  icon.type = 'button';
  icon.setAttribute('aria-label', t.play);
  icon.onclick = () => play(main);
  const words = el('div');
  words.append(el('strong', '', greetingOf(main, l)), el('span', 'muted', localDate(new Date(), l)));
  head.append(icon, words);
  box.append(head, el('p', '', `${t.idea}: ${main.idea[l] || main.idea.en}`));
  const also = list.slice(1).filter(x => x.kind !== 'season').map(x => nameOf(x, l));
  if (also.length) box.append(el('p', 'muted', `${t.also}: ${also.join(' • ')}`));
  const next = previewId ? [] : upcoming(new Date(), 3);
  if (next.length) {
    const chips = el('div', 'nss-season-chips');
    chips.append(el('span', 'muted', t.coming + ':'));
    next.forEach(({ date, days, theme }) => chips.append(el('span', 'chip', `${theme.icon} ${nameOf(theme, l)} · ${localDate(date, l)} (${days === 1 ? t.tomorrow : t.inDays(days)})`)));
    box.append(chips);
  }
  const row = el('div', 'nss-season-chips');
  const add = el('button', 'btn tiny alt', t.add);
  add.type = 'button';
  add.onclick = () => addToPlan(main, l, add);
  row.append(add);
  if (main.id === 'nssDay' && window.NSS393_ANTHEM) {
    const song = el('button', 'btn tiny', '🎵 ഗീതം');
    song.type = 'button';
    song.onclick = () => window.NSS393_ANTHEM.open();
    row.append(song);
  }
  box.append(row);
  home.prepend(box);
}

function settingsControls() {
  const theme = document.getElementById('appMode');
  if (!theme) return;
  const l = lang(), t = TXT[l];
  let wrap = document.getElementById('nssSeasonSettings');
  if (!wrap) { wrap = el('div'); wrap.id = 'nssSeasonSettings'; theme.after(wrap); }
  wrap.textContent = '';
  const make = (id, label, options, value, onchange) => {
    const caption = el('label', 'muted', label);
    caption.htmlFor = id;
    const select = el('select', 'select');
    select.id = id;
    options.forEach(([v, text]) => { const option = el('option', '', text); option.value = v; select.appendChild(option); });
    select.value = value;
    select.onchange = () => onchange(select.value);
    wrap.append(caption, select);
  };
  make('seasonMode', t.label, [['on', t.on], ['calm', t.calm], ['off', t.off]], mode(), v => { write(localStorage, MODE_KEY, v); stop(); refresh(); if (v === 'on') play(current()[0]); });
  make('seasonPreview', t.preview, [['', t.todayTheme], ...Object.keys(THEMES).map(id => [id, `${THEMES[id].icon} ${nameOf({ id, ...THEMES[id] }, l)}`])], previewId, v => { previewId = v; refresh(); stop(); play(current()[0]); });
}

function refresh() {
  if (!document.body) return;
  ensureStyle();
  const list = current();
  dress(mode() === 'off' && !previewId ? null : list[0]);
  card(list);
  settingsControls();
}

/* ---------- start ---------- */
let ready = false, introDone = !!window.NSS393_INTRO_DONE;
function autoPlay() {
  if (!ready || !introDone) return;
  const main = current()[0], key = isoOf(new Date()) + ':' + main.id;
  if (read(sessionStorage, PLAYED_KEY) === key) return;
  if (play(main)) write(sessionStorage, PLAYED_KEY, key);
}
window.addEventListener('nss393:intro-done', () => { introDone = true; autoPlay(); });
function init() {
  ready = true;
  refresh();
  new MutationObserver(() => refresh()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setTimeout(() => { introDone = true; autoPlay(); }, 12500);
  autoPlay();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
  else if (ready) {
    // The date can change while the app stays in memory.
    const main = current()[0];
    if (document.documentElement.dataset.season && document.documentElement.dataset.season !== main.id) { refresh(); autoPlay(); }
  }
});

window.NSS393_SEASONS = {
  today: date => current(date || new Date()),
  greeting(date, l) {
    if (mode() === 'off') return '';
    const main = matches(date || new Date())[0];
    return main.kind === 'season' ? '' : `${main.icon} ${greetingOf(main, l === 'ml' || l === 'hi' ? l : 'en')}`;
  },
  upcoming,
  matches,
  themes: THEMES,
  play,
  stop,
  refresh,
  preview(id) { previewId = THEMES[id] ? id : ''; refresh(); stop(); return play(current()[0]); }
};
})();
