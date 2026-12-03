// src/data/quiz/matchingQuestions.js
// Calibrated A2 Inburgering matching dataset (audited & R3 extended)
import { matchingDictionary } from './matchingDictionary.js';

const matchingQuestionsBase = [
  {
    "id": "q_match_extra_001",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch2",
      "family",
      "kennismaking",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor elke zin over familie en kennismaking:",
    "instructionTr": "Aile ve tanışma ile ilgili cümlelerdeki boşlukları doğru kelimelerle tamamlayın.",
    "instructionEn": "Complete the blanks in sentences about family and introductions with the correct words.",
    "items": [
      {
        "id": "m_ex_001_1",
        "sentenceNl": "Mijn ___ heet Thomas en hij woont in Utrecht.",
        "answer": "vader"
      },
      {
        "id": "m_ex_001_2",
        "sentenceNl": "Hoe ___ je en waar kom je vandaan?",
        "answer": "heet"
      },
      {
        "id": "m_ex_001_3",
        "sentenceNl": "Ik heb één broer en twee jongere ___.",
        "answer": "zussen"
      },
      {
        "id": "m_ex_001_4",
        "sentenceNl": "Prettig om kennis met u te ___.",
        "answer": "maken"
      },
      {
        "id": "m_ex_001_5",
        "sentenceNl": "Dit is mijn ___, we zijn al tien jaar getrouwd.",
        "answer": "vrouw"
      }
    ],
    "distractors": [
      "werken",
      "ouders"
    ],
    "explanationTr": "Aile üyeleri ve tanışma ifadeleri: 'vader' (baba), 'heet' (adlandırılmak), 'zussen' (kız kardeşler), 'kennis maken' (tanışmak), 'vrouw' (eş/kadın).",
    "explanationEn": "Family and introduction terms: 'vader' (father), 'heet' (is called), 'zussen' (sisters), 'kennis maken' (to meet), 'vrouw' (wife).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_extra_002",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch3",
      "bestellen",
      "telwoorden",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor getallen en bestellingen:",
    "instructionTr": "Sayılar, ülkeler ve sipariş cümlelerindeki boşlukları eşleştirin.",
    "instructionEn": "Match the blanks in sentences regarding numbers, countries, and ordering.",
    "items": [
      {
        "id": "m_ex_002_1",
        "sentenceNl": "Mag ik alstublieft twee kopjes ___?",
        "answer": "koffie"
      },
      {
        "id": "m_ex_002_2",
        "sentenceNl": "Zij komt uit Spanje, dus zij spreekt ___.",
        "answer": "Spaans"
      },
      {
        "id": "m_ex_002_3",
        "sentenceNl": "Vandaag is het de ___ van de maand mei.",
        "answer": "eerste"
      },
      {
        "id": "m_ex_002_4",
        "sentenceNl": "Dat is samen zeven euro en vijftig ___.",
        "answer": "cent"
      },
      {
        "id": "m_ex_002_5",
        "sentenceNl": "Wilt u pinnen of contant ___?",
        "answer": "betalen"
      }
    ],
    "distractors": [
      "Turkije",
      "suiker"
    ],
    "explanationTr": "'koffie' (kahve siparişi), 'Spaans' (İspanyolca), 'eerste' (sıra sayısı), 'cent' (para birimi), 'betalen' (ödemek).",
    "explanationEn": "'koffie' (coffee), 'Spaans' (Spanish language), 'eerste' (first), 'cent' (cents), 'betalen' (to pay).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_extra_003",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "summary_ch4",
      "de_klok",
      "afspraak",
      "matching"
    ],
    "questionNl": "Vul het juiste tijd- of afspraakwoord in:",
    "instructionTr": "Saat ve randevu ile ilgili boşlukları doldurun.",
    "instructionEn": "Fill in the blanks related to telling time and making appointments.",
    "items": [
      {
        "id": "m_ex_003_1",
        "sentenceNl": "Het is tien over half drie, dus over twintig minuten is het drie ___.",
        "answer": "uur"
      },
      {
        "id": "m_ex_003_2",
        "sentenceNl": "Schikt het jou om donderdagmiddag af te ___?",
        "answer": "spreken"
      },
      {
        "id": "m_ex_003_3",
        "sentenceNl": "Sorry, ik heb die dag helaas geen ___.",
        "answer": "tijd"
      },
      {
        "id": "m_ex_003_4",
        "sentenceNl": "De les begint om kwart ___ negen (08:45).",
        "answer": "voor"
      },
      {
        "id": "m_ex_003_5",
        "sentenceNl": "Zullen we om zeven uur bij het restaurant ___?",
        "answer": "afspreken"
      }
    ],
    "distractors": [
      "laat",
      "vroeg"
    ],
    "explanationTr": "'uur' (saat başı), 'af te spreken' (buluşmak/randevulaşmak), 'geen tijd' (vakti olmamak), 'kwart voor' (çeyrek kala), 'afspreken' (buluşmak).",
    "explanationEn": "'uur' (o'clock), 'af te spreken' (to meet up), 'tijd' (time), 'kwart voor' (quarter to), 'afspreken' (to arrange a meeting).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_004",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch2",
      "summary_ch4",
      "verbs_present",
      "word_order",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord of vraagwoord in de zin:",
    "instructionTr": "Şimdiki zaman fiil çekimi ve soru kelimelerini doğru cümlelerle eşleştirin.",
    "instructionEn": "Match the correct present-tense verb or question word with each sentence.",
    "items": [
      {
        "id": "m_ex_004_1",
        "sentenceNl": "Waar ___ jij tegenwoordig in Nederland?",
        "answer": "woon"
      },
      {
        "id": "m_ex_004_2",
        "sentenceNl": "Vandaag ___ Jan en Peter naar het centrum.",
        "answer": "fietsen"
      },
      {
        "id": "m_ex_004_3",
        "sentenceNl": "Morgen ___ ik je meteen na het werk op.",
        "answer": "bel"
      },
      {
        "id": "m_ex_004_4",
        "sentenceNl": "___ gaat het met je studie?",
        "answer": "Hoe"
      },
      {
        "id": "m_ex_004_5",
        "sentenceNl": "Hij ___ elke ochtend om zeven uur op.",
        "answer": "staat"
      }
    ],
    "distractors": [
      "woont",
      "Waarom"
    ],
    "explanationTr": "İnversiyonda 'jij' fiilden sonra gelince 'stam' kalır: 'woon jij'. Çoğulda 'fietsen', 'bel ik' (inversiyon), soru için 'Hoe', 3. tekil 'staat op'.",
    "explanationEn": "Inversion with 'jij' drops -t: 'woon jij'. Plural takes infinitive 'fietsen', 'bel ik', 'Hoe', 3rd person 'staat'.",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_005",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "summary_ch3",
      "possessive_pronouns",
      "articles",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor bezit of 'de' / 'het' (mijn, jouw, ons, haar, hun):",
    "instructionTr": "Sahiplik kelimelerini (haar, ons, jouw, hun) ve 'het' kelimesini uygun boşluklarla eşleştirin.",
    "instructionEn": "Match words showing ownership (haar, ons, jouw, hun) and 'het' to the correct sentences.",
    "items": [
      {
        "id": "m_ex_005_1",
        "sentenceNl": "Lisa kan niet naar binnen; waar is ___ sleutel?",
        "answer": "haar"
      },
      {
        "id": "m_ex_005_2",
        "sentenceNl": "Wij houden heel veel van ___ eigen huis.",
        "answer": "ons"
      },
      {
        "id": "m_ex_005_3",
        "sentenceNl": "Hé Sara, jij fietst elke dag: is dit ___ fiets?",
        "answer": "jouw"
      },
      {
        "id": "m_ex_005_4",
        "sentenceNl": "Dit is ___ mooie huis van mijn grootouders.",
        "answer": "het"
      },
      {
        "id": "m_ex_005_5",
        "sentenceNl": "De kinderen spelen vrolijk met ___ hond.",
        "answer": "hun"
      }
    ],
    "distractors": [
      "mij",
      "hij"
    ],
    "explanationTr": "'haar' (onun - kadın), 'ons huis' (het huis olduğu için ons), 'jouw' (senin), 'het huis' (het kelimesi), 'hun' (onların).",
    "explanationEn": "'haar' (her), 'ons huis' (het-word takes ons), 'jouw' (your), 'het' (with het huis), 'hun' (their).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_extra_006",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch4",
      "zullen",
      "canteen",
      "cafe_phrases",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een cafébezoek of voorstel:",
    "instructionTr": "Kafe diyaloğu ve 'zullen' öneri kalıbındaki boşlukları doldurun.",
    "instructionEn": "Fill in the blanks for café dialogues and suggestions with 'zullen'.",
    "items": [
      {
        "id": "m_ex_006_1",
        "sentenceNl": "___ we vanmiddag samen een terrasje pakken?",
        "answer": "Zullen"
      },
      {
        "id": "m_ex_006_2",
        "sentenceNl": "Wilt u er ook iets bij te ___?",
        "answer": "eten"
      },
      {
        "id": "m_ex_006_3",
        "sentenceNl": "Voor mij graag een glas bruisend ___.",
        "answer": "water"
      },
      {
        "id": "m_ex_006_4",
        "sentenceNl": "Dat klinkt als een uitstekend ___!",
        "answer": "plan"
      },
      {
        "id": "m_ex_006_5",
        "sentenceNl": "Mag ik de rekening van u ___?",
        "answer": "hebben"
      }
    ],
    "distractors": [
      "Heeft",
      "drankje"
    ],
    "explanationTr": "'Zullen we...' öneri/teklif kalıbıdır. 'iets te eten', 'bruisend water' (maden suyu), 'goed plan' (iyi fikir), 'rekening hebben' (hesabı istemek).",
    "explanationEn": "'Zullen we...' makes proposals. 'te eten' (to eat), 'bruisend water' (sparkling water), 'plan' (plan), 'rekening hebben' (to get the bill).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_007",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch3",
      "summary_ch4",
      "countries",
      "opening_hours",
      "matching"
    ],
    "questionNl": "Kies het passende woord over herkomst en tijden:",
    "instructionTr": "Köken, dil ve çalışma saatleri ile ilgili boşlukları tamamlayın.",
    "instructionEn": "Complete the blanks regarding origin, language, and opening hours.",
    "items": [
      {
        "id": "m_ex_007_1",
        "sentenceNl": "Mijn buren komen uit Berlijn en spreken vloeiend ___.",
        "answer": "Duits"
      },
      {
        "id": "m_ex_007_2",
        "sentenceNl": "De bibliotheek is geopend van negen tot ___ uur.",
        "answer": "vijf"
      },
      {
        "id": "m_ex_007_3",
        "sentenceNl": "Op zondag is deze winkel helaas ___.",
        "answer": "gesloten"
      },
      {
        "id": "m_ex_007_4",
        "sentenceNl": "In welke stad ben je precies ___?",
        "answer": "geboren"
      },
      {
        "id": "m_ex_007_5",
        "sentenceNl": "Ik spreek een klein ___ Nederlands.",
        "answer": "beetje"
      }
    ],
    "distractors": [
      "open",
      "Duitsland"
    ],
    "explanationTr": "'Duits' (Almanca), 'vijf uur' (saat beş), 'gesloten' (kapalı), 'geboren' (doğmuş olmak), 'een klein beetje' (birazcık).",
    "explanationEn": "'Duits' (German language), 'vijf' (five), 'gesloten' (closed), 'geboren' (born), 'klein beetje' (a little bit).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_008",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "summary_ch4",
      "appearance",
      "emotions",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies het juiste woord om een persoon te beschrijven:",
    "instructionTr": "Kişilerin görünümünü ve duygularını anlatan kelimeleri eşleştirin.",
    "instructionEn": "Match words describing a person's appearance and feelings.",
    "items": [
      {
        "id": "m_ex_008_1",
        "sentenceNl": "Na een lange werkdag ben ik ontzettend ___.",
        "answer": "moe"
      },
      {
        "id": "m_ex_008_2",
        "sentenceNl": "Mijn broer is heel ___: hij is bijna twee meter lang.",
        "answer": "groot"
      },
      {
        "id": "m_ex_008_3",
        "sentenceNl": "Zij heeft krullend haar en blauwe ___.",
        "answer": "ogen"
      },
      {
        "id": "m_ex_008_4",
        "sentenceNl": "Maak je geen zorgen, alles komt helemaal in ___.",
        "answer": "orde"
      },
      {
        "id": "m_ex_008_5",
        "sentenceNl": "De leraar is altijd vriendelijk en erg ___.",
        "answer": "geduldig"
      }
    ],
    "distractors": [
      "ziek",
      "klein"
    ],
    "explanationTr": "'moe' (yorgun), 'groot' (uzun boylu), 'ogen' (gözler), 'in orde' (yolunda), 'geduldig' (sabırlı).",
    "explanationEn": "'moe' (tired), 'groot' (tall), 'ogen' (eyes), 'in orde' (in order/fine), 'geduldig' (patient).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_009",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "summary_ch4",
      "routine",
      "afspraak",
      "de_klok",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de dagelijkse planning:",
    "instructionTr": "Günlük rutin ve randevu cümlelerindeki boşlukları doldurun.",
    "instructionEn": "Fill in the blanks for daily routines and schedules.",
    "items": [
      {
        "id": "m_ex_009_1",
        "sentenceNl": "Ik heb vanochtend een belangrijke ___ bij de bank.",
        "answer": "afspraak"
      },
      {
        "id": "m_ex_009_2",
        "sentenceNl": "In het weekend slaap ik meestal lekker ___ uit.",
        "answer": "lang"
      },
      {
        "id": "m_ex_009_3",
        "sentenceNl": "Hoe laat vertrekt jouw ___ naar je werk?",
        "answer": "trein"
      },
      {
        "id": "m_ex_009_4",
        "sentenceNl": "Zij poetst haar tanden altijd voor het ___.",
        "answer": "slapen"
      },
      {
        "id": "m_ex_009_5",
        "sentenceNl": "Tot ziens en alvast een heel fijn ___ gewenst!",
        "answer": "weekend"
      }
    ],
    "distractors": [
      "uur",
      "ochtend"
    ],
    "explanationTr": "'afspraak' (randevu), 'lang uitslapen' (geç saatlere kadar uyumak), 'trein' (tren), 'voor het slapen' (uyumadan önce), 'fijn weekend' (iyi hafta sonları).",
    "explanationEn": "'afspraak' (appointment), 'lang uitslapen' (sleep in late), 'trein' (train), 'slapen' (sleeping), 'fijn weekend' (nice weekend).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_010",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch5",
      "market",
      "bestellen",
      "afrekenen",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor boodschappen en betalen:",
    "instructionTr": "Alışveriş ve ödeme terimlerini doğru cümlelere yerleştirin.",
    "instructionEn": "Place shopping and payment terms into the correct sentences.",
    "items": [
      {
        "id": "m_ex_010_1",
        "sentenceNl": "Anders nog iets? Nee dank u, dat is ___.",
        "answer": "alles"
      },
      {
        "id": "m_ex_010_2",
        "sentenceNl": "Mag ik een kilo rode appels van ___?",
        "answer": "u"
      },
      {
        "id": "m_ex_010_3",
        "sentenceNl": "Wat kosten deze verse aardbeien per ___?",
        "answer": "bakje"
      },
      {
        "id": "m_ex_010_4",
        "sentenceNl": "Hier heeft u vijftig euro en twee euro ___.",
        "answer": "terug"
      },
      {
        "id": "m_ex_010_5",
        "sentenceNl": "Wilt u de kassabon meenemen of in de ___ gooien?",
        "answer": "prullenbak"
      }
    ],
    "distractors": [
      "zak",
      "euro"
    ],
    "explanationTr": "'dat is alles' (hepsi bu kadar), 'van u' (sizden), 'per bakje' (kutu/kase başına), 'terug' (para üstü), 'prullenbak' (çöp kutusu).",
    "explanationEn": "'alles' (that's all), 'van u' (polite 'from you'), 'bakje' (punnet/tub), 'terug' (change back), 'prullenbak' (trash bin).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_011",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "summary_ch6",
      "restaurant",
      "afspraak",
      "food",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor uit eten gaan en gerechten:",
    "instructionTr": "Restoranda yemek yeme ve rezervasyon kelimelerini eşleştirin.",
    "instructionEn": "Match words related to dining out and dishes.",
    "items": [
      {
        "id": "m_ex_011_1",
        "sentenceNl": "Goedemiddag, we hebben een tafel ___ op naam van Jansen.",
        "answer": "gereserveerd"
      },
      {
        "id": "m_ex_011_2",
        "sentenceNl": "Als hoofdgerecht neem ik graag de gebakken ___.",
        "answer": "vis"
      },
      {
        "id": "m_ex_011_3",
        "sentenceNl": "Heeft het u allemaal naar wens ___?",
        "answer": "gesmaakt"
      },
      {
        "id": "m_ex_011_4",
        "sentenceNl": "Laat de rest maar zitten, dat is voor de ___.",
        "answer": "fooi"
      },
      {
        "id": "m_ex_011_5",
        "sentenceNl": "Is er in dit gerecht ook varkensvlees ___?",
        "answer": "verwerkt"
      }
    ],
    "distractors": [
      "besteld",
      "soep"
    ],
    "explanationTr": "'gereserveerd' (rezervasyon yapılmış), 'vis' (balık), 'gesmaakt' (tadı beğenildi mi kalıbı: naar wens gesmaakt), 'fooi' (bahşiş), 'verwerkt' (içerisinde kullanılmış).",
    "explanationEn": "'gereserveerd' (reserved), 'vis' (fish), 'gesmaakt' (tasted/enjoyed), 'fooi' (tip), 'verwerkt' (processed/included).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_012",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch6",
      "restaurant",
      "market",
      "opinions",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor smaak en oordeel:",
    "instructionTr": "Tat ve yemek değerlendirmesi ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words describing taste and meal opinions.",
    "items": [
      {
        "id": "m_ex_012_1",
        "sentenceNl": "Deze soep is een beetje te zout, vind ik niet zo ___.",
        "answer": "lekker"
      },
      {
        "id": "m_ex_012_2",
        "sentenceNl": "De citroenen op de markt smaken behoorlijk ___.",
        "answer": "zuur"
      },
      {
        "id": "m_ex_012_3",
        "sentenceNl": "Pas op met die saus, want die is erg ___!",
        "answer": "pittig"
      },
      {
        "id": "m_ex_012_4",
        "sentenceNl": "Wat is jouw favoriete ___ van de menukaart?",
        "answer": "gerecht"
      },
      {
        "id": "m_ex_012_5",
        "sentenceNl": "Mag ik alstublieft nog een schaaltje ___ bestellen?",
        "answer": "friet"
      }
    ],
    "distractors": [
      "zoet",
      "drinken"
    ],
    "explanationTr": "'lekker' (lezzetli), 'zuur' (ekşi), 'pittig' (acılı), 'gerecht' (yemek/öğün), 'friet' (patates kızartması).",
    "explanationEn": "'lekker' (tasty), 'zuur' (sour), 'pittig' (spicy), 'gerecht' (dish), 'friet' (fries).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_013",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch7",
      "pluralis",
      "groente_fruit",
      "clothing",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in enkelvoud of meervoud (één of meer):",
    "instructionTr": "Pazar ürünleri ve kıyafetlerde tekil veya çoğul doğru kelimeyi eşleştirin.",
    "instructionEn": "Match the correct singular or plural word for market items and clothing.",
    "items": [
      {
        "id": "m_ex_013_1",
        "sentenceNl": "Ik koop twee zachte, gele ___ voor het toetje.",
        "answer": "bananen"
      },
      {
        "id": "m_ex_013_2",
        "sentenceNl": "Deze wollen ___ houdt me heerlijk warm in de winter.",
        "answer": "trui"
      },
      {
        "id": "m_ex_013_3",
        "sentenceNl": "Zij past een paar leren ___ in maat 39.",
        "answer": "schoenen"
      },
      {
        "id": "m_ex_013_4",
        "sentenceNl": "We hebben nog drie grote rode ___ nodig voor de salade.",
        "answer": "tomaten"
      },
      {
        "id": "m_ex_013_5",
        "sentenceNl": "De verkoper legt zes zoete rode en groene ___ in de fruitmand.",
        "answer": "appels"
      }
    ],
    "distractors": [
      "spijkerbroek",
      "appel"
    ],
    "explanationTr": "'bananen' (muzlar), 'trui' (kazak), 'schoenen' (ayakkabılar), 'tomaten' (domatesler), 'appels' (elmalar).",
    "explanationEn": "'bananen' (bananas), 'trui' (sweater), 'schoenen' (shoes), 'tomaten' (tomatoes), 'appels' (apples).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_014",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "summary_ch7",
      "modal_verbs",
      "clothing",
      "shopping",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord of paswoord (kleding):",
    "instructionTr": "Kıyafet deneme ve istek/izin cümlelerindeki boşlukları tamamlayın.",
    "instructionEn": "Complete sentences about trying on clothes and what you want or may do.",
    "items": [
      {
        "id": "m_ex_014_1",
        "sentenceNl": "Pardon, waar kan ik deze broek even ___?",
        "answer": "passen"
      },
      {
        "id": "m_ex_014_2",
        "sentenceNl": "Je ___ hier niet roken, dat is verboden.",
        "answer": "mag"
      },
      {
        "id": "m_ex_014_3",
        "sentenceNl": "Wij ___ vanavond graag een nieuwe jas kopen.",
        "answer": "willen"
      },
      {
        "id": "m_ex_014_4",
        "sentenceNl": "Deze spijkerbroek is te klein en zit veel te ___ rond mijn middel.",
        "answer": "strak"
      },
      {
        "id": "m_ex_014_5",
        "sentenceNl": "De pashokjes zijn aan de achterkant van de ___.",
        "answer": "winkel"
      }
    ],
    "distractors": [
      "moeten",
      "wijd"
    ],
    "explanationTr": "'passen' (denemek), 'mag' (yasak/izin: mag niet roken), 'willen' (istemek), 'strak' (dar/sıkı), 'winkel' (mağaza).",
    "explanationEn": "'passen' (to try on), 'mag' (may/allowed), 'willen' (to want), 'strak' (tight), 'winkel' (store).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_015",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch7",
      "colors",
      "clothing",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies de juiste kleur of maat voor elke zin:",
    "instructionTr": "Renkler ve kıyafet niteliklerini eşleştirin.",
    "instructionEn": "Match colors and clothing attributes to the sentences.",
    "items": [
      {
        "id": "m_ex_015_1",
        "sentenceNl": "In de vaas op tafel staat een mooie ___ plant.",
        "answer": "groene"
      },
      {
        "id": "m_ex_015_2",
        "sentenceNl": "Hij draagt een donkerblauw pak met een ___ overhemd.",
        "answer": "wit"
      },
      {
        "id": "m_ex_015_3",
        "sentenceNl": "De stralende zon aan de hemel heeft de kleur ___.",
        "answer": "geel"
      },
      {
        "id": "m_ex_015_4",
        "sentenceNl": "Dit T-shirt zit veel te ruim; heeft u het ook in een maatje ___?",
        "answer": "kleiner"
      },
      {
        "id": "m_ex_015_5",
        "sentenceNl": "Op Koningsdag draagt iedereen in Nederland de kleur ___.",
        "answer": "oranje"
      }
    ],
    "distractors": [
      "blauwe",
      "groter"
    ],
    "explanationTr": "'groene' (yeşil - çekimli sıfat), 'wit overhemd' (het overhemd olduğu için yalın 'wit'), 'geel' (sarı), 'kleiner' (daha küçük), 'oranje' (turuncu).",
    "explanationEn": "'groene' (green), 'wit' (white - no -e before indefinite het-noun), 'geel' (yellow), 'kleiner' (smaller), 'oranje' (orange).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_016",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "summary_ch8",
      "prepositions",
      "housing",
      "restaurant",
      "matching"
    ],
    "questionNl": "Kies het juiste plaatswoord (aan, in, op, boven, onder):",
    "instructionTr": "Mekan ve yer bildiren kelimeleri (aan, in, op, boven, onder) eşleştirin.",
    "instructionEn": "Match place words (aan, in, op, boven, onder) in restaurant and housing contexts.",
    "items": [
      {
        "id": "m_ex_016_1",
        "sentenceNl": "We zitten gezellig ___ tafel om samen te eten.",
        "answer": "aan"
      },
      {
        "id": "m_ex_016_2",
        "sentenceNl": "De glazen en borden staan netjes ___ de keukenkast.",
        "answer": "in"
      },
      {
        "id": "m_ex_016_3",
        "sentenceNl": "Er ligt een zacht kussen ___ de comfortabele bank.",
        "answer": "op"
      },
      {
        "id": "m_ex_016_4",
        "sentenceNl": "Mijn appartement is op de eerste verdieping, recht ___ de supermarkt beneden.",
        "answer": "boven"
      },
      {
        "id": "m_ex_016_5",
        "sentenceNl": "De kat zit op de vloer precies ___ het tafelblad.",
        "answer": "onder"
      }
    ],
    "distractors": [
      "naast",
      "tussen"
    ],
    "explanationTr": "'aan tafel' (masada), 'in de kast' (dolabın içinde), 'op de bank' (kanepenin üstünde), 'boven' (üstünde), 'onder de tafel' (masanın altında).",
    "explanationEn": "'aan tafel' (at the table), 'in' (inside), 'op' (on), 'boven' (above), 'onder' (under).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_017",
    "type": "matching",
    "tags": [
      "summary_ch7",
      "summary_ch8",
      "comparative_superlative",
      "housing",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies het juiste woord om huizen te vergelijken:",
    "instructionTr": "Ev özelliklerini ve karşılaştırma kelimelerini (groter, duurst, rustiger) eşleştirin.",
    "instructionEn": "Match words comparing homes and housing terms.",
    "items": [
      {
        "id": "m_ex_017_1",
        "sentenceNl": "Dit nieuwbouwhuis is veel ___ dan ons oude appartement.",
        "answer": "groter"
      },
      {
        "id": "m_ex_017_2",
        "sentenceNl": "Wonen in het centrum is meestal het ___ van de hele stad.",
        "answer": "duurst"
      },
      {
        "id": "m_ex_017_3",
        "sentenceNl": "De woning beschikt over een zonnig ___ op het zuiden.",
        "answer": "balkon"
      },
      {
        "id": "m_ex_017_4",
        "sentenceNl": "De maandelijkse ___ bedraagt negenhonderd euro exclusief gas en licht.",
        "answer": "huur"
      },
      {
        "id": "m_ex_017_5",
        "sentenceNl": "Deze straat is veel ___ dan de drukke hoofdweg.",
        "answer": "rustiger"
      }
    ],
    "distractors": [
      "grootste",
      "tuin"
    ],
    "explanationTr": "'groter' (daha büyük), 'duurst' (en pahalı), 'balkon' (balkon), 'huur' (kira), 'rustiger' (daha sakin).",
    "explanationEn": "'groter' (bigger), 'duurst' (most expensive), 'balkon' (balcony), 'huur' (rent), 'rustiger' (quieter).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_018",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "negation",
      "housing",
      "matching"
    ],
    "questionNl": "Kies het juiste woord ('geen', 'niet' of een woningtype):",
    "instructionTr": "Olumsuzluk ('geen' / 'niet') ve konut terimlerini eşleştirin.",
    "instructionEn": "Complete sentences with 'geen', 'niet', and housing terms.",
    "items": [
      {
        "id": "m_ex_018_1",
        "sentenceNl": "Het huis heeft helaas ___ tuin, maar wel een dakterras.",
        "answer": "geen"
      },
      {
        "id": "m_ex_018_2",
        "sentenceNl": "De makelaar is vandaag ___ aanwezig op kantoor.",
        "answer": "niet"
      },
      {
        "id": "m_ex_018_3",
        "sentenceNl": "Zij wonen in een vrijstaande ___ aan de rand van het dorp.",
        "answer": "villa"
      },
      {
        "id": "m_ex_018_4",
        "sentenceNl": "Wij huren een ruim ___ op de tweede etage met balkon.",
        "answer": "appartement"
      },
      {
        "id": "m_ex_018_5",
        "sentenceNl": "Er is een gedeelde fietsen___ in het souterrain van het gebouw.",
        "answer": "berging"
      }
    ],
    "distractors": [
      "flatgebouw",
      "nooit"
    ],
    "explanationTr": "'geen tuin' (artikelsiz isimlerde geen), 'niet aanwezig' (sıfat/fiil olumsuzluğu), 'villa' (müstakil ev), 'appartement' (daire), 'berging' (depo/bisikletlik).",
    "explanationEn": "'geen' negates indefinite nouns (tuin). 'niet' negates adjectives/verbs. 'villa' (villa), 'appartement' (apartment), 'berging' (storage).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_019",
    "type": "matching",
    "tags": [
      "summary_ch7",
      "summary_ch9",
      "health",
      "clothing",
      "body_parts",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor gezondheid en lichaam:",
    "instructionTr": "Sağlık şikayetleri ve vücut bölümleri ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words related to health complaints and body parts.",
    "items": [
      {
        "id": "m_ex_019_1",
        "sentenceNl": "Omdat ik kou heb gevat, heb ik erge last van mijn ___.",
        "answer": "keel"
      },
      {
        "id": "m_ex_019_2",
        "sentenceNl": "Doe een dikke sjaal om tegen de koude ___.",
        "answer": "wind"
      },
      {
        "id": "m_ex_019_3",
        "sentenceNl": "De dokter meet mijn temperatuur: ik heb 38,5 graden ___.",
        "answer": "koorts"
      },
      {
        "id": "m_ex_019_4",
        "sentenceNl": "Ik kan niet lopen omdat mijn linker ___ verzwikt is.",
        "answer": "enkel"
      },
      {
        "id": "m_ex_019_5",
        "sentenceNl": "Mijn rug doet heel veel zeer; ik neem een tabletje tegen de ___.",
        "answer": "pijn"
      }
    ],
    "distractors": [
      "pleister",
      "muts"
    ],
    "explanationTr": "'keel' (boğaz), 'wind' (rüzgar), 'koorts' (ateş), 'enkel' (ayak bileği), 'pijn' (ağrı).",
    "explanationEn": "'keel' (throat), 'wind' (wind), 'koorts' (fever), 'enkel' (ankle), 'pijn' (pain).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_020",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch9",
      "health",
      "advice",
      "modal_verbs",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor doktersbezoek en advies:",
    "instructionTr": "Doktor muayenesi ve sağlık tavsiyesi kalıplarını eşleştirin.",
    "instructionEn": "Match terms for doctor visits and medical advice.",
    "items": [
      {
        "id": "m_ex_020_1",
        "sentenceNl": "U moet veel water drinken en vooral een paar dagen goed ___.",
        "answer": "uitrusten"
      },
      {
        "id": "m_ex_020_2",
        "sentenceNl": "De huisarts schrijft een ___ uit voor medicijnen.",
        "answer": "recept"
      },
      {
        "id": "m_ex_020_3",
        "sentenceNl": "Sinds wanneer heeft u precies last van deze ___?",
        "answer": "klachten"
      },
      {
        "id": "m_ex_020_4",
        "sentenceNl": "Ga met dit briefje naar de dichtstbijzijnde ___.",
        "answer": "apotheek"
      },
      {
        "id": "m_ex_020_5",
        "sentenceNl": "Rust goed uit en hopelijk voelt u zich snel weer ___!",
        "answer": "beter"
      }
    ],
    "distractors": [
      "ziek",
      "onderzoek"
    ],
    "explanationTr": "'uitrusten' (dinlenmek), 'recept' (reçete), 'klachten' (şikayetler/semptomlar), 'apotheek' (eczane), 'beter' (daha iyi).",
    "explanationEn": "'uitrusten' (to rest), 'recept' (prescription), 'klachten' (complaints/symptoms), 'apotheek' (pharmacy), 'beter' (better).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_021",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch10",
      "bike",
      "bike_repair",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste fietsonderdeel of verkeerswoord:",
    "instructionTr": "Bisiklet parçaları ve tamir terimlerini doğru cümlelere yerleştirin.",
    "instructionEn": "Place bicycle parts and repair terms into the sentences.",
    "items": [
      {
        "id": "m_ex_021_1",
        "sentenceNl": "Mijn achterband is lek, ik moet hem vanmiddag ___.",
        "answer": "plakken"
      },
      {
        "id": "m_ex_021_2",
        "sentenceNl": "Zet het ___ iets lager zodat je voeten bij de grond kunnen.",
        "answer": "zadel"
      },
      {
        "id": "m_ex_021_3",
        "sentenceNl": "In het donker moet je altijd je voor- en achter___ aanzetten.",
        "answer": "licht"
      },
      {
        "id": "m_ex_021_4",
        "sentenceNl": "Mijn ketting ligt eraf, kunt u me even ___?",
        "answer": "helpen"
      },
      {
        "id": "m_ex_021_5",
        "sentenceNl": "Knijp stevig in de ___ als je snel wilt stoppen.",
        "answer": "rem"
      }
    ],
    "distractors": [
      "stuur",
      "wiel"
    ],
    "explanationTr": "'plakken' (yama yapmak), 'zadel' (sele), 'licht' (far/ışık), 'helpen' (yardım etmek), 'rem' (fren).",
    "explanationEn": "'plakken' (to patch a tire), 'zadel' (saddle), 'licht' (light), 'helpen' (to help), 'rem' (brake).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_022",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "summary_ch10",
      "bedoelen_betekenen",
      "conversation",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord voor betekenis en communicatie:",
    "instructionTr": "İletişim ve anlama ('bedoelen' / 'betekenen' / 'begrijpen') fiillerini eşleştirin.",
    "instructionEn": "Match verbs of meaning and comprehension in conversations.",
    "items": [
      {
        "id": "m_ex_022_1",
        "sentenceNl": "Wat ___ je precies met die opmerking?",
        "answer": "bedoel"
      },
      {
        "id": "m_ex_022_2",
        "sentenceNl": "Wat ___ dit moeilijke Nederlandse woord in het Engels?",
        "answer": "betekent"
      },
      {
        "id": "m_ex_022_3",
        "sentenceNl": "Pardon, ik spreek nog niet goed Nederlands, ik ___ het niet.",
        "answer": "begrijp"
      },
      {
        "id": "m_ex_022_4",
        "sentenceNl": "Kunt u dat alstublieft nog een keer rustig ___?",
        "answer": "herhalen"
      },
      {
        "id": "m_ex_022_5",
        "sentenceNl": "Nu is de uitleg me helemaal ___.",
        "answer": "duidelijk"
      }
    ],
    "distractors": [
      "zeggen",
      "vragen"
    ],
    "explanationTr": "'bedoel' (insan kastettiğinde: wat bedoel je?), 'betekent' (kelime/şey anlama geldiğinde), 'begrijp' (anlamak), 'herhalen' (tekrar etmek), 'duidelijk' (net/açık).",
    "explanationEn": "'bedoel' (to mean/intend - person), 'betekent' (to signify - word/thing), 'begrijp' (to understand), 'herhalen' (to repeat), 'duidelijk' (clear).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_023",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch11",
      "past_tenses",
      "birthdays",
      "social",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in de verleden tijd of feestwoord:",
    "instructionTr": "Geçmiş zaman fiilleri ve kutlama kelimelerini eşleştirin.",
    "instructionEn": "Match past tense verbs and birthday celebration terms.",
    "items": [
      {
        "id": "m_ex_023_1",
        "sentenceNl": "Gisteren ___ Peter zijn dertigste verjaardag met vrienden.",
        "answer": "vierde"
      },
      {
        "id": "m_ex_023_2",
        "sentenceNl": "Van harte ___ met je nieuwe woning!",
        "answer": "gefeliciteerd"
      },
      {
        "id": "m_ex_023_3",
        "sentenceNl": "Vorig jaar ___ wij nog in een klein dorpje.",
        "answer": "woonden"
      },
      {
        "id": "m_ex_023_4",
        "sentenceNl": "Wie bracht er gisteren zo'n lekkere appeltaart ___?",
        "answer": "mee"
      },
      {
        "id": "m_ex_023_5",
        "sentenceNl": "We ___ gisteravond urenlang over vroeger.",
        "answer": "praatten"
      }
    ],
    "distractors": [
      "werkte",
      "cadeau"
    ],
    "explanationTr": "'vierde' (kutladı - vieren geçmiş zamanı), 'gefeliciteerd' (tebrikler), 'woonden' (oturduk/yaşadık), 'mee' (meebrengen ayrılan parçası), 'praatten' (konuştuk - 't kofschip kuralı ile -tten).",
    "explanationEn": "'vierde' (celebrated), 'gefeliciteerd' (congratulations), 'woonden' (lived), 'mee' (brought along: meegebracht), 'praatten' (talked).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_024",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch11",
      "modal_verbs",
      "past_tenses",
      "matching"
    ],
    "questionNl": "Kies de juiste verleden tijd (kon, wilde, moest, mochten, konden):",
    "instructionTr": "Geçmiş zamanda yapabilmek, istemek, zorunda olmak ve izin (kon, wilde, moest, mocht) kelimelerini eşleştirin.",
    "instructionEn": "Match past-tense forms for could, wanted, had to, and was allowed (kon, wilde, moest, mocht).",
    "items": [
      {
        "id": "m_ex_024_1",
        "sentenceNl": "Ik was ziek, dus ik ___ gisteren helaas niet naar school komen.",
        "answer": "kon"
      },
      {
        "id": "m_ex_024_2",
        "sentenceNl": "Zij ___ heel graag mee naar het feestje, maar ze had geen vervoer.",
        "answer": "wilde"
      },
      {
        "id": "m_ex_024_3",
        "sentenceNl": "Vanwege de deadline ___ iedereen gisteravond overwerken.",
        "answer": "moest"
      },
      {
        "id": "m_ex_024_4",
        "sentenceNl": "Vroeger ___ kinderen thuis niet met modderschoenen naar binnen.",
        "answer": "mochten"
      },
      {
        "id": "m_ex_024_5",
        "sentenceNl": "We ___ de sleutel nergens vinden in het donker.",
        "answer": "konden"
      }
    ],
    "distractors": [
      "zou",
      "moet"
    ],
    "explanationTr": "'kon' (yapabildi/gelebildi), 'wilde' (istedi), 'moest' (zorundaydı), 'mochten' (izinleri vardı/yoktu çoğul), 'konden' (bulabildik çoğul).",
    "explanationEn": "'kon' (could), 'wilde' (wanted), 'moest' (had to), 'mochten' (were allowed - plural), 'konden' (could - plural).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_025",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "reflexive_verbs",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in het dagelijks leven (me, je, zich, ons, elkaar):",
    "instructionTr": "Günlük cümlelerde 'me, je, zich, ons, elkaar' kelimelerini eşleştirin.",
    "instructionEn": "Match 'me, je, zich, ons, elkaar' in everyday sentences.",
    "items": [
      {
        "id": "m_ex_025_1",
        "sentenceNl": "Ik haast ___ omdat de bus over twee minuten vertrekt.",
        "answer": "me"
      },
      {
        "id": "m_ex_025_2",
        "sentenceNl": "Zij herinnert ___ zijn naam van de vorige cursus niet meer.",
        "answer": "zich"
      },
      {
        "id": "m_ex_025_3",
        "sentenceNl": "Wij verheugen ___ enorm op onze vakantie naar Italië.",
        "answer": "ons"
      },
      {
        "id": "m_ex_025_4",
        "sentenceNl": "Je vergist ___ in de datum, het feest is pas morgen!",
        "answer": "je"
      },
      {
        "id": "m_ex_025_5",
        "sentenceNl": "Zij kennen ___ al sinds de lagere school in Rotterdam.",
        "answer": "elkaar"
      }
    ],
    "distractors": [
      "haar",
      "hem"
    ],
    "explanationTr": "Zamirler: 'ik haast me', 'zij herinnert zich', 'wij verheugen ons', 'je vergist je', 'elkaar' (birbirlerini).",
    "explanationEn": "Pronouns: 'me' (myself), 'zich' (herself), 'ons' (ourselves), 'je' (yourself), 'elkaar' (each other).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_026",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch12",
      "directions",
      "separable_verbs",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de routebeschrijving en het verkeer:",
    "instructionTr": "Yol tarifi ve ulaşım cümlelerindeki eksik kelimeleri veya fiil parçalarını yerleştirin.",
    "instructionEn": "Place direction words and verb parts into the sentences.",
    "items": [
      {
        "id": "m_ex_026_1",
        "sentenceNl": "Ga bij de tweede stoplichten naar rechts en steek de brug ___.",
        "answer": "over"
      },
      {
        "id": "m_ex_026_2",
        "sentenceNl": "Loop rechtdoor tot aan de grote ___ met de fontein.",
        "answer": "rotonde"
      },
      {
        "id": "m_ex_026_3",
        "sentenceNl": "Ik bel je vanavond rond acht uur nog even ___.",
        "answer": "op"
      },
      {
        "id": "m_ex_026_4",
        "sentenceNl": "Op het centraal station moeten we helaas ___ op een andere trein.",
        "answer": "overstappen"
      },
      {
        "id": "m_ex_026_5",
        "sentenceNl": "Bij het kruispunt slaat de fietser plotseling ___.",
        "answer": "af"
      }
    ],
    "distractors": [
      "station",
      "instappen"
    ],
    "explanationTr": "'oversteken' (köprüden karşıya geçmek: steek ... over), 'rotonde' (dönel kavşak), 'opbellen' (telefon etmek: bel ... op), 'overstappen' (aktarma yapmak), 'afslaan' (sapmak: slaat ... af).",
    "explanationEn": "'over' (oversteken - to cross), 'rotonde' (roundabout), 'op' (opbellen - to call up), 'overstappen' (to transfer trains), 'af' (afslaan - to turn).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_027",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch13",
      "reactions",
      "opinions",
      "conversation",
      "matching"
    ],
    "questionNl": "Kies de juiste reactie of uitdrukking voor een mening:",
    "instructionTr": "Sohbette tepki verme ve fikir belirtme kalıplarını eşleştirin.",
    "instructionEn": "Match conversational reactions and opinion expressions.",
    "items": [
      {
        "id": "m_ex_027_1",
        "sentenceNl": "Wat ___ dat je je baan hebt verloren! Kan ik iets doen?",
        "answer": "jammer"
      },
      {
        "id": "m_ex_027_2",
        "sentenceNl": "___ mij is deze oplossing veel te duur en onpraktisch.",
        "answer": "Volgens"
      },
      {
        "id": "m_ex_027_3",
        "sentenceNl": "Echt ___? Dat had ik totaal niet verwacht!",
        "answer": "waar"
      },
      {
        "id": "m_ex_027_4",
        "sentenceNl": "Ik vind dat we dit weekend echt even moeten ___.",
        "answer": "ontspannen"
      },
      {
        "id": "m_ex_027_5",
        "sentenceNl": "Wat een geweldig ___ heb je gekregen voor je verjaardag!",
        "answer": "cadeau"
      }
    ],
    "distractors": [
      "leuk",
      "Denk"
    ],
    "explanationTr": "'Wat jammer' (Ne yazık!), 'Volgens mij' (Bana göre), 'Echt waar?' (Gerçekten mi?), 'ontspannen' (rahatlamak), 'cadeau' (hediye).",
    "explanationEn": "'jammer' (what a pity), 'Volgens mij' (in my opinion), 'Echt waar?' (really?), 'ontspannen' (to relax), 'cadeau' (present).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_028",
    "type": "matching",
    "tags": [
      "summary_ch12",
      "summary_ch13",
      "zullen",
      "visiting_friends",
      "social",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een belofte of sociaal bezoek:",
    "instructionTr": "Söz verme ('zullen') ve misafirlik ifadelerini eşleştirin.",
    "instructionEn": "Match words for promises with 'zullen' and visiting friends.",
    "items": [
      {
        "id": "m_ex_028_1",
        "sentenceNl": "Maak je geen zorgen, ik ___ je morgenochtend zeker helpen verhuizen.",
        "answer": "zal"
      },
      {
        "id": "m_ex_028_2",
        "sentenceNl": "Kom gezellig binnen en doe je jas lekker ___.",
        "answer": "uit"
      },
      {
        "id": "m_ex_028_3",
        "sentenceNl": "We ___ ons best doen om op tijd te zijn.",
        "answer": "zullen"
      },
      {
        "id": "m_ex_028_4",
        "sentenceNl": "Bedankt voor de gastvrijheid en de heerlijke ___!",
        "answer": "maaltijd"
      },
      {
        "id": "m_ex_028_5",
        "sentenceNl": "Neem plaats op de bank, wil je iets fris te ___?",
        "answer": "drinken"
      }
    ],
    "distractors": [
      "bent",
      "aan"
    ],
    "explanationTr": "'ik zal' (söz: ik zal helpen), 'jas uitdoen' (montunu çıkarmak), 'we zullen' (biz söz veriyoruz), 'maaltijd' (yemek/ziyafet), 'te drinken' (içecek bir şey).",
    "explanationEn": "'zal' (promise: I will), 'uit' (jas uitdoen - take off coat), 'zullen' (we will), 'maaltijd' (meal), 'drinken' (to drink).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_029",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch14",
      "sports",
      "indirect_questions",
      "routine",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor sporten en indirecte vragen:",
    "instructionTr": "Spor salonu ve dolaylı soru kalıplarını eşleştirin.",
    "instructionEn": "Match words for fitness and indirect questions.",
    "items": [
      {
        "id": "m_ex_029_1",
        "sentenceNl": "Kunt u mij vertellen ___ laat de groepsles yoga begint?",
        "answer": "hoe"
      },
      {
        "id": "m_ex_029_2",
        "sentenceNl": "Ik ga driemaal per week naar de ___ om fit te blijven.",
        "answer": "sportschool"
      },
      {
        "id": "m_ex_029_3",
        "sentenceNl": "Weet je toevallig ___ het zwembad vandaag open is?",
        "answer": "of"
      },
      {
        "id": "m_ex_029_4",
        "sentenceNl": "Na het hardlopen moet je je spieren goed ___.",
        "answer": "stretchen"
      },
      {
        "id": "m_ex_029_5",
        "sentenceNl": "Zij traint hard voor een halve ___ in oktober.",
        "answer": "marathon"
      }
    ],
    "distractors": [
      "fietsen",
      "douchen"
    ],
    "explanationTr": "'hoe laat' (saat kaçta), 'sportschool' (spor salonu), 'of' (olup olmadığını: weet je of...), 'stretchen' (esnemek), 'marathon' (maraton).",
    "explanationEn": "'hoe laat' (what time), 'sportschool' (gym), 'of' (whether/if), 'stretchen' (to stretch), 'marathon' (marathon).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_030",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch14",
      "future_zullen",
      "weather",
      "probability",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor toekomst en waarschijnlijkheid:",
    "instructionTr": "Gelecek zaman ve olasılık bildiren ('zullen' / 'gaan') yapıları eşleştirin.",
    "instructionEn": "Match words expressing future and probability.",
    "items": [
      {
        "id": "m_ex_030_1",
        "sentenceNl": "Kijk naar die donkere wolken, het zal vanmiddag wel gaan ___.",
        "answer": "regenen"
      },
      {
        "id": "m_ex_030_2",
        "sentenceNl": "Wij ___ volgend jaar verhuizen naar een grotere stad.",
        "answer": "gaan"
      },
      {
        "id": "m_ex_030_3",
        "sentenceNl": "Het examen zal vast niet heel erg moeilijk ___.",
        "answer": "zijn"
      },
      {
        "id": "m_ex_030_4",
        "sentenceNl": "Zij zal rond zes uur wel thuis ___, denk ik.",
        "answer": "komen"
      },
      {
        "id": "m_ex_030_5",
        "sentenceNl": "Volgens het weerbericht wordt het morgen mooi en ___.",
        "answer": "zonnig"
      }
    ],
    "distractors": [
      "hebben",
      "sneeuw"
    ],
    "explanationTr": "'regenen' (yağmur yağmak), 'gaan verhuizen' (taşınacağız), 'moeilijk zijn' (zor olmak), 'thuis komen' (eve gelmek), 'zonnig' (güneşli).",
    "explanationEn": "'regenen' (to rain), 'gaan' (are going to), 'zijn' (to be), 'komen' (to arrive), 'zonnig' (sunny).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_031",
    "type": "matching",
    "tags": [
      "summary_ch12",
      "summary_ch15",
      "train",
      "traffic",
      "ov_chipkaart",
      "matching"
    ],
    "questionNl": "Kies het juiste reiswoord voor het openbaar vervoer:",
    "instructionTr": "Toplu taşıma, tren ve istasyon kelimelerini eşleştirin.",
    "instructionEn": "Match public transit and train travel terms.",
    "items": [
      {
        "id": "m_ex_031_1",
        "sentenceNl": "Vergeet niet om bij het paaltje in te ___ met je ov-chipkaart.",
        "answer": "checken"
      },
      {
        "id": "m_ex_031_2",
        "sentenceNl": "De intercity naar Schiphol vertrekt vanaf ___ 4b.",
        "answer": "spoor"
      },
      {
        "id": "m_ex_031_3",
        "sentenceNl": "Wegens een seinstoring heeft de trein een kwartier ___.",
        "answer": "vertraging"
      },
      {
        "id": "m_ex_031_4",
        "sentenceNl": "U moet in Utrecht ___ op de sprinter naar Gouda.",
        "answer": "overstappen"
      },
      {
        "id": "m_ex_031_5",
        "sentenceNl": "Mag ik uw vervoersbewijs even ___ alstublieft?",
        "answer": "zien"
      }
    ],
    "distractors": [
      "kaartje",
      "kopen"
    ],
    "explanationTr": "'inchecken' (kart okutmak), 'spoor' (peron/hat numarası), 'vertraging' (rötar/gecikme), 'overstappen' (aktarma yapmak), 'zien' (bilet kontrolü: zien).",
    "explanationEn": "'inchecken' (check in), 'spoor' (track/platform), 'vertraging' (delay), 'overstappen' (transfer), 'zien' (to see/inspect).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_032",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "summary_ch15",
      "demonstrative_pronouns",
      "shopping",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord om iets aan te wijzen (welke, deze, die, dit, dat):",
    "instructionTr": "İşaret kelimelerini ('welke', 'deze', 'die', 'dit', 'dat') doğru cümlelerle eşleştirin.",
    "instructionEn": "Match pointing words (welke, deze, die, dit, dat) to the sentences.",
    "items": [
      {
        "id": "m_ex_032_1",
        "sentenceNl": "___ jas vind je mooier: de blauwe of de groene?",
        "answer": "Welke"
      },
      {
        "id": "m_ex_032_2",
        "sentenceNl": "Zie je mijn woordenboek daar op de tafel? ___ is vijftien euro.",
        "answer": "Dat"
      },
      {
        "id": "m_ex_032_3",
        "sentenceNl": "Zijn dat daar jouw schoenen? Nee, ___ zijn van mijn broer.",
        "answer": "die"
      },
      {
        "id": "m_ex_032_4",
        "sentenceNl": "___ hier naast mij is mijn nieuwe collega, ik stel hem graag aan je voor.",
        "answer": "Dit"
      },
      {
        "id": "m_ex_032_5",
        "sentenceNl": "Mag ik die appel? Nee, neem liever ___ hier, die is rijper.",
        "answer": "deze"
      }
    ],
    "distractors": [
      "jullie",
      "ons"
    ],
    "explanationTr": "'Welke' (hangi - de-woord/çoğul), 'Dat' (het woordenboek için), 'die' (çoğul ayakkabılar için), 'Dit is' (tanıtma kalıbı), 'deze hier' (yakındaki de-woord).",
    "explanationEn": "'Welke' (which), 'Dat' (that one - het-word), 'die' (those - plural), 'Dit is' (this is), 'deze' (this one here).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_033",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch16",
      "cinema",
      "tickets",
      "culture",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor bioscoop en ontspanning:",
    "instructionTr": "Sinema, film türleri ve bilet kelimelerini doğru cümlelere yerleştirin.",
    "instructionEn": "Place cinema, film genre, and ticketing words into the sentences.",
    "items": [
      {
        "id": "m_ex_033_1",
        "sentenceNl": "We gaan vanavond naar een spannende ___ met veel actie.",
        "answer": "film"
      },
      {
        "id": "m_ex_033_2",
        "sentenceNl": "Heb je online al twee kaartjes op de middelste rij ___?",
        "answer": "gereserveerd"
      },
      {
        "id": "m_ex_033_3",
        "sentenceNl": "Voordat de voorstelling begint, koop ik een grote bak zoete ___.",
        "answer": "popcorn"
      },
      {
        "id": "m_ex_033_4",
        "sentenceNl": "Volgens de recensie is dit een hilarische Nederlandse ___.",
        "answer": "komedie"
      },
      {
        "id": "m_ex_033_5",
        "sentenceNl": "De film is Nederlands gesproken met Engelse ___.",
        "answer": "ondertiteling"
      }
    ],
    "distractors": [
      "zaal",
      "bioscoop"
    ],
    "explanationTr": "'film' (film), 'gereserveerd' (ayırtılmış), 'popcorn' (patlamış mısır), 'komedie' (komedi), 'ondertiteling' (altyazı).",
    "explanationEn": "'film' (movie), 'gereserveerd' (booked/reserved), 'popcorn' (popcorn), 'komedie' (comedy), 'ondertiteling' (subtitles).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_034",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch16",
      "conjunctions_independent",
      "word_order",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord voor elke alledaagse zin (en, maar, want, dus, of):",
    "instructionTr": "İki cümleyi birbirine bağlayan kelimeleri (en, maar, want, dus, of) anlamına göre eşleştirin.",
    "instructionEn": "Match connecting words (en, maar, want, dus, of) based on sentence meaning.",
    "items": [
      {
        "id": "m_ex_034_1",
        "sentenceNl": "Ik wil graag naar de bioscoop, ___ ik heb helaas geen geld.",
        "answer": "maar"
      },
      {
        "id": "m_ex_034_2",
        "sentenceNl": "Zij blijft thuis, ___ zij voelt zich een beetje ziek.",
        "answer": "want"
      },
      {
        "id": "m_ex_034_3",
        "sentenceNl": "Het regent pijpenstelen, ___ we pakken vandaag de auto.",
        "answer": "dus"
      },
      {
        "id": "m_ex_034_4",
        "sentenceNl": "Wil je vanavond pizza eten ___ koken we zelf pasta?",
        "answer": "of"
      },
      {
        "id": "m_ex_034_5",
        "sentenceNl": "Tom haalt de drankjes ___ Sara zoekt alvast een tafeltje.",
        "answer": "en"
      }
    ],
    "distractors": [
      "omdat",
      "als"
    ],
    "explanationTr": "Ana cümle bağlaçları (hoofdzin) kelime sırasını değiştirmez: 'maar' (ama), 'want' (çünkü), 'dus' (bu yüzden), 'of' (veya), 'en' (ve).",
    "explanationEn": "Main-clause conjunctions keep normal word order: 'maar' (but), 'want' (because), 'dus' (so), 'of' (or), 'en' (and).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_035",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch17",
      "continuous",
      "aan_het",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord met 'aan het' (wat iemand nu doet):",
    "instructionTr": "Şu anda yapılan işleri anlatan 'aan het' cümlelerini doğru fiille eşleştirin.",
    "instructionEn": "Match the action verbs used with 'aan het' (what someone is doing right now).",
    "items": [
      {
        "id": "m_ex_035_1",
        "sentenceNl": "Stoort het als ik bel? Nee, ik ben net een boek aan het ___.",
        "answer": "lezen"
      },
      {
        "id": "m_ex_035_2",
        "sentenceNl": "De kinderen zijn buiten in de tuin aan het ___.",
        "answer": "spelen"
      },
      {
        "id": "m_ex_035_3",
        "sentenceNl": "Tina en Sam zijn in de keuken samen het avondeten aan het ___.",
        "answer": "koken"
      },
      {
        "id": "m_ex_035_4",
        "sentenceNl": "Stoor hem niet, hij is geconcentreerd aan het ___.",
        "answer": "werken"
      },
      {
        "id": "m_ex_035_5",
        "sentenceNl": "We waren gisteren urenlang aan het ___ door het bos.",
        "answer": "wandelen"
      }
    ],
    "distractors": [
      "gedaan",
      "slaapt"
    ],
    "explanationTr": "'aan het' arkasından daima fiilin yalın (hele werkwoord) hali gelir: 'aan het lezen', 'aan het spelen', 'aan het koken', 'aan het werken', 'aan het wandelen'.",
    "explanationEn": "'aan het' is followed by the base form of the verb (hele werkwoord): 'aan het lezen' (reading), 'spelen' (playing), 'koken' (cooking), 'werken' (working), 'wandelen' (walking).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_036",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch17",
      "er_daar",
      "pronouns",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste verwijswoord of werkwoord voor 'er' en 'daar':",
    "instructionTr": "Hollandacada yer ve mevcudiyet belirten 'er' / 'daar' ve konum kelimelerini eşleştirin.",
    "instructionEn": "Match referencing words and verbs with 'er' and 'daar'.",
    "items": [
      {
        "id": "m_ex_036_1",
        "sentenceNl": "Kijk, ___ staat de nieuwe bibliotheek van de stad!",
        "answer": "daar"
      },
      {
        "id": "m_ex_036_2",
        "sentenceNl": "Ben je al in dat restaurant geweest? Ja, ik heb ___ gisteren gegeten.",
        "answer": "er"
      },
      {
        "id": "m_ex_036_3",
        "sentenceNl": "In deze wijk ___ veel jonge gezinnen met kinderen.",
        "answer": "wonen"
      },
      {
        "id": "m_ex_036_4",
        "sentenceNl": "Kom eens even naar ___ kijken wat ik gevonden heb!",
        "answer": "hier"
      },
      {
        "id": "m_ex_036_5",
        "sentenceNl": "In het voorjaar zie je ___ in het park heel veel tulpen, in elke hoek!",
        "answer": "overal"
      }
    ],
    "distractors": [
      "ergens",
      "waar"
    ],
    "explanationTr": "'daar' (orada - işaret), 'er gegeten' (orada yemiş olmak), 'wonen' (yaşarlar), 'hier' (buraya), 'overal' (her yerde).",
    "explanationEn": "'daar' (over there), 'er' (referring to place), 'wonen' (live), 'hier' (here), 'overal' (everywhere).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_037",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "summary_ch18",
      "conjunctions_subclauses",
      "word_order",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord (dat, omdat, als, terwijl, of):",
    "instructionTr": "Cümleleri bağlayan ve fiili sona gönderen kelimeleri (dat, omdat, als, terwijl, of) eşleştirin.",
    "instructionEn": "Match connecting words (dat, omdat, als, terwijl, of) that place the verb at the end.",
    "items": [
      {
        "id": "m_ex_037_1",
        "sentenceNl": "Ik denk ___ het morgen een warme dag wordt.",
        "answer": "dat"
      },
      {
        "id": "m_ex_037_2",
        "sentenceNl": "Zij kan niet komen ___ haar kind ziek is.",
        "answer": "omdat"
      },
      {
        "id": "m_ex_037_3",
        "sentenceNl": "___ het vanmiddag regent, blijven we gezellig binnen.",
        "answer": "Als"
      },
      {
        "id": "m_ex_037_4",
        "sentenceNl": "Hij luistert naar muziek ___ hij aan het koken is.",
        "answer": "terwijl"
      },
      {
        "id": "m_ex_037_5",
        "sentenceNl": "Weet jij ___ deze trein rechtstreeks naar Schiphol rijdt?",
        "answer": "of"
      }
    ],
    "distractors": [
      "want",
      "maar"
    ],
    "explanationTr": "Yan cümle bağlaçları (bijzin) fiili en sona atar: 'dat' (-dığını), 'omdat' (çünkü/-dığı için), 'Als' (eğer/-dığında), 'terwijl' (iken), 'of' (olup olmadığını).",
    "explanationEn": "Sub-clause conjunctions (bijzin) send the verb to the end: 'dat' (that), 'omdat' (because), 'Als' (if/when), 'terwijl' (while), 'of' (whether).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_038",
    "type": "matching",
    "tags": [
      "summary_ch17",
      "summary_ch18",
      "police",
      "theft",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een aangifte bij de politie:",
    "instructionTr": "Polise suç duyurusunda bulunma (aangifte doen) kelimelerini eşleştirin.",
    "instructionEn": "Match terms used when filing a police report for theft.",
    "items": [
      {
        "id": "m_ex_038_1",
        "sentenceNl": "Ik wil graag ___ doen omdat iemand mijn fiets heeft meegenomen.",
        "answer": "aangifte"
      },
      {
        "id": "m_ex_038_2",
        "sentenceNl": "Mijn tas met mijn paspoort en portemonnee is helemaal ___.",
        "answer": "kwijt"
      },
      {
        "id": "m_ex_038_3",
        "sentenceNl": "Kunt u een nauwkeurig ___ geven van de dader?",
        "answer": "signalement"
      },
      {
        "id": "m_ex_038_4",
        "sentenceNl": "De politieagent noteert alle gegevens in een officieel ___.",
        "answer": "rapport"
      },
      {
        "id": "m_ex_038_5",
        "sentenceNl": "Heeft u het serienummer van uw ___ telefoon bij de hand?",
        "answer": "gestolen"
      }
    ],
    "distractors": [
      "politiebureau",
      "vinden"
    ],
    "explanationTr": "'aangifte doen' (şikayette bulunmak), 'kwijt' (kayıp), 'signalement' (eşkal/fiziksel tanım), 'rapport' (tutanak/rapor), 'gestolen' (çalınmış).",
    "explanationEn": "'aangifte' (police report), 'kwijt' (lost/missing), 'signalement' (description of suspect), 'rapport' (report), 'gestolen' (stolen).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_039",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "summary_ch18",
      "police",
      "appearance",
      "clothing",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het beschrijven van een verdachte:",
    "instructionTr": "Şüpheli şahsın eşkal ve giyim tarifindeki boşlukları doldurun.",
    "instructionEn": "Fill in the blanks describing a suspect's appearance and clothes.",
    "items": [
      {
        "id": "m_ex_039_1",
        "sentenceNl": "De dader was een man met kort blond ___ en een baard.",
        "answer": "haar"
      },
      {
        "id": "m_ex_039_2",
        "sentenceNl": "Hij had een geschatte ___ van ongeveer 1 meter 85.",
        "answer": "lengte"
      },
      {
        "id": "m_ex_039_3",
        "sentenceNl": "De verdachte droeg een donkere ___ met een capuchon.",
        "answer": "jas"
      },
      {
        "id": "m_ex_039_4",
        "sentenceNl": "Het meest ___ detail was een litteken op zijn linkerwang.",
        "answer": "opvallende"
      },
      {
        "id": "m_ex_039_5",
        "sentenceNl": "Hij rende snel weg in de ___ van het station.",
        "answer": "richting"
      }
    ],
    "distractors": [
      "ogen",
      "leeftijd"
    ],
    "explanationTr": "'haar' (saç), 'lengte' (boy), 'jas' (ceket/mont), 'opvallende' (dikkat çeken), 'richting' (yön).",
    "explanationEn": "'haar' (hair), 'lengte' (height), 'jas' (jacket), 'opvallende' (striking/notable), 'richting' (direction).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_040",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch18",
      "train",
      "police",
      "lost_found",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor verloren spullen en stationsbeveiliging:",
    "instructionTr": "İstasyonda kayıp eşya ve güvenlik ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words related to lost items and station security.",
    "items": [
      {
        "id": "m_ex_040_1",
        "sentenceNl": "Ik heb mijn rugzak per ongeluk in het bagagerek van de trein laten ___.",
        "answer": "liggen"
      },
      {
        "id": "m_ex_040_2",
        "sentenceNl": "Kijk op de website van de spoorwegen bij gevonden ___.",
        "answer": "voorwerpen"
      },
      {
        "id": "m_ex_040_3",
        "sentenceNl": "De conducteur waarschuwde de passagiers voor actieve ___ in de coupé.",
        "answer": "zakkenrollers"
      },
      {
        "id": "m_ex_040_4",
        "sentenceNl": "Gelukkig heeft een eerlijke vinder mijn tas bij de balie ___.",
        "answer": "ingeleverd"
      },
      {
        "id": "m_ex_040_5",
        "sentenceNl": "U moet uw identiteitsbewijs tonen om het pakket op te ___.",
        "answer": "halen"
      }
    ],
    "distractors": [
      "koffer",
      "zoeken"
    ],
    "explanationTr": "'laten liggen' (unutmak/bırakmak), 'gevonden voorwerpen' (kayıp eşya bürosu), 'zakkenrollers' (yankesiciler), 'ingeleverd' (teslim edilmiş), 'ophalen' (teslim almak).",
    "explanationEn": "'liggen' (laten liggen - leave behind), 'voorwerpen' (gevonden voorwerpen - lost property), 'zakkenrollers' (pickpockets), 'ingeleverd' (handed in), 'halen' (ophalen - pick up).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_041",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch2",
      "summary_ch4",
      "work",
      "routine",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor werk, beroep en collega's:",
    "instructionTr": "İş hayatı, meslekler ve iş arkadaşları ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words concerning work, professions, and colleagues.",
    "items": [
      {
        "id": "m_ex_041_1",
        "sentenceNl": "Wat voor ___ doe jij bij dat internationale IT-bedrijf?",
        "answer": "werk"
      },
      {
        "id": "m_ex_041_2",
        "sentenceNl": "Om half één lunchen we altijd gezellig met al onze ___.",
        "answer": "collega's"
      },
      {
        "id": "m_ex_041_3",
        "sentenceNl": "Mijn vriendin werkt als verpleegkundige in een groot ___.",
        "answer": "ziekenhuis"
      },
      {
        "id": "m_ex_041_4",
        "sentenceNl": "We houden elke maandagochtend een korte team___.",
        "answer": "vergadering"
      },
      {
        "id": "m_ex_041_5",
        "sentenceNl": "Na vier uur geconcentreerd werken neem ik even een kwartier ___.",
        "answer": "pauze"
      }
    ],
    "distractors": [
      "kantoor",
      "student"
    ],
    "explanationTr": "'werk' (iş), 'collega's' (iş arkadaşları), 'ziekenhuis' (hastane), 'vergadering' (toplantı), 'pauze' (mola).",
    "explanationEn": "'werk' (work), 'collega's' (colleagues), 'ziekenhuis' (hospital), 'vergadering' (meeting), 'pauze' (break).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_042",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "summary_ch5",
      "food",
      "family",
      "cooking",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor koken en ingrediënten:",
    "instructionTr": "Yemek yapma, malzemeler ve mutfak kelimelerini eşleştirin.",
    "instructionEn": "Match words for cooking, ingredients, and the kitchen.",
    "items": [
      {
        "id": "m_ex_042_1",
        "sentenceNl": "Lees eerst het ___ goed door voordat je begint met koken.",
        "answer": "recept"
      },
      {
        "id": "m_ex_042_2",
        "sentenceNl": "Kun je de uien en knoflook alvast fijn ___?",
        "answer": "snijden"
      },
      {
        "id": "m_ex_042_3",
        "sentenceNl": "Zet de soep op het vuur in een grote ___.",
        "answer": "pan"
      },
      {
        "id": "m_ex_042_4",
        "sentenceNl": "We hebben voor dit gerecht verse ___ van de markt nodig.",
        "answer": "ingrediënten"
      },
      {
        "id": "m_ex_042_5",
        "sentenceNl": "Voeg een snufje zwarte peper en een beetje ___ toe.",
        "answer": "zout"
      }
    ],
    "distractors": [
      "bakken",
      "bord"
    ],
    "explanationTr": "'recept' (tarif), 'snijden' (doğramak), 'pan' (tencere), 'ingrediënten' (malzemeler), 'zout' (tuz).",
    "explanationEn": "'recept' (recipe), 'snijden' (to cut/chop), 'pan' (pot), 'ingrediënten' (ingredients), 'zout' (salt).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_043",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch6",
      "cafe_phrases",
      "restaurant",
      "social",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de Nederlandse borrelcultuur:",
    "instructionTr": "Hollanda kafe ve atıştırmalık kültürüne ait kelimeleri eşleştirin.",
    "instructionEn": "Match words related to Dutch café and snack culture.",
    "items": [
      {
        "id": "m_ex_043_1",
        "sentenceNl": "Zullen we op vrijdagmiddag gezellig een uurtje gaan ___?",
        "answer": "borrelen"
      },
      {
        "id": "m_ex_043_2",
        "sentenceNl": "Ober, mogen wij een portie warme ___ met mosterd?",
        "answer": "bitterballen"
      },
      {
        "id": "m_ex_043_3",
        "sentenceNl": "Proost op het goede nieuws, bestel allemaal een lekker ___!",
        "answer": "drankje"
      },
      {
        "id": "m_ex_043_4",
        "sentenceNl": "Bij de borrel eten Nederlanders graag een schaaltje oude ___.",
        "answer": "kaas"
      },
      {
        "id": "m_ex_043_5",
        "sentenceNl": "Wij willen graag afrekenen, brengt u de ___ alstublieft?",
        "answer": "rekening"
      }
    ],
    "distractors": [
      "eten",
      "tafel"
    ],
    "explanationTr": "'borrelen' (içki ve atıştırmalık eşliğinde sohbet etmek), 'bitterballen' (Hollanda köftesi atıştırmalığı), 'drankje' (içecek), 'kaas' (eski peynir), 'rekening' (hesap).",
    "explanationEn": "'borrelen' (drinks and snacks gathering), 'bitterballen' (croquette balls), 'drankje' (drink), 'kaas' (cheese), 'rekening' (bill).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_044",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "summary_ch7",
      "clothing",
      "shopping",
      "afspraak",
      "matching"
    ],
    "questionNl": "Kies het juiste kleding- of winkelwoord:",
    "instructionTr": "Özel bir buluşma için alışveriş ve giyim kelimelerini eşleştirin.",
    "instructionEn": "Match clothing and shopping terms for a festive occasion.",
    "items": [
      {
        "id": "m_ex_044_1",
        "sentenceNl": "Voor de bruiloft zoekt hij een stijlvol donkerblauw ___.",
        "answer": "kostuum"
      },
      {
        "id": "m_ex_044_2",
        "sentenceNl": "Welke kleur ___ past het mooiste bij dit witte hemd?",
        "answer": "stropdas"
      },
      {
        "id": "m_ex_044_3",
        "sentenceNl": "Kijk even in de grote ___ om te zien hoe de jurk valt.",
        "answer": "spiegel"
      },
      {
        "id": "m_ex_044_4",
        "sentenceNl": "U kunt dit artikel binnen dertig dagen ___ met de bon.",
        "answer": "ruilen"
      },
      {
        "id": "m_ex_044_5",
        "sentenceNl": "Gaat u maar naar de ___, de verkoopster helpt u daar verder.",
        "answer": "kassa"
      }
    ],
    "distractors": [
      "trui",
      "kopen"
    ],
    "explanationTr": "'kostuum' (takım elbise), 'stropdas' (kravat), 'spiegel' (ayna), 'ruilen' (değiştirmek/iade etmek), 'kassa' (kasa).",
    "explanationEn": "'kostuum' (suit), 'stropdas' (tie), 'spiegel' (mirror), 'ruilen' (to exchange), 'kassa' (cash register).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_045",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch8",
      "housing",
      "furniture",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het inrichten van een huis:",
    "instructionTr": "Ev döşeme, mobilyalar ve dekorasyon kelimelerini eşleştirin.",
    "instructionEn": "Match words for furnishing and decorating a home.",
    "items": [
      {
        "id": "m_ex_045_1",
        "sentenceNl": "We hangen nieuwe lichtgrijze ___ voor de grote ramen.",
        "answer": "gordijnen"
      },
      {
        "id": "m_ex_045_2",
        "sentenceNl": "Op de houten vloer leggen we een zacht wollen ___.",
        "answer": "kleed"
      },
      {
        "id": "m_ex_045_3",
        "sentenceNl": "Er staan groene planten op de brede ___ bij het raam.",
        "answer": "vensterbank"
      },
      {
        "id": "m_ex_045_4",
        "sentenceNl": "In de woonkamer zetten we een comfortabele driepersoons ___.",
        "answer": "bank"
      },
      {
        "id": "m_ex_045_5",
        "sentenceNl": "De muren schilderen we in een lichte, warme ___.",
        "answer": "kleur"
      }
    ],
    "distractors": [
      "stoel",
      "tuin"
    ],
    "explanationTr": "'gordijnen' (perdeler), 'kleed' (halı/kilim), 'vensterbank' (pencere pervazı), 'bank' (kanepe/koltuk), 'kleur' (renk).",
    "explanationEn": "'gordijnen' (curtains), 'kleed' (rug), 'vensterbank' (windowsill), 'bank' (couch/sofa), 'kleur' (color).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_046",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "summary_ch9",
      "health",
      "food",
      "advice",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor gezondheid en voeding:",
    "instructionTr": "Sağlıklı beslenme ve iyileşme ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words concerning healthy nutrition and recovery.",
    "items": [
      {
        "id": "m_ex_046_1",
        "sentenceNl": "Eet dagelijks voldoende groente voor je dagelijkse dosis ___.",
        "answer": "vitamines"
      },
      {
        "id": "m_ex_046_2",
        "sentenceNl": "Als je grieperig bent, moet je vooral veel kamillethee ___.",
        "answer": "drinken"
      },
      {
        "id": "m_ex_046_3",
        "sentenceNl": "Een goede nachtrust is essentieel voor een snel ___.",
        "answer": "herstel"
      },
      {
        "id": "m_ex_046_4",
        "sentenceNl": "Hij vermijdt te veel suiker en vet in zijn dagelijkse ___.",
        "answer": "dieet"
      },
      {
        "id": "m_ex_046_5",
        "sentenceNl": "Mijn lichaam voelt na een week ziekte gelukkig weer ___ aan.",
        "answer": "sterk"
      }
    ],
    "distractors": [
      "eten",
      "moe"
    ],
    "explanationTr": "'vitamines' (vitaminler), 'drinken' (içmek), 'herstel' (iyileşme), 'dieet' (beslenme düzeni/diyet), 'sterk' (güçlü).",
    "explanationEn": "'vitamines' (vitamins), 'drinken' (to drink), 'herstel' (recovery), 'dieet' (diet), 'sterk' (strong).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_047",
    "type": "matching",
    "tags": [
      "summary_ch7",
      "summary_ch10",
      "bike",
      "clothing",
      "weather",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor fietsen door weer en wind:",
    "instructionTr": "Hollanda havasında bisiklet sürme ve yağmur giysilerini eşleştirin.",
    "instructionEn": "Match words for cycling in Dutch weather and rain gear.",
    "items": [
      {
        "id": "m_ex_047_1",
        "sentenceNl": "Trek je waterdichte ___ aan, want er is zware regen voorspeld.",
        "answer": "regenjas"
      },
      {
        "id": "m_ex_047_2",
        "sentenceNl": "Zonder ___ spettert het modderwater zo tegen je rug op.",
        "answer": "spatbord"
      },
      {
        "id": "m_ex_047_3",
        "sentenceNl": "Op het fietspad heb je met storm vaak flinke tegen___.",
        "answer": "wind"
      },
      {
        "id": "m_ex_047_4",
        "sentenceNl": "Mijn warme wollen ___ beschermen mijn vingers tegen de vrieskou.",
        "answer": "handschoenen"
      },
      {
        "id": "m_ex_047_5",
        "sentenceNl": "Zorg dat de gele ___ op je wielen goed schoon zijn voor de veiligheid.",
        "answer": "reflectors"
      }
    ],
    "distractors": [
      "broek",
      "zadel"
    ],
    "explanationTr": "'regenjas' (yağmurluk), 'spatbord' (çamurluk), 'wind' (rüzgar: tegenwind = karşı rüzgar), 'handschoenen' (eldivenler), 'reflectors' (reflektörler).",
    "explanationEn": "'regenjas' (raincoat), 'spatbord' (mudguard), 'wind' (wind), 'handschoenen' (gloves), 'reflectors' (reflectors).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_048",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch11",
      "housing",
      "social",
      "birthdays",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor verhuizen en samenwonen:",
    "instructionTr": "Taşınma, ev arkadaşlığı ve kutlama kelimelerini eşleştirin.",
    "instructionEn": "Match words for moving, housemates, and housewarming.",
    "items": [
      {
        "id": "m_ex_048_1",
        "sentenceNl": "We hebben alle boeken en servies in kartonnen ___ ingepakt.",
        "answer": "dozen"
      },
      {
        "id": "m_ex_048_2",
        "sentenceNl": "Zij deelt de keuken en badkamer met twee gezellige ___.",
        "answer": "huisgenoten"
      },
      {
        "id": "m_ex_048_3",
        "sentenceNl": "Zaterdag vieren we onze intrek met een knallend ___.",
        "answer": "feest"
      },
      {
        "id": "m_ex_048_4",
        "sentenceNl": "Iedere gast bracht een leuk plantje of een flesje wijn als ___ mee.",
        "answer": "cadeau"
      },
      {
        "id": "m_ex_048_5",
        "sentenceNl": "De buren kwamen langs op het feest en kletsten ___ mee.",
        "answer": "gezellig"
      }
    ],
    "distractors": [
      "kamers",
      "mooi"
    ],
    "explanationTr": "'dozen' (verhuisdozen - koliler), 'huisgenoten' (ev arkadaşları), 'feest' (parti), 'cadeau' (hediye), 'gezellig' (samimi/keyifli).",
    "explanationEn": "'dozen' (boxes), 'huisgenoten' (housemates), 'feest' (party), 'cadeau' (gift), 'gezellig' (cozy/sociable).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_049",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "summary_ch12",
      "directions",
      "health",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de route naar het medisch centrum:",
    "instructionTr": "Hastaneye gidiş ve yön tarifi terimlerini eşleştirin.",
    "instructionEn": "Match terms for navigating to the hospital and medical clinic.",
    "items": [
      {
        "id": "m_ex_049_1",
        "sentenceNl": "Meld u bij binnenkomst eerst bij de centrale balie van de ___.",
        "answer": "receptie"
      },
      {
        "id": "m_ex_049_2",
        "sentenceNl": "Voor spoedgevallen volgt u de rode borden naar de eerste ___.",
        "answer": "hulp"
      },
      {
        "id": "m_ex_049_3",
        "sentenceNl": "De polikliniek bevindt zich op de derde ___ aan de rechterkant.",
        "answer": "verdieping"
      },
      {
        "id": "m_ex_049_4",
        "sentenceNl": "U kunt de trap nemen of met de ___ omhoog gaan.",
        "answer": "lift"
      },
      {
        "id": "m_ex_049_5",
        "sentenceNl": "Parkeer uw auto in de ondergrondse ___ achter het gebouw.",
        "answer": "garage"
      }
    ],
    "distractors": [
      "apotheek",
      "straat"
    ],
    "explanationTr": "'receptie' (danışma/resepsiyon), 'eerste hulp' (acil servis), 'verdieping' (kat), 'lift' (asansör), 'garage' (otopark).",
    "explanationEn": "'receptie' (reception), 'hulp' (eerste hulp - emergency room), 'verdieping' (floor/storey), 'lift' (elevator), 'garage' (parking garage).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_050",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch13",
      "bike",
      "weather",
      "small_talk",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een gezellige fietstocht en het weer:",
    "instructionTr": "Bisiklet turu, hava durumu sohbeti ve arkadaşlık terimlerini eşleştirin.",
    "instructionEn": "Match words for a cycling trip, weather talk, and leisure.",
    "items": [
      {
        "id": "m_ex_050_1",
        "sentenceNl": "We hebben vandaag geluk met het weer: de zon schijnt en het is heerlijk ___.",
        "answer": "warm"
      },
      {
        "id": "m_ex_050_2",
        "sentenceNl": "Volg de groene bordjes van de ___ naar het volgende dorp.",
        "answer": "fietsroute"
      },
      {
        "id": "m_ex_050_3",
        "sentenceNl": "Zullen we even pauzeren op dit bankje en onze broodjes ___?",
        "answer": "opeten"
      },
      {
        "id": "m_ex_050_4",
        "sentenceNl": "Pomp eerst je banden op met de fietspomp voor voldoende ___.",
        "answer": "spanning"
      },
      {
        "id": "m_ex_050_5",
        "sentenceNl": "We hebben geen regenjas nodig, want het blijft vandaag helemaal ___.",
        "answer": "droog"
      }
    ],
    "distractors": [
      "koud",
      "wind"
    ],
    "explanationTr": "'warm' (ılık/sıcak), 'fietsroute' (bisiklet rotası), 'opeten' (yiyip bitirmek), 'spanning' (lastik basıncı), 'droog' (kuru/yağışsız).",
    "explanationEn": "'warm' (warm), 'fietsroute' (cycle route), 'opeten' (to eat up), 'spanning' (pressure), 'droog' (dry).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_051",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch14",
      "sports",
      "reflexive_verbs",
      "routine",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor fitness en inschrijving:",
    "instructionTr": "Spor salonuna kayıt ve egzersiz rutinindeki kelimeleri eşleştirin.",
    "instructionEn": "Match words for fitness routines and gym registration.",
    "items": [
      {
        "id": "m_ex_051_1",
        "sentenceNl": "Vul hier uw persoonlijke gegevens in op het inschrijf___.",
        "answer": "formulier"
      },
      {
        "id": "m_ex_051_2",
        "sentenceNl": "De maandelijkse ___ wordt automatisch van uw rekening afgeschreven.",
        "answer": "contributie"
      },
      {
        "id": "m_ex_051_3",
        "sentenceNl": "Na een intensieve workout ga ik me lekker warm ___.",
        "answer": "douchen"
      },
      {
        "id": "m_ex_051_4",
        "sentenceNl": "Vergeet niet om een schone ___ mee te nemen voor op de apparaten.",
        "answer": "handdoek"
      },
      {
        "id": "m_ex_051_5",
        "sentenceNl": "De instructeur legt uit hoe je deze oefening veilig kunt ___.",
        "answer": "uitvoeren"
      }
    ],
    "distractors": [
      "pas",
      "kleden"
    ],
    "explanationTr": "'inschrijfformulier' (kayıt formu), 'contributie' (üyelik aidatı), 'douchen' (duş almak), 'handdoek' (havlu), 'uitvoeren' (uygulamak/yapmak).",
    "explanationEn": "'formulier' (form), 'contributie' (membership fee), 'douchen' (to shower), 'handdoek' (towel), 'uitvoeren' (to perform).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_052",
    "type": "matching",
    "tags": [
      "summary_ch12",
      "summary_ch15",
      "train",
      "separable_verbs",
      "culture",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een cultureel dagje met de trein:",
    "instructionTr": "Tren yolculuğu ve müze ziyareti kelimelerini eşleştirin.",
    "instructionEn": "Match words for train journeys and visiting cultural venues.",
    "items": [
      {
        "id": "m_ex_052_1",
        "sentenceNl": "We stappen op Amsterdam Centraal ___ en lopen naar het Rijksmuseum.",
        "answer": "uit"
      },
      {
        "id": "m_ex_052_2",
        "sentenceNl": "Met een geldige Museumkaart heb je gratis ___ tot vaste exposities.",
        "answer": "toegang"
      },
      {
        "id": "m_ex_052_3",
        "sentenceNl": "Laat je kaartje scannen bij het poortje voordat je naar het ___ loopt.",
        "answer": "perron"
      },
      {
        "id": "m_ex_052_4",
        "sentenceNl": "In het museum is een beroemde verzameling schilderijen te ___.",
        "answer": "zien"
      },
      {
        "id": "m_ex_052_5",
        "sentenceNl": "We nemen de trein van half zes ___ naar Utrecht.",
        "answer": "terug"
      }
    ],
    "distractors": [
      "in",
      "bus"
    ],
    "explanationTr": "'uitstappen' (inmek: stappen uit), 'toegang' (giriş hakkı), 'perron' (peron), 'te zien' (görülebilir/sergileniyor), 'terug' (geri dönüş).",
    "explanationEn": "'uit' (uitstappen - to alight), 'toegang' (admission), 'perron' (platform), 'zien' (te zien - to see/on display), 'terug' (back).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_053",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch16",
      "cinema",
      "opinions",
      "culture",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een filmavondje met vrienden:",
    "instructionTr": "Sinema akşamı ve film değerlendirmesi ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words for a cinema evening and film review.",
    "items": [
      {
        "id": "m_ex_053_1",
        "sentenceNl": "Wat vond jij van het laatste stuk, dus het ___ van de film?",
        "answer": "einde"
      },
      {
        "id": "m_ex_053_2",
        "sentenceNl": "De bekende acteur speelde een hele goede ___ in de film.",
        "answer": "rol"
      },
      {
        "id": "m_ex_053_3",
        "sentenceNl": "In de pauze halen we even snel wat fris in de ___.",
        "answer": "foyer"
      },
      {
        "id": "m_ex_053_4",
        "sentenceNl": "Het verhaal was zo spannend dat niemand durfde te ___.",
        "answer": "praten"
      },
      {
        "id": "m_ex_053_5",
        "sentenceNl": "Zullen we de trailer eerst even online op onze telefoon ___?",
        "answer": "bekijken"
      }
    ],
    "distractors": [
      "begin",
      "kaartje"
    ],
    "explanationTr": "'einde' (son/final), 'rol' (rol), 'foyer' (fuaye/bekleme salonu), 'praten' (konuşmak), 'bekijken' (izlemek/göz atmak).",
    "explanationEn": "'einde' (ending), 'rol' (role), 'foyer' (foyer/lobby), 'praten' (to talk), 'bekijken' (to watch/check).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_054",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "summary_ch17",
      "daily_routine",
      "routine",
      "sports",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de ochtendroutine en het huishouden:",
    "instructionTr": "Sabah rutini ve ev işleri cümlelerindeki boşlukları doldurun.",
    "instructionEn": "Fill in the blanks for morning routine and household activities.",
    "items": [
      {
        "id": "m_ex_054_1",
        "sentenceNl": "De wekker gaat om zeven uur, maar ik blijf nog even lekker ___.",
        "answer": "liggen"
      },
      {
        "id": "m_ex_054_2",
        "sentenceNl": "Terwijl het water kookt, dekt Sam alvast de tafel voor het ___.",
        "answer": "ontbijt"
      },
      {
        "id": "m_ex_054_3",
        "sentenceNl": "Tina zet na het eten meteen de vuile borden ___ de vaatwasmachine.",
        "answer": "in"
      },
      {
        "id": "m_ex_054_4",
        "sentenceNl": "Voor vertrek smeert hij een paar boterhammen met jonge ___.",
        "answer": "kaas"
      },
      {
        "id": "m_ex_054_5",
        "sentenceNl": "Haast je, anders mis je straks nog de stoptrein van acht ___!",
        "answer": "uur"
      }
    ],
    "distractors": [
      "opstaan",
      "brood"
    ],
    "explanationTr": "'blijf liggen' (yatmaya devam etmek), 'ontbijt' (kahvaltı), 'in' (makinenin içine koymak), 'kaas' (peynir), 'acht uur' (saat sekiz).",
    "explanationEn": "'liggen' (stay in bed), 'ontbijt' (breakfast), 'in' (put inside), 'kaas' (cheese), 'uur' (o'clock).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_056",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "summary_ch18",
      "conjunctions_subclauses",
      "word_order",
      "past_tenses",
      "matching"
    ],
    "questionNl": "Kies het juiste tijdwoord om zinnen te verbinden (toen, nadat, voordat, terwijl, als):",
    "instructionTr": "Zaman kelimelerini (toen, nadat, voordat, terwijl, als) geçmiş ve şimdiki zamana göre eşleştirin.",
    "instructionEn": "Match time-connecting words (toen, nadat, voordat, terwijl, als) accurately.",
    "items": [
      {
        "id": "m_ex_056_1",
        "sentenceNl": "___ ik gisteren op het perron stond, zag ik mijn vriend.",
        "answer": "Toen"
      },
      {
        "id": "m_ex_056_2",
        "sentenceNl": "Bel me alsjeblieft ___ je veilig bent thuisgekomen.",
        "answer": "nadat"
      },
      {
        "id": "m_ex_056_3",
        "sentenceNl": "Controleer je portemonnee ___ je de winkel verlaat.",
        "answer": "voordat"
      },
      {
        "id": "m_ex_056_4",
        "sentenceNl": "Hij las een tijdschrift ___ de trein langzaam verder reed.",
        "answer": "terwijl"
      },
      {
        "id": "m_ex_056_5",
        "sentenceNl": "___ de zon schijnt, ga ik altijd op de fiets naar kantoor.",
        "answer": "Als"
      }
    ],
    "distractors": [
      "want",
      "omdat"
    ],
    "explanationTr": "Geçmişte tek seferlik olaylar için 'Toen' kullanılır. 'nadat' (-dikten sonra), 'voordat' (-meden önce), 'terwijl' (iken), genel/gelecek durumlar için 'Als' kullanılır.",
    "explanationEn": "'Toen' is used for specific past events. 'nadat' (after), 'voordat' (before), 'terwijl' (while), 'Als' (whenever/if in present/future).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_057",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "summary_ch18",
      "advice",
      "indirect_questions",
      "modal_verbs",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het geven en vragen van advies:",
    "instructionTr": "Tavsiye isteme ve kibarca yol gösterme kalıplarını eşleştirin.",
    "instructionEn": "Match phrases for asking and giving advice politely.",
    "items": [
      {
        "id": "m_ex_057_1",
        "sentenceNl": "Wat zou jij in deze moeilijke situatie aanraden om te ___?",
        "answer": "doen"
      },
      {
        "id": "m_ex_057_2",
        "sentenceNl": "Je kunt het ___ even langs de balie gaan voor hulp.",
        "answer": "beste"
      },
      {
        "id": "m_ex_057_3",
        "sentenceNl": "Heeft u misschien een goede ___ voor een betrouwbare fietsenmaker?",
        "answer": "tip"
      },
      {
        "id": "m_ex_057_4",
        "sentenceNl": "Het is verstandig om altijd een kopie van je paspoort te ___.",
        "answer": "bewaren"
      },
      {
        "id": "m_ex_057_5",
        "sentenceNl": "Ik zou als ik jou was direct contact opnemen met de ___.",
        "answer": "bank"
      }
    ],
    "distractors": [
      "vragen",
      "moeten"
    ],
    "explanationTr": "'doen' (yapmak), 'het beste' (en iyisi: je kunt het beste...), 'tip' (ipucu/tavsiye), 'bewaren' (saklamak), 'bank' (banka).",
    "explanationEn": "'doen' (to do), 'beste' (je kunt het beste - you'd best), 'tip' (tip), 'bewaren' (to keep/store), 'bank' (bank).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_058",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch17",
      "er_daar",
      "prepositions",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord met 'er' (erin, op, ernaar, erover, ermee):",
    "instructionTr": "'Er' ile birleşen yer ve yön kelimelerini (erin, op, ernaar, erover, ermee) eşleştirin.",
    "instructionEn": "Match 'er' words (erin, erop, ermee, ernaar, erover) to the sentences.",
    "items": [
      {
        "id": "m_ex_058_1",
        "sentenceNl": "Hier is een lege doos; stop alle oude spullen maar ___.",
        "answer": "erin"
      },
      {
        "id": "m_ex_058_2",
        "sentenceNl": "Is dit een zachte stoel? Ja, ga er maar lekker ___ zitten.",
        "answer": "op"
      },
      {
        "id": "m_ex_058_3",
        "sentenceNl": "Heb je de nieuwe film al gezien? Nee, we gaan vanavond pas ___ kijken.",
        "answer": "ernaar"
      },
      {
        "id": "m_ex_058_4",
        "sentenceNl": "We hebben een probleem en we moeten ___ praten.",
        "answer": "erover"
      },
      {
        "id": "m_ex_058_5",
        "sentenceNl": "Dit is een handig stuk gereedschap; wat doe je ___?",
        "answer": "ermee"
      }
    ],
    "distractors": [
      "eruit",
      "erachter"
    ],
    "explanationTr": "'erin' (içine), 'erop' (üstüne), 'ernaar kijken' (ona bakmak/izlemek), 'erover praten' (onun hakkında konuşmak), 'ermee doen' (onunla yapmak).",
    "explanationEn": "'erin' (in it), 'op' (erop - on it), 'ernaar' (at it), 'erover' (about it), 'ermee' (with it).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_059",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch15",
      "train",
      "social",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor treinreizen en sociaal verkeer:",
    "instructionTr": "Yoğun saatlerde yolculuk ve sosyal nezaket ifadelerini eşleştirin.",
    "instructionEn": "Match terms for rush hour travel and social courtesies.",
    "items": [
      {
        "id": "m_ex_059_1",
        "sentenceNl": "Tijdens de ochtend___ tussen half acht en half negen zijn alle treinen overvol.",
        "answer": "spits"
      },
      {
        "id": "m_ex_059_2",
        "sentenceNl": "Pardon mevrouw, is deze zitplaats naast u misschien nog ___?",
        "answer": "vrij"
      },
      {
        "id": "m_ex_059_3",
        "sentenceNl": "Dank voor de gezellige middag, ik heb het ontzettend naar mijn zin ___.",
        "answer": "gehad"
      },
      {
        "id": "m_ex_059_4",
        "sentenceNl": "Met een daluren-abonnement reis je buiten de drukke uren met veertig procent ___.",
        "answer": "korting"
      },
      {
        "id": "m_ex_059_5",
        "sentenceNl": "Vergeet bij het verlaten van het station niet om uit te ___.",
        "answer": "checken"
      }
    ],
    "distractors": [
      "bezet",
      "trein"
    ],
    "explanationTr": "'spits' (yoğun saat / rush hour), 'vrij' (boş), 'gehad' (naar de zin gehad - keyif aldım), 'korting' (indirim), 'uitchecken' (çıkış okutması yapmak).",
    "explanationEn": "'spits' (rush hour), 'vrij' (free/unoccupied), 'gehad' (enjoyed myself), 'korting' (discount), 'checken' (uitchecken - check out).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_060",
    "type": "matching",
    "tags": [
      "summary_ch12",
      "summary_ch16",
      "culture",
      "directions",
      "cinema",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor stadscultuur en navigatie:",
    "instructionTr": "Şehir rehberliği, tiyatro ve şehir merkezi kelimelerini eşleştirin.",
    "instructionEn": "Match vocabulary for city culture, theatre, and navigation.",
    "items": [
      {
        "id": "m_ex_060_1",
        "sentenceNl": "In de historische ___ vind je talloze gezellige boetiekjes en cafés.",
        "answer": "binnenstad"
      },
      {
        "id": "m_ex_060_2",
        "sentenceNl": "Vanavond bezoeken we een klassieke theatervoorstelling in de ___.",
        "answer": "schouwburg"
      },
      {
        "id": "m_ex_060_3",
        "sentenceNl": "De gids leidt de toeristen langs eeuwenoude monumenten en ___.",
        "answer": "grachten"
      },
      {
        "id": "m_ex_060_4",
        "sentenceNl": "Je kunt je auto veilig parkeren in de ondergrondse parkeer___.",
        "answer": "garage"
      },
      {
        "id": "m_ex_060_5",
        "sentenceNl": "Volg de voetgangersborden naar het centrale markt___.",
        "answer": "plein"
      }
    ],
    "distractors": [
      "station",
      "museum"
    ],
    "explanationTr": "'binnenstad' (tarihi şehir merkezi), 'schouwburg' (şehir tiyatrosu), 'grachten' (kanallar), 'garage' (kapalı otopark), 'plein' (meydan).",
    "explanationEn": "'binnenstad' (inner city), 'schouwburg' (city theatre), 'grachten' (canals), 'garage' (parking garage), 'plein' (square).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_061",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch5",
      "market",
      "groente_fruit",
      "telwoorden",
      "matching"
    ],
    "questionNl": "Kies de juiste maat of verpakkingseenheid:",
    "instructionTr": "Pazardaki ölçü birimleri, paketleme ve miktarları eşleştirin.",
    "instructionEn": "Match measurement units, packaging, and quantities at the market.",
    "items": [
      {
        "id": "m_ex_061_1",
        "sentenceNl": "Mag ik van die Hollandse kaas graag een halve ___?",
        "answer": "kilo"
      },
      {
        "id": "m_ex_061_2",
        "sentenceNl": "In Nederland is een 'pond' gelijk aan vijfhonderd ___.",
        "answer": "gram"
      },
      {
        "id": "m_ex_061_3",
        "sentenceNl": "Wilt u deze sappige peren in een plastic zak of een papieren ___?",
        "answer": "tas"
      },
      {
        "id": "m_ex_061_4",
        "sentenceNl": "Een doosje verse eieren bevat meestal een half ___.",
        "answer": "dozijn"
      },
      {
        "id": "m_ex_061_5",
        "sentenceNl": "Wat is het ___ bedrag dat ik moet betalen?",
        "answer": "totale"
      }
    ],
    "distractors": [
      "liter",
      "stuk"
    ],
    "explanationTr": "'kilo' (kilogram), 'gram' (gram: een pond = 500 gram), 'tas' (torba/çanta), 'dozijn' (düzine: half dozijn = 6 tane), 'totale' (toplam tutar).",
    "explanationEn": "'kilo' (kilogram), 'gram' (grams), 'tas' (bag), 'dozijn' (dozen), 'totale' (total).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_062",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "summary_ch6",
      "restaurant",
      "food",
      "family",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een driegangendiner:",
    "instructionTr": "Üç kap yemek menüsü ve misafirlere ikram kelimelerini eşleştirin.",
    "instructionEn": "Match terms for a three-course dinner and hosting guests.",
    "items": [
      {
        "id": "m_ex_062_1",
        "sentenceNl": "Als ___ serveren we een lichte pompoensoep met stokbrood.",
        "answer": "voorgerecht"
      },
      {
        "id": "m_ex_062_2",
        "sentenceNl": "Het ___ bestaat uit gegrilde zalm met seizoensgroenten.",
        "answer": "hoofdgerecht"
      },
      {
        "id": "m_ex_062_3",
        "sentenceNl": "Mijn oma maakt het allerlekkerste chocolade___ van de familie.",
        "answer": "toetje"
      },
      {
        "id": "m_ex_062_4",
        "sentenceNl": "De gasten gaven grote ___ aan de gastheer voor het diner.",
        "answer": "complimenten"
      },
      {
        "id": "m_ex_062_5",
        "sentenceNl": "Dit stoofvlees is bijzonder mals en heerlijk van ___.",
        "answer": "smaak"
      }
    ],
    "distractors": [
      "drankje",
      "bord"
    ],
    "explanationTr": "'voorgerecht' (başlangıç yemeği), 'hoofdgerecht' (ana yemek), 'toetje' (tatlı), 'complimenten' (övgüler/iltifatlar), 'smaak' (tat/lezzet).",
    "explanationEn": "'voorgerecht' (starter), 'hoofdgerecht' (main course), 'toetje' (dessert), 'complimenten' (compliments), 'smaak' (taste/flavor).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_063",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch7",
      "shopping",
      "clothing",
      "prices",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor winkelacties en betalingen:",
    "instructionTr": "İndirimler, iade koşulları ve alışveriş terimlerini eşleştirin.",
    "instructionEn": "Match store promotions, return policies, and shopping terms.",
    "items": [
      {
        "id": "m_ex_063_1",
        "sentenceNl": "Tijdens de zomersale profiteert u van vijftig procent ___.",
        "answer": "korting"
      },
      {
        "id": "m_ex_063_2",
        "sentenceNl": "Mag ik de artikelen binnen veertien dagen ___ als ze niet passen?",
        "answer": "terugbrengen"
      },
      {
        "id": "m_ex_063_3",
        "sentenceNl": "Bewaar altijd uw originele ___ als aankoopbewijs.",
        "answer": "kassabon"
      },
      {
        "id": "m_ex_063_4",
        "sentenceNl": "U kunt bij deze kassa zowel contant betalen als contactloos ___.",
        "answer": "pinnen"
      },
      {
        "id": "m_ex_063_5",
        "sentenceNl": "Ik vind zwart te donker; is deze trui ook in een andere ___ (zoals blauw of groen)?",
        "answer": "kleur"
      }
    ],
    "distractors": [
      "tas",
      "geld"
    ],
    "explanationTr": "'korting' (indirim), 'terugbrengen' (geri getirmek/iade etmek), 'kassabon' (fiş/fatura), 'pinnen' (banka kartıyla ödemek), 'kleur' (renk).",
    "explanationEn": "'korting' (discount), 'terugbrengen' (to return), 'kassabon' (receipt), 'pinnen' (to pay by debit card), 'kleur' (color).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_064",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "summary_ch8",
      "housing",
      "afspraak",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het bezichtigen van een woning:",
    "instructionTr": "Emlakçı ile ev gezme ve kiralama randevusu terimlerini eşleştirin.",
    "instructionEn": "Match terms for viewing a property with an estate agent.",
    "items": [
      {
        "id": "m_ex_064_1",
        "sentenceNl": "We hebben morgenmiddag om twee uur een ___ gepland voor de flat.",
        "answer": "bezichtiging"
      },
      {
        "id": "m_ex_064_2",
        "sentenceNl": "De woonkamer is erg licht dankzij de grote ramen op het ___.",
        "answer": "zuiden"
      },
      {
        "id": "m_ex_064_3",
        "sentenceNl": "Het totale woonoppervlak bedraagt vijfentachtig vierkante ___.",
        "answer": "meter"
      },
      {
        "id": "m_ex_064_4",
        "sentenceNl": "Wanneer ontvangt de nieuwe huurder de officiële ___ van het huis?",
        "answer": "sleutels"
      },
      {
        "id": "m_ex_064_5",
        "sentenceNl": "De servicekosten zijn helaas niet in de kale huurprijs ___.",
        "answer": "inbegrepen"
      }
    ],
    "distractors": [
      "balkon",
      "tuin"
    ],
    "explanationTr": "'bezichtiging' (ev gezmesi/gösterimi), 'zuiden' (güney cephe), 'meter' (vierkante meter - metrekare), 'sleutels' (anahtarlar), 'inbegrepen' (dahil).",
    "explanationEn": "'bezichtiging' (viewing), 'zuiden' (south), 'meter' (metres), 'sleutels' (keys), 'inbegrepen' (included).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_065",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch9",
      "health",
      "body_parts",
      "hygiene",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor persoonlijke verzorging en hygiëne:",
    "instructionTr": "Kişisel bakım, diş ve vücut sağlığı kelimelerini eşleştirin.",
    "instructionEn": "Match terms for personal care, hygiene, and body wellness.",
    "items": [
      {
        "id": "m_ex_065_1",
        "sentenceNl": "Poets minimaal tweemaal per dag grondig je ___ met fluoride.",
        "answer": "tanden"
      },
      {
        "id": "m_ex_065_2",
        "sentenceNl": "Smeer in de zomer zonnebrandcrème om je ___ tegen verbranding te beschermen.",
        "answer": "huid"
      },
      {
        "id": "m_ex_065_3",
        "sentenceNl": "Was je handen regelmatig met warm water en zachte ___.",
        "answer": "zeep"
      },
      {
        "id": "m_ex_065_4",
        "sentenceNl": "Als je spierpijn hebt, helpt een warm bad om te ___.",
        "answer": "ontspannen"
      },
      {
        "id": "m_ex_065_5",
        "sentenceNl": "Voldoende water drinken zorgt voor een gezonde vocht___.",
        "answer": "balans"
      }
    ],
    "distractors": [
      "ogen",
      "longen"
    ],
    "explanationTr": "'tanden' (dişler), 'huid' (cilt/ten), 'zeep' (sabun), 'ontspannen' (gevşemek/rahatlamak), 'balans' (su dengesi).",
    "explanationEn": "'tanden' (teeth), 'huid' (skin), 'zeep' (soap), 'ontspannen' (to relax), 'balans' (balance).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_066",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "summary_ch10",
      "bike",
      "traffic",
      "work",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor vertraging en fietspech:",
    "instructionTr": "İşe giderken yaşanan aksilikler ve bisiklet arızalarını eşleştirin.",
    "instructionEn": "Match terms for morning commute mishaps and bike troubles.",
    "items": [
      {
        "id": "m_ex_066_1",
        "sentenceNl": "Mijn fietsketting brak plotseling af, daarom kom ik een half uur te ___.",
        "answer": "laat"
      },
      {
        "id": "m_ex_066_2",
        "sentenceNl": "Ik bel meteen mijn leidinggevende om mijn ___ aan te bieden.",
        "answer": "excuses"
      },
      {
        "id": "m_ex_066_3",
        "sentenceNl": "Gelukkig vond ik een nabijgelegen werkplaats waar ze hem konden ___.",
        "answer": "repareren"
      },
      {
        "id": "m_ex_066_4",
        "sentenceNl": "Voor noodgevallen neem ik de bus bij de dichtstbijzijnde ___.",
        "answer": "halte"
      },
      {
        "id": "m_ex_066_5",
        "sentenceNl": "Mijn baas reageerde begripvol en wenste me veel ___ met de reparatie.",
        "answer": "succes"
      }
    ],
    "distractors": [
      "vroeg",
      "trein"
    ],
    "explanationTr": "'te laat' (geç kalmak), 'excuses' (özür dilemek), 'repareren' (tamir etmek), 'halte' (durak), 'succes' (kolay gelsin/başarılar).",
    "explanationEn": "'laat' (late), 'excuses' (apologies), 'repareren' (to repair), 'halte' (bus stop), 'succes' (good luck).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_067",
    "type": "matching",
    "tags": [
      "summary_ch7",
      "summary_ch11",
      "birthdays",
      "social",
      "clothing",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor verjaardagscadeaus en feestjes:",
    "instructionTr": "Doğum günü hediyeleri, paketleme ve kutlama kelimelerini eşleştirin.",
    "instructionEn": "Match terms for birthday presents, gift-wrapping, and festivities.",
    "items": [
      {
        "id": "m_ex_067_1",
        "sentenceNl": "Pak het cadeau feestelijk in met glanzend inpak___.",
        "answer": "papier"
      },
      {
        "id": "m_ex_067_2",
        "sentenceNl": "Schrijf een lieve persoonlijke wens op de verjaardags___.",
        "answer": "kaart"
      },
      {
        "id": "m_ex_067_3",
        "sentenceNl": "Iedereen zingt luidkeels 'Lang zal hij ___' voor de jarige.",
        "answer": "leven"
      },
      {
        "id": "m_ex_067_4",
        "sentenceNl": "Zij blaast in één adem alle kaarsjes op de taart ___.",
        "answer": "uit"
      },
      {
        "id": "m_ex_067_5",
        "sentenceNl": "Het feest was een complete ___: hij wist van tevoren helemaal niets!",
        "answer": "verrassing"
      }
    ],
    "distractors": [
      "feest",
      "eten"
    ],
    "explanationTr": "'inpakpapier' (hediye paketi kağıdı), 'verjaardagskaart' (doğum günü kartı), 'leven' (Lang zal hij leven şarkısı), 'uitblazen' (üfleyip söndürmek: blaast uit), 'verrassing' (sürpriz).",
    "explanationEn": "'papier' (wrapping paper), 'kaart' (birthday card), 'leven' (Lang zal hij leven song), 'uit' (uitblazen - blow out), 'verrassing' (surprise).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_068",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch12",
      "directions",
      "housing",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de route en aankomst bij een flat:",
    "instructionTr": "Yeni eve yol tarifi ve binaya giriş kelimelerini eşleştirin.",
    "instructionEn": "Match words describing directions and arrival at an apartment building.",
    "items": [
      {
        "id": "m_ex_068_1",
        "sentenceNl": "Stuur me even je exacte adres en je viercijferige ___.",
        "answer": "postcode"
      },
      {
        "id": "m_ex_068_2",
        "sentenceNl": "Als je voor het flatgebouw staat, druk je op de ___ met mijn naam.",
        "answer": "bel"
      },
      {
        "id": "m_ex_068_3",
        "sentenceNl": "Ik doe de centrale voordeur voor je open via de ___.",
        "answer": "intercom"
      },
      {
        "id": "m_ex_068_4",
        "sentenceNl": "Mijn appartement ligt op de vierde etage, neem gerust de ___.",
        "answer": "lift"
      },
      {
        "id": "m_ex_068_5",
        "sentenceNl": "De trap is aan het einde van de gang aan de linker___.",
        "answer": "kant"
      }
    ],
    "distractors": [
      "deur",
      "huis"
    ],
    "explanationTr": "'postcode' (posta kodu), 'bel' (zil), 'intercom' (diyafon), 'lift' (asansör), 'linkerkant' (sol taraf).",
    "explanationEn": "'postcode' (postal code), 'bel' (doorbell), 'intercom' (intercom), 'lift' (elevator), 'kant' (linkerkant - left side).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_069",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "summary_ch13",
      "health",
      "visiting_friends",
      "social",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor buren die elkaar helpen bij ziekte:",
    "instructionTr": "Komşuluk yardımlaşması ve hastalıkta ilgi gösterme kalıplarını eşleştirin.",
    "instructionEn": "Match expressions for neighboring support and care during illness.",
    "items": [
      {
        "id": "m_ex_069_1",
        "sentenceNl": "De vriendelijke buurvrouw brengt een warme pan verse kippen___.",
        "answer": "soep"
      },
      {
        "id": "m_ex_069_2",
        "sentenceNl": "Laat het me weten als ik wat boodschappen voor je moet ___.",
        "answer": "halen"
      },
      {
        "id": "m_ex_069_3",
        "sentenceNl": "Kruip lekker onder een warme wollen deken op de ___.",
        "answer": "bank"
      },
      {
        "id": "m_ex_069_4",
        "sentenceNl": "Heel erg bedankt voor je lieve hulp en grote ___!",
        "answer": "steun"
      },
      {
        "id": "m_ex_069_5",
        "sentenceNl": "Het is een hele geruststelling om zulke fijne buren te ___.",
        "answer": "hebben"
      }
    ],
    "distractors": [
      "eten",
      "zijn"
    ],
    "explanationTr": "'soep' (çorba), 'halen' (boodschappen halen - alışveriş yapıp getirmek), 'bank' (kanepe), 'steun' (destek), 'hebben' (sahip olmak).",
    "explanationEn": "'soep' (soup), 'halen' (to fetch/pick up groceries), 'bank' (couch), 'steun' (support), 'hebben' (to have).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_070",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch14",
      "sports",
      "routine",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor fit blijven en sportieve discipline:",
    "instructionTr": "Antrenman programı, kondisyon ve motivasyon kelimelerini eşleştirin.",
    "instructionEn": "Match vocabulary on workout routines, stamina, and consistency.",
    "items": [
      {
        "id": "m_ex_070_1",
        "sentenceNl": "Om je conditie te verbeteren, moet je regelmatig blijven ___.",
        "answer": "trainen"
      },
      {
        "id": "m_ex_070_2",
        "sentenceNl": "Na de eerste zware les voelde ik overal hevige spier___.",
        "answer": "pijn"
      },
      {
        "id": "m_ex_070_3",
        "sentenceNl": "De fitnesscoach stelde een gebalanceerd week___ voor mij op.",
        "answer": "schema"
      },
      {
        "id": "m_ex_070_4",
        "sentenceNl": "Geef niet te snel op, het belangrijkste bij sport is ___.",
        "answer": "volhouden"
      },
      {
        "id": "m_ex_070_5",
        "sentenceNl": "Drink tijdens intensieve inspanning voldoende slokjes water om gehydrateerd te ___.",
        "answer": "blijven"
      }
    ],
    "distractors": [
      "lopen",
      "worden"
    ],
    "explanationTr": "'trainen' (antrenman yapmak), 'spierpijn' (kas ağrısı), 'schema' (program/çizelge), 'volhouden' (pes etmemek/istikrar göstermek), 'blijven' (gehydrateerd blijven - kalmak).",
    "explanationEn": "'trainen' (to train), 'pijn' (spierpijn - muscle ache), 'schema' (schedule), 'volhouden' (to persevere), 'blijven' (to remain).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_071",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "summary_ch18",
      "conjunctions_independent",
      "conjunctions_subclauses",
      "word_order",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord (let op de volgorde in de zin!):",
    "instructionTr": "Cümle dizilimine dikkat ederek bağlantı kelimelerini (want / omdat / dus / toen / of) eşleştirin.",
    "instructionEn": "Match connecting words (want, omdat, dus, toen, of) based on sentence word order.",
    "items": [
      {
        "id": "m_ex_071_1",
        "sentenceNl": "Hij koopt geen nieuwe auto, ___ hij heeft nu niet genoeg spaargeld.",
        "answer": "want"
      },
      {
        "id": "m_ex_071_2",
        "sentenceNl": "Zij fietst elke dag naar haar werk ___ het gezond is.",
        "answer": "omdat"
      },
      {
        "id": "m_ex_071_3",
        "sentenceNl": "Het vriest buiten hard, ___ doe je warme handschoenen aan.",
        "answer": "dus"
      },
      {
        "id": "m_ex_071_4",
        "sentenceNl": "We gingen snel naar binnen ___ het begon te regenen.",
        "answer": "toen"
      },
      {
        "id": "m_ex_071_5",
        "sentenceNl": "Ik vraag me af ___ Jan vanavond ook naar het feestje komt.",
        "answer": "of"
      }
    ],
    "distractors": [
      "maar",
      "ook"
    ],
    "explanationTr": "'want' özne+fiil dizilimini korur. 'omdat' fiili sona iter. 'dus' sonuç bildirir. 'toen' geçmişte -dığında anlamındadır. 'of' yan cümlede olup olmadığını bildirir.",
    "explanationEn": "'want' keeps regular SVO order. 'omdat' sends the verb to the end. 'dus' indicates result. 'toen' means 'when' in the past. 'of' means 'whether'.",
    "difficulty": 5,
    "quality": 3
  },
  {
    "id": "q_match_extra_072",
    "type": "matching",
    "tags": [
      "summary_ch17",
      "summary_ch18",
      "police",
      "daily_routine",
      "continuous",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het beschrijven van een gebeurtenis:",
    "instructionTr": "Olay anını anlatma ve tanıklık ifadelerini eşleştirin.",
    "instructionEn": "Match words describing a witnessed event and routine.",
    "items": [
      {
        "id": "m_ex_072_1",
        "sentenceNl": "Ik was net de hond aan het uitlaten toen ik plotseling een gil ___.",
        "answer": "hoorde"
      },
      {
        "id": "m_ex_072_2",
        "sentenceNl": "De vrouw zag alles gebeuren en was een belangrijke ___.",
        "answer": "getuige"
      },
      {
        "id": "m_ex_072_3",
        "sentenceNl": "De politieagent vroeg vriendelijk om mijn persoons___.",
        "answer": "gegevens"
      },
      {
        "id": "m_ex_072_4",
        "sentenceNl": "Het ongeluk gebeurde midden op de ___.",
        "answer": "dag"
      },
      {
        "id": "m_ex_072_5",
        "sentenceNl": "Zij kon zich het gezicht van de man nog heel goed ___.",
        "answer": "herinneren"
      }
    ],
    "distractors": [
      "zag",
      "straat"
    ],
    "explanationTr": "'hoorde' (duydum), 'getuige' (tanık), 'persoonsgegevens' (kişisel bilgiler), 'dag' (gün ortasında), 'herinneren' (hatırlamak).",
    "explanationEn": "'hoorde' (heard), 'getuige' (witness), 'gegevens' (personal details), 'dag' (day), 'herinneren' (to remember).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_073",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch18",
      "train",
      "police",
      "lost_found",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor bagage en meldingen:",
    "instructionTr": "Bagaj kaybı ve kayıp eşya bildirimi kelimelerini eşleştirin.",
    "instructionEn": "Match terms for luggage reporting and transit lost-property.",
    "items": [
      {
        "id": "m_ex_073_1",
        "sentenceNl": "Mijn zwarte rolkoffer met een rood lintje stond nog op het ___.",
        "answer": "perron"
      },
      {
        "id": "m_ex_073_2",
        "sentenceNl": "Meld verdachte tassen altijd direct bij het spoorweg___.",
        "answer": "personeel"
      },
      {
        "id": "m_ex_073_3",
        "sentenceNl": "Zit er aan de buitenkant van uw koffer een herkenbaar adres___?",
        "answer": "label"
      },
      {
        "id": "m_ex_073_4",
        "sentenceNl": "U kunt het verliesformulier digitaal invullen via de officiële ___.",
        "answer": "website"
      },
      {
        "id": "m_ex_073_5",
        "sentenceNl": "Als uw tas gevonden is, ontvangt u een bevestigings___.",
        "answer": "bericht"
      }
    ],
    "distractors": [
      "trein",
      "brief"
    ],
    "explanationTr": "'perron' (peron), 'spoorwegpersoneel' (demiryolu personeli), 'adreslabel' (adres etiketi), 'website' (web sitesi), 'bevestigingsbericht' (onay mesajı).",
    "explanationEn": "'perron' (platform), 'personeel' (staff), 'label' (address label), 'website' (website), 'bericht' (message).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_075",
    "type": "matching",
    "tags": [
      "summary_ch17",
      "summary_ch18",
      "prepositions",
      "housing",
      "police",
      "matching"
    ],
    "questionNl": "Kies het juiste plaatswoord (door, boven, naast, onder, tussen):",
    "instructionTr": "Konum ve yer belirten kelimeleri (door, boven, naast, onder, tussen) eşleştirin.",
    "instructionEn": "Match location words (door, boven, naast, onder, tussen) to the sentences.",
    "items": [
      {
        "id": "m_ex_075_1",
        "sentenceNl": "De inbreker klom ___ het geopende slaapkamerraam naar binnen.",
        "answer": "door"
      },
      {
        "id": "m_ex_075_2",
        "sentenceNl": "Er hangt een bewakingscamera ___ de ingang van het gebouw.",
        "answer": "boven"
      },
      {
        "id": "m_ex_075_3",
        "sentenceNl": "De auto stond geparkeerd vlak ___ het politiebureau.",
        "answer": "naast"
      },
      {
        "id": "m_ex_075_4",
        "sentenceNl": "De sleutel lag verstopt op de grond ___ de zware bloempot.",
        "answer": "onder"
      },
      {
        "id": "m_ex_075_5",
        "sentenceNl": "De dief verdween geruisloos ___ twee hoge heggen door.",
        "answer": "tussen"
      }
    ],
    "distractors": [
      "in",
      "op"
    ],
    "explanationTr": "'door' (içinden geçerek: door het raam), 'boven' (üzerinde), 'naast' (yanında), 'onder' (altında), 'tussen' (arasında).",
    "explanationEn": "'door' (through), 'boven' (above), 'naast' (next to), 'onder' (under), 'tussen' (between).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_076",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "summary_ch18",
      "sports",
      "police",
      "theft",
      "matching"
    ],
    "questionNl": "Kies het juiste woord bij diefstal in een sportcomplex:",
    "instructionTr": "Spor tesisi hırsızlık tutanağı kelimelerini eşleştirin.",
    "instructionEn": "Match vocabulary regarding sports facility locker thefts.",
    "items": [
      {
        "id": "m_ex_076_1",
        "sentenceNl": "Iemand heeft mijn metalen kleding___ in de kleedkamer opengebroken.",
        "answer": "kluisje"
      },
      {
        "id": "m_ex_076_2",
        "sentenceNl": "Mijn dure horloge en geld zijn helaas ___.",
        "answer": "verdwenen"
      },
      {
        "id": "m_ex_076_3",
        "sentenceNl": "De medewerker belt meteen met het politie___ 0900-8844.",
        "answer": "nummer"
      },
      {
        "id": "m_ex_076_4",
        "sentenceNl": "Laat nooit waardevolle spullen alleen in de kleedkamer ___.",
        "answer": "achter"
      },
      {
        "id": "m_ex_076_5",
        "sentenceNl": "De politie bekijkt meteen de beelden van de ___ in de gang.",
        "answer": "camera"
      }
    ],
    "distractors": [
      "tas",
      "slot"
    ],
    "explanationTr": "'kluisje' (dolap), 'verdwenen' (kaybolmuş), 'nummer' (numara), 'achterlaten' (geride bırakmak), 'camera' (güvenlik kamerası).",
    "explanationEn": "'kluisje' (locker), 'verdwenen' (disappeared), 'nummer' (number), 'achter' (leave behind), 'camera' (camera).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_077",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "summary_ch18",
      "subordinate_clauses",
      "word_order",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord (let op de volgorde na het eerste deel!):",
    "instructionTr": "Cümle başında 'Als/Omdat/Toen' olduğunda sonraki bölümdeki doğru fiili eşleştirin.",
    "instructionEn": "Match the correct verb in the second part of sentences starting with Als, Omdat, or Toen.",
    "items": [
      {
        "id": "m_ex_077_1",
        "sentenceNl": "Als het morgen mooi weer is, ___ we een lange fietstocht maken.",
        "answer": "gaan"
      },
      {
        "id": "m_ex_077_2",
        "sentenceNl": "Omdat hij te laat van huis vertrok, ___ hij zijn trein helaas.",
        "answer": "miste"
      },
      {
        "id": "m_ex_077_3",
        "sentenceNl": "Toen de politie arriveerde, ___ de dief al weg.",
        "answer": "was"
      },
      {
        "id": "m_ex_077_4",
        "sentenceNl": "Omdat zij erg moe was, ___ zij thuis op de bank.",
        "answer": "bleef"
      },
      {
        "id": "m_ex_077_5",
        "sentenceNl": "Voordat je de deur dichttrekt, moet je kijken of je je sleutels ___.",
        "answer": "hebt"
      }
    ],
    "distractors": [
      "gaat",
      "is"
    ],
    "explanationTr": "Yan cümle başa gelince ana cümle fiille başlar (inversie): 'gaan we', 'miste hij', 'was de dief', 'bleef zij'. Yan cümle içinde fiil en sondadır: 'sleutels hebt'.",
    "explanationEn": "When the sub-clause comes first, the main clause starts with the verb (inversion): 'gaan we', 'miste hij', 'was de dief', 'bleef zij'. Sub-clause verb at end: 'hebt'.",
    "difficulty": 5,
    "quality": 3
  },
  {
    "id": "q_match_extra_078",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch18",
      "police",
      "advice",
      "safety",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor preventietips en veiligheid:",
    "instructionTr": "Hırsızlığı önleme ve güvenlik tavsiyeleri kelimelerini eşleştirin.",
    "instructionEn": "Match terms for burglary prevention and safety advice.",
    "items": [
      {
        "id": "m_ex_078_1",
        "sentenceNl": "Draai altijd de voordeur goed op ___ als je weggaat.",
        "answer": "slot"
      },
      {
        "id": "m_ex_078_2",
        "sentenceNl": "Laat 's avonds een lamp aan als je niet thuis ___.",
        "answer": "bent"
      },
      {
        "id": "m_ex_078_3",
        "sentenceNl": "Draag je tas in drukke winkelstraten altijd dicht bij je ___.",
        "answer": "lichaam"
      },
      {
        "id": "m_ex_078_4",
        "sentenceNl": "Schrijf het framenummer van je nieuwe ___ altijd op voor als hij gestolen wordt.",
        "answer": "fiets"
      },
      {
        "id": "m_ex_078_5",
        "sentenceNl": "Bel bij een noodgeval direct het alarmnummer ___.",
        "answer": "112"
      }
    ],
    "distractors": [
      "sleutel",
      "politie"
    ],
    "explanationTr": "'slot' (kilit), 'bent' (evde değilken), 'lichaam' (vücut), 'fiets' (bisiklet), '112' (acil servis numarası).",
    "explanationEn": "'slot' (lock), 'bent' (are), 'lichaam' (body), 'fiets' (bicycle), '112' (emergency number).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_079",
    "type": "matching",
    "tags": [
      "summary_ch17",
      "summary_ch18",
      "conjunctions_subclauses",
      "daily_routine",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste tijdwoord in de zin (totdat, sinds, nadat, als, voordat):",
    "instructionTr": "Zaman bildiren kelimeleri (totdat, sinds, nadat, als, voordat) anlamlarına göre eşleştirin.",
    "instructionEn": "Match time words (totdat, sinds, nadat, als, voordat) by meaning.",
    "items": [
      {
        "id": "m_ex_079_1",
        "sentenceNl": "We wachten in de stationshal ___ de regen voorbij is.",
        "answer": "totdat"
      },
      {
        "id": "m_ex_079_2",
        "sentenceNl": "___ zij in Amsterdam woont, fietst ze elke dag naar school.",
        "answer": "Sinds"
      },
      {
        "id": "m_ex_079_3",
        "sentenceNl": "___ hij zijn ontbijt had opgegeten, poetste hij zijn tanden.",
        "answer": "Nadat"
      },
      {
        "id": "m_ex_079_4",
        "sentenceNl": "Je mag hier alleen gratis parkeren ___ je eerst een kaartje bij de kassa haalt.",
        "answer": "als"
      },
      {
        "id": "m_ex_079_5",
        "sentenceNl": "Controleer de vertrektijd ___ je vertrekt van huis.",
        "answer": "voordat"
      }
    ],
    "distractors": [
      "toen",
      "omdat"
    ],
    "explanationTr": "'totdat' (-e kadar), 'Sinds' (-den beri), 'Nadat' (-dikten sonra), 'als' (eğer), 'voordat' (-meden önce).",
    "explanationEn": "'totdat' (until), 'Sinds' (since), 'Nadat' (after), 'als' (if), 'voordat' (before).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_081",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch2",
      "irregular_verbs",
      "verbs_present",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord voor nu (zijn, doen, gaan, hebben, zien):",
    "instructionTr": "Sık kullanılan fiillerin şimdiki zaman çekimlerini eşleştirin.",
    "instructionEn": "Match common verbs in the present tense.",
    "items": [
      {
        "id": "m_ex_081_1",
        "sentenceNl": "Mijn ouders ___ al veertig jaar getrouwd.",
        "answer": "zijn"
      },
      {
        "id": "m_ex_081_2",
        "sentenceNl": "Wat ___ jij vanmiddag na schooltijd?",
        "answer": "doe"
      },
      {
        "id": "m_ex_081_3",
        "sentenceNl": "Zij ___ elke ochtend met de bus naar kantoor.",
        "answer": "gaat"
      },
      {
        "id": "m_ex_081_4",
        "sentenceNl": "___ u misschien een pen voor mij te leen?",
        "answer": "Heeft"
      },
      {
        "id": "m_ex_081_5",
        "sentenceNl": "Ik ___ die man daar achter de boom staan.",
        "answer": "zie"
      }
    ],
    "distractors": [
      "bent",
      "doet"
    ],
    "explanationTr": "'zijn' (çoğul anne-baba), 'doe jij' (inversiyonda kök 'doe'), 'gaat' (3. tekil), 'Heeft u' (u zamiriyle heeft), 'zie' (ik zie).",
    "explanationEn": "'zijn' (plural are), 'doe' (inversion with jij), 'gaat' (3rd person singular goes), 'Heeft' (polite has), 'zie' (1st person see).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_extra_082",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch6",
      "irregular_verbs",
      "past_tenses",
      "food",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord in de verleden tijd (eten, drinken en kopen):",
    "instructionTr": "Yemek ve alışveriş fiillerinin geçmiş zaman hallerini eşleştirin.",
    "instructionEn": "Match past-tense verbs for food and purchases.",
    "items": [
      {
        "id": "m_ex_082_1",
        "sentenceNl": "Gisteren ___ ik op de markt een kilo verse aardbeien.",
        "answer": "kocht"
      },
      {
        "id": "m_ex_082_2",
        "sentenceNl": "Wij ___ gisteravond een heerlijke vegetarische pizza.",
        "answer": "aten"
      },
      {
        "id": "m_ex_082_3",
        "sentenceNl": "Hij had dorst en ___ in één teug een heel glas water leeg.",
        "answer": "dronk"
      },
      {
        "id": "m_ex_082_4",
        "sentenceNl": "Als toetje ___ zij een schaaltje vanille-ijs met chocoladesaus.",
        "answer": "nam"
      },
      {
        "id": "m_ex_082_5",
        "sentenceNl": "De ober ___ ons vriendelijk de menukaart bij binnenkomst.",
        "answer": "gaf"
      }
    ],
    "distractors": [
      "dronken",
      "sliepen"
    ],
    "explanationTr": "'kopen' -> kocht, 'eten' çoğul -> aten, 'drinken' -> dronk, 'nemen' -> nam, 'geven' -> gaf.",
    "explanationEn": "'kopen' -> kocht (bought), 'eten' plural -> aten (ate), 'drinken' -> dronk (drank), 'nemen' -> nam (took), 'geven' -> gaf (gave).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_083",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch7",
      "adjectives",
      "comparatives",
      "adjectives_inflection",
      "matching"
    ],
    "questionNl": "Kies het juiste beschrijvende woord (mooi, duurder, beste, snelste):",
    "instructionTr": "Kelimeye göre '-e' eki alan veya karşılaştırma yapan kelimeleri eşleştirin.",
    "instructionEn": "Match describing words (with/without -e) and comparison forms.",
    "items": [
      {
        "id": "m_ex_083_1",
        "sentenceNl": "Dat is een ontzettend ___ boek over de Nederlandse geschiedenis.",
        "answer": "mooi"
      },
      {
        "id": "m_ex_083_2",
        "sentenceNl": "Zij kocht gisteren een ___ jurk in de uitverkoop.",
        "answer": "mooie"
      },
      {
        "id": "m_ex_083_3",
        "sentenceNl": "Dit hotel kost 200 euro per nacht en is dus veel ___ dan de jeugdherberg.",
        "answer": "duurder"
      },
      {
        "id": "m_ex_083_4",
        "sentenceNl": "Van alle studenten behaalde hij het ___ resultaat op het examen.",
        "answer": "beste"
      },
      {
        "id": "m_ex_083_5",
        "sentenceNl": "De trein is meestal het ___ vervoermiddel tussen grote steden.",
        "answer": "snelste"
      }
    ],
    "distractors": [
      "mooier",
      "duurste"
    ],
    "explanationTr": "'een mooi boek' (belirsiz het-woord sıfata -e almaz), 'een mooie jurk' (de-woord daima -e alır), 'duurder' (karşılaştırma: dan), 'beste' (en iyi), 'snelste' (en hızlı).",
    "explanationEn": "'mooi' (no -e for indefinite het-noun), 'mooie' (-e for de-noun), 'duurder' (comparative), 'beste' (superlative of goed), 'snelste' (fastest).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_084",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch10",
      "irregular_verbs",
      "past_tenses",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in de verleden tijd (gebleven, gebroken, gelopen):",
    "instructionTr": "'Hebben' veya 'zijn' ile kullanılan geçmiş zaman (ge-/ver-) kelimelerini eşleştirin.",
    "instructionEn": "Match past-tense verb forms (with ge-/ver-) used with 'hebben' or 'zijn'.",
    "items": [
      {
        "id": "m_ex_084_1",
        "sentenceNl": "Wij zijn gisteren de hele dag thuis ___ vanwege de storm.",
        "answer": "gebleven"
      },
      {
        "id": "m_ex_084_2",
        "sentenceNl": "Hij is bij het skiën gevallen en heeft zijn rechterarm ___.",
        "answer": "gebroken"
      },
      {
        "id": "m_ex_084_3",
        "sentenceNl": "Ik heb urenlang door de oude straatjes van de stad ___.",
        "answer": "gelopen"
      },
      {
        "id": "m_ex_084_4",
        "sentenceNl": "Heb je je fietssleutel eindelijk in je jaszak ___?",
        "answer": "gevonden"
      },
      {
        "id": "m_ex_084_5",
        "sentenceNl": "Zij heeft helaas haar dure gouden armband in de tram ___.",
        "answer": "verloren"
      }
    ],
    "distractors": [
      "gedaan",
      "gemaakt"
    ],
    "explanationTr": "Perfectum (geçmiş zaman): 'blijven' -> zijn gebleven, 'breken' -> heeft gebroken, 'lopen' -> heeft gelopen, 'vinden' -> heeft gevonden, 'verliezen' -> heeft verloren.",
    "explanationEn": "Perfectum (past): 'gebleven' (stayed), 'gebroken' (broken), 'gelopen' (walked), 'gevonden' (found), 'verloren' (lost).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_085",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch12",
      "separable_verbs",
      "reflexive_verbs",
      "routine",
      "matching"
    ],
    "questionNl": "Kies het juiste korte woordje (zich, op, aan, mee) of werkwoord:",
    "instructionTr": "Cümledeki boşluğa uyan kısa kelimeyi veya fiil parçasını (zich, op, aan, mee) eşleştirin.",
    "instructionEn": "Match the missing word or verb part (zich, op, aan, uitgenodigd, mee) in each sentence.",
    "items": [
      {
        "id": "m_ex_085_1",
        "sentenceNl": "Zij kleedt ___ altijd heel stijlvol aan voor haar werk.",
        "answer": "zich"
      },
      {
        "id": "m_ex_085_2",
        "sentenceNl": "Ik sta doordeweeks om zeven uur 's ochtends ___.",
        "answer": "op"
      },
      {
        "id": "m_ex_085_3",
        "sentenceNl": "We moeten ons haasten, anders komen we te laat ___.",
        "answer": "aan"
      },
      {
        "id": "m_ex_085_4",
        "sentenceNl": "Heb je je vrienden al voor het feestje ___?",
        "answer": "uitgenodigd"
      },
      {
        "id": "m_ex_085_5",
        "sentenceNl": "Neem je paraplu voor de zekerheid maar met je ___.",
        "answer": "mee"
      }
    ],
    "distractors": [
      "me",
      "uit"
    ],
    "explanationTr": "'zich aankleden' (giyinmek), 'opstaan' (kalkmak: sta op), 'aankomen' (varmak/ulaşmak: komen aan), 'uitnodigen' (davet etmek: uitgenodigd), 'meenemen' (yanına almak: met je mee).",
    "explanationEn": "'zich' (zich aankleden - dress oneself), 'op' (opstaan - get up), 'aan' (aankomen - arrive), 'uitgenodigd' (invited), 'mee' (meenemen - take along).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_086",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch14",
      "irregular_verbs",
      "past_tenses",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord in de verleden tijd (reed, schreef, sneed, keken, bleef):",
    "instructionTr": "Geçmiş zamanda ses değişimi (ij -> ee) gösteren fiilleri eşleştirin.",
    "instructionEn": "Match past-tense verbs showing the ij -> ee vowel change.",
    "items": [
      {
        "id": "m_ex_086_1",
        "sentenceNl": "Vroeger ___ mijn opa elke dag twintig kilometer op zijn racefiets.",
        "answer": "reed"
      },
      {
        "id": "m_ex_086_2",
        "sentenceNl": "Zij ___ gisteren een lange en emotionele brief aan haar familie.",
        "answer": "schreef"
      },
      {
        "id": "m_ex_086_3",
        "sentenceNl": "De chef-kok ___ het verse vlees in dunne, gelijkmatige plakjes.",
        "answer": "sneed"
      },
      {
        "id": "m_ex_086_4",
        "sentenceNl": "We ___ vol spanning naar het spannende slot van de film.",
        "answer": "keken"
      },
      {
        "id": "m_ex_086_5",
        "sentenceNl": "De zieke patiënt ___ drie volle dagen in bed om uit te rusten.",
        "answer": "bleef"
      }
    ],
    "distractors": [
      "reedt",
      "keek"
    ],
    "explanationTr": "Düzensiz fiillerin geçmiş zamanı (imperfectum): 'rijden' -> reed, 'schrijven' -> schreef, 'snijden' -> sneed, 'kijken' çoğul -> keken, 'blijven' -> bleef.",
    "explanationEn": "Irregular past tense (imperfectum): 'reed' (rode), 'schreef' (wrote), 'sneed' (sliced), 'keken' (plural watched), 'bleef' (stayed).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_087",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch16",
      "prepositions",
      "verbs",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord bij het werkwoord (op, van, aan, met, naar):",
    "instructionTr": "Hollandacada fiillerle birlikte kullanılan sabit kelimeleri (op, van, aan, met, naar) eşleştirin.",
    "instructionEn": "Match fixed words (op, van, aan, met, naar) that belong with specific Dutch verbs.",
    "items": [
      {
        "id": "m_ex_087_1",
        "sentenceNl": "Wij staan al twintig minuten te wachten ___ de stadsbus.",
        "answer": "op"
      },
      {
        "id": "m_ex_087_2",
        "sentenceNl": "Mijn zus houdt ontzettend veel ___ klassieke muziek en opera.",
        "answer": "van"
      },
      {
        "id": "m_ex_087_3",
        "sentenceNl": "Ik moet er steeds weer ___ denken wat hij gisteren zei.",
        "answer": "aan"
      },
      {
        "id": "m_ex_087_4",
        "sentenceNl": "Wanneer beginnen jullie eindelijk ___ de grote schoonmaak?",
        "answer": "met"
      },
      {
        "id": "m_ex_087_5",
        "sentenceNl": "Luister goed ___ het advies van je behandelend arts.",
        "answer": "naar"
      }
    ],
    "distractors": [
      "in",
      "over"
    ],
    "explanationTr": "'wachten op' (birini/bir şeyi beklemek), 'houden van' (sevmek), 'denken aan' (düşünmek), 'beginnen met' (başlamak), 'luisteren naar' (dinlemek).",
    "explanationEn": "'op' (wachten op - wait for), 'van' (houden van - love/like), 'aan' (denken aan - think about), 'met' (beginnen met - start with), 'naar' (luisteren naar - listen to).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_089",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch17",
      "continuous",
      "grammar",
      "verbs",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor wat iemand aan het doen is (staan/zitten/liggen/lopen + te):",
    "instructionTr": "'Staan/zitten/liggen/lopen + te' yapısıyla süren bir işi anlatan kelimeleri eşleştirin.",
    "instructionEn": "Match words expressing an ongoing action (staan/zitten/liggen/lopen + te + verb).",
    "items": [
      {
        "id": "m_ex_089_1",
        "sentenceNl": "Mijn opa zit de hele middag rustig de krant te ___ in zijn leunstoel.",
        "answer": "lezen"
      },
      {
        "id": "m_ex_089_2",
        "sentenceNl": "De mensen bij de bushalte hebben geen stoel; waarom ___ jullie daar zo lang in de kou te praten?",
        "answer": "staan"
      },
      {
        "id": "m_ex_089_3",
        "sentenceNl": "De kat ligt de hele dag tevreden op het warme tapijt te ___.",
        "answer": "slapen"
      },
      {
        "id": "m_ex_089_4",
        "sentenceNl": "Zij loopt al een kwartier naar haar verloren fietssleutel te ___.",
        "answer": "zoeken"
      },
      {
        "id": "m_ex_089_5",
        "sentenceNl": "Hij zat gisteravond op zijn toetsenbord een lang verslag te ___ voor zijn werk.",
        "answer": "typen"
      }
    ],
    "distractors": [
      "koken",
      "fietsen"
    ],
    "explanationTr": "Süreklilik yapıları: 'zit te lezen' (oturmuş okuyor), 'staan te praten' (ayakta konuşuyorlar), 'ligt te slapen' (uzanmış uyuyor), 'loopt te zoeken' (dolanıp arıyor), 'zat te typen' (yazıyordu).",
    "explanationEn": "'lezen' (sitting reading), 'staan' (standing talking), 'slapen' (lying sleeping), 'zoeken' (walking around looking for), 'typen' (sitting typing).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_090",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch18",
      "irregular_verbs",
      "past_tenses",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord bij 'zijn' in de verleden tijd (vertrokken, aangekomen, gevallen):",
    "instructionTr": "'Zijn' ile kullanılan geçmiş zaman kelimelerini doğru cümlelerle eşleştirin.",
    "instructionEn": "Match past-tense verb forms that are used with 'zijn'.",
    "items": [
      {
        "id": "m_ex_090_1",
        "sentenceNl": "De internationale trein naar Berlijn is om tien over acht stipt ___.",
        "answer": "vertrokken"
      },
      {
        "id": "m_ex_090_2",
        "sentenceNl": "Wij zijn na een lange reis veilig thuis ___.",
        "answer": "aangekomen"
      },
      {
        "id": "m_ex_090_3",
        "sentenceNl": "De kleine jongen is van zijn fietsje ___ en heeft pijn aan zijn knie.",
        "answer": "gevallen"
      },
      {
        "id": "m_ex_090_4",
        "sentenceNl": "De prijzen van huizen zijn in deze wijk dit jaar flink ___.",
        "answer": "gestegen"
      },
      {
        "id": "m_ex_090_5",
        "sentenceNl": "Mijn neef is vorige maand naar een andere stad ___.",
        "answer": "verhuisd"
      }
    ],
    "distractors": [
      "gemaakt",
      "geweest"
    ],
    "explanationTr": "'vertrekken' -> is vertrokken, 'aankomen' -> zijn aangekomen, 'vallen' -> is gevallen, 'stijgen' -> zijn gestegen, 'verhuizen' -> is verhuisd ('zijn' ile kullanılır).",
    "explanationEn": "'vertrokken' (departed), 'aangekomen' (arrived), 'gevallen' (fallen), 'gestegen' (risen), 'verhuisd' (moved house) all use 'zijn'.",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_091",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch4",
      "daily_routine",
      "afspraak",
      "canteen",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de eerste stappen van een nieuwkomer:",
    "instructionTr": "Hollanda'ya yerleşme ve belediye işlemleri ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match vocabulary regarding arriving in the Netherlands and city hall registrations.",
    "items": [
      {
        "id": "m_ex_091_1",
        "sentenceNl": "Voor je verblijf moet je je eerst inschrijven bij de plaatselijke ___.",
        "answer": "gemeente"
      },
      {
        "id": "m_ex_091_2",
        "sentenceNl": "Iedere inwoner van Nederland heeft een uniek burgerservice___ (BSN) nodig.",
        "answer": "nummer"
      },
      {
        "id": "m_ex_091_3",
        "sentenceNl": "Ik heb morgenochtend om tien uur een ___ met mijn contactpersoon.",
        "answer": "afspraak"
      },
      {
        "id": "m_ex_091_4",
        "sentenceNl": "Mijn vriendelijke buren kwamen langs om zich even voor te ___.",
        "answer": "stellen"
      },
      {
        "id": "m_ex_091_5",
        "sentenceNl": "We dronken samen een kopje koffie en aten een oer-Hollandse ___.",
        "answer": "stroopwafel"
      }
    ],
    "distractors": [
      "stad",
      "wonen"
    ],
    "explanationTr": "'gemeente' (belediye), 'burgerservicenummer' (BSN / vatandaşlık numarası), 'afspraak' (randevu), 'voorstellen' (kendini tanıtmak), 'stroopwafel' (karamelli Hollanda waffle'ı).",
    "explanationEn": "'gemeente' (municipality), 'nummer' (BSN number), 'afspraak' (appointment), 'stellen' (voorstellen - introduce), 'stroopwafel' (syrup waffle).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_092",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch6",
      "restaurant",
      "canteen",
      "bestellen",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor horecabezoek en bediening:",
    "instructionTr": "Kafe-restoran diyaloğu ve servis terimlerini eşleştirin.",
    "instructionEn": "Match terms for hospitality service and dining etiquette.",
    "items": [
      {
        "id": "m_ex_092_1",
        "sentenceNl": "Goedemiddag, heeft u voor vanavond nog een vrij tafeltje voor twee ___?",
        "answer": "personen"
      },
      {
        "id": "m_ex_092_2",
        "sentenceNl": "Wat kunnen jullie aanbevelen als de speciale ___ van vandaag?",
        "answer": "dagschotel"
      },
      {
        "id": "m_ex_092_3",
        "sentenceNl": "Mag ik bij de koffie een klein kannetje warme ___?",
        "answer": "melk"
      },
      {
        "id": "m_ex_092_4",
        "sentenceNl": "Alles heeft ons bijzonder goed gesmaakt, onze ___ aan de kok!",
        "answer": "complimenten"
      },
      {
        "id": "m_ex_092_5",
        "sentenceNl": "Maak er maar vijftig euro van, de rest is voor de ___ bediening.",
        "answer": "vriendelijke"
      }
    ],
    "distractors": [
      "tafel",
      "bier"
    ],
    "explanationTr": "'personen' (kişilik masa), 'dagschotel' (günün yemeği), 'melk' (süt), 'complimenten' (şefe övgüler), 'vriendelijke' (güler yüzlü servis).",
    "explanationEn": "'personen' (persons), 'dagschotel' (dish of the day), 'melk' (milk), 'complimenten' (compliments), 'vriendelijke' (friendly).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_093",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "summary_ch8",
      "housing",
      "colors",
      "shopping",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor woningdecoratie en meubels:",
    "instructionTr": "Ev dekorasyonu, mobilya ölçüleri ve renk uyumunu eşleştirin.",
    "instructionEn": "Match terms for interior home decoration and furnishing.",
    "items": [
      {
        "id": "m_ex_093_1",
        "sentenceNl": "Meet eerst de ___ van de woonkamer op voordat je een bank bestelt.",
        "answer": "afmetingen"
      },
      {
        "id": "m_ex_093_2",
        "sentenceNl": "Op het balkon planten we kleurrijke bloemen in rechthoekige ___.",
        "answer": "bloembakken"
      },
      {
        "id": "m_ex_093_3",
        "sentenceNl": "We kozen voor een eettafel van massief eiken___ met zes stoelen.",
        "answer": "hout"
      },
      {
        "id": "m_ex_093_4",
        "sentenceNl": "Een grote spiegel in de gang laat de ruimte veel ___ lijken.",
        "answer": "groter"
      },
      {
        "id": "m_ex_093_5",
        "sentenceNl": "We verfden de slaapkamermuur in een rustgevende pastel___ tint.",
        "answer": "groene"
      }
    ],
    "distractors": [
      "kleur",
      "kamer"
    ],
    "explanationTr": "'afmetingen' (ölçüler/ebatlar), 'bloembakken' (çiçek saksıları), 'hout' (ahşap/meşe odunu), 'groter' (daha büyük görünmek), 'groene' (yeşil ton).",
    "explanationEn": "'afmetingen' (dimensions), 'bloembakken' (flower boxes), 'hout' (wood), 'groter' (bigger), 'groene' (green).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_extra_094",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch10",
      "bike",
      "health",
      "weather",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor herfstdagen en de fiets:",
    "instructionTr": "Sonbahar hava koşulları, bisiklet bakımı ve bağışıklık terimlerini eşleştirin.",
    "instructionEn": "Match words on autumn weather, cycling upkeep, and immunity.",
    "items": [
      {
        "id": "m_ex_094_1",
        "sentenceNl": "In november regent het vaak en liggen de fietspaden vol natte ___.",
        "answer": "bladeren"
      },
      {
        "id": "m_ex_094_2",
        "sentenceNl": "Zorg dat je remmen goed werken om niet uit te ___ op gladde wegen.",
        "answer": "glijden"
      },
      {
        "id": "m_ex_094_3",
        "sentenceNl": "Mijn ketting piept van de nattigheid, ik moet hem even met olie ___.",
        "answer": "smeren"
      },
      {
        "id": "m_ex_094_4",
        "sentenceNl": "Om verkoudheid te voorkomen, neem ik extra vitamine C voor mijn ___.",
        "answer": "weerstand"
      },
      {
        "id": "m_ex_094_5",
        "sentenceNl": "Zet je fiets 's nachts binnen in de droge ___ van het gebouw.",
        "answer": "berging"
      }
    ],
    "distractors": [
      "wind",
      "tuin"
    ],
    "explanationTr": "'bladeren' (yapraklar), 'uitglijden' (kaymak/kayıp düşmek), 'smeren' (yağlamak: ketting smeren), 'weerstand' (bağışıklık/direnç), 'berging' (depo/bisikletlik).",
    "explanationEn": "'bladeren' (leaves), 'glijden' (uitglijden - slip), 'smeren' (to lubricate), 'weerstand' (immunity/resistance), 'berging' (storage shed).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_095",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "summary_ch13",
      "health",
      "visiting_friends",
      "advice",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor ziekenzorg en medicijngebruik:",
    "instructionTr": "Hastalık bakımı, ilaç talimatları ve destek ifadelerini eşleştirin.",
    "instructionEn": "Match vocabulary for patient care, medication instructions, and sympathy.",
    "items": [
      {
        "id": "m_ex_095_1",
        "sentenceNl": "Lees voor inname altijd grondig de bijsluiter van het ___.",
        "answer": "medicijn"
      },
      {
        "id": "m_ex_095_2",
        "sentenceNl": "Neem deze pijnstiller in met een vol glas lauw ___.",
        "answer": "water"
      },
      {
        "id": "m_ex_095_3",
        "sentenceNl": "Mijn vriendin kwam even langs om een bloemetje te ___.",
        "answer": "brengen"
      },
      {
        "id": "m_ex_095_4",
        "sentenceNl": "Veel rust en voldoende slaap zijn het allerbeste ___ tegen griep.",
        "answer": "middel"
      },
      {
        "id": "m_ex_095_5",
        "sentenceNl": "We hopen dat je heel snel weer helemaal op de been ___!",
        "answer": "bent"
      }
    ],
    "distractors": [
      "eten",
      "beter"
    ],
    "explanationTr": "'medicijn' (ilaç), 'water' (su), 'brengen' (getirmek), 'middel' (çare/ilaç: geneesmiddel), 'weer op de been bent' (tekrar ayağa kalkmak/iyileşmek).",
    "explanationEn": "'medicijn' (medicine), 'water' (water), 'brengen' (to bring), 'middel' (remedy), 'bent' (weer op de been zijn - be back on one's feet).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_096",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch14",
      "sports",
      "bike",
      "future_zullen",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor sportieve buitenactiviteiten:",
    "instructionTr": "Açık hava sporları, koşu ve bisiklet rotası kelimelerini eşleştirin.",
    "instructionEn": "Match terms for outdoor sports, jogging, and cycle tracks.",
    "items": [
      {
        "id": "m_ex_096_1",
        "sentenceNl": "Op zondagochtend trek ik mijn sport___ aan voor een ronde door het park.",
        "answer": "schoenen"
      },
      {
        "id": "m_ex_096_2",
        "sentenceNl": "We fietsen een mooie route langs het brede ___.",
        "answer": "strand"
      },
      {
        "id": "m_ex_096_3",
        "sentenceNl": "Neem altijd een fles water mee om onderweg genoeg te ___.",
        "answer": "drinken"
      },
      {
        "id": "m_ex_096_4",
        "sentenceNl": "Sporten geeft je meer energie en is goed voor je ___.",
        "answer": "gezondheid"
      },
      {
        "id": "m_ex_096_5",
        "sentenceNl": "Volgende maand ___ we meedoen aan een lange fietstocht.",
        "answer": "gaan"
      }
    ],
    "distractors": [
      "fiets",
      "gaat"
    ],
    "explanationTr": "'schoenen' (sportschoenen - spor ayakkabıları), 'strand' (plaj), 'drinken' (içmek), 'gezondheid' (sağlık), 'gaan meedoen' (katılacağız).",
    "explanationEn": "'schoenen' (sports shoes), 'strand' (beach), 'drinken' (to drink), 'gezondheid' (health), 'gaan' (are going to).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_097",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch15",
      "birthdays",
      "train",
      "travel",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een treinreis naar een feest:",
    "instructionTr": "Aile kutlamasına trenle gitme ve seyahat terimlerini eşleştirin.",
    "instructionEn": "Match words for train journeys to family celebrations.",
    "items": [
      {
        "id": "m_ex_097_1",
        "sentenceNl": "We reizen met de intercity rechtstreeks naar het centraal ___ van Maastricht.",
        "answer": "station"
      },
      {
        "id": "m_ex_097_2",
        "sentenceNl": "Voor de zeventigste verjaardag van oom Jan kochten we een prachtig ___.",
        "answer": "geschenk"
      },
      {
        "id": "m_ex_097_3",
        "sentenceNl": "De conducteur controleerde onze e-tickets en wenste ons een prettige ___.",
        "answer": "reis"
      },
      {
        "id": "m_ex_097_4",
        "sentenceNl": "In de stiltecoupé mag je niet bellen en moet je zachtjes ___.",
        "answer": "fluisteren"
      },
      {
        "id": "m_ex_097_5",
        "sentenceNl": "Op het familiefeest ontmoetten we neven en nichten die we lang niet hadden ___.",
        "answer": "gezien"
      }
    ],
    "distractors": [
      "perron",
      "gekocht"
    ],
    "explanationTr": "'station' (istasyon), 'geschenk' (hediye), 'reis' (yolculuk), 'fluisteren' (fısıldamak), 'gezien' (görmüştük).",
    "explanationEn": "'station' (station), 'geschenk' (gift), 'reis' (journey), 'fluisteren' (to whisper), 'gezien' (seen).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_extra_098",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch17",
      "cinema",
      "culture",
      "living",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor weekendactiviteiten en gezelligheid:",
    "instructionTr": "Hafta sonu etkinlikleri, sanat ve samimi sohbet kelimelerini eşleştirin.",
    "instructionEn": "Match vocabulary for leisure activities, arts, and socializing.",
    "items": [
      {
        "id": "m_ex_098_1",
        "sentenceNl": "Op zaterdagmiddag bezoeken we een mooie tentoonstelling in het ___.",
        "answer": "museum"
      },
      {
        "id": "m_ex_098_2",
        "sentenceNl": "Na afloop drinken we een cappuccino in een gezellig koffie___ op de hoek.",
        "answer": "tentje"
      },
      {
        "id": "m_ex_098_3",
        "sentenceNl": "Zaterdagavond nodigen Tina en Sam vrienden uit voor een leuk bord___.",
        "answer": "spel"
      },
      {
        "id": "m_ex_098_4",
        "sentenceNl": "De nieuwe buurman is altijd aardig en heeft een vriendelijk ___.",
        "answer": "karakter"
      },
      {
        "id": "m_ex_098_5",
        "sentenceNl": "We hebben de hele avond zitten kletsen en hard zitten ___.",
        "answer": "lachen"
      }
    ],
    "distractors": [
      "theater",
      "fietsen"
    ],
    "explanationTr": "'museum' (müze), 'koffietentje' (küçük şirin kafe), 'bordspel' (kutu oyunu), 'karakter' (karakter/huy), 'lachen' (gülmek).",
    "explanationEn": "'museum' (museum), 'tentje' (koffietentje - coffee shop), 'spel' (bordspel - board game), 'karakter' (character), 'lachen' (laughing).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_extra_099",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch18",
      "police",
      "emergency",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor noodsituaties en hulpverlening:",
    "instructionTr": "Acil durumlar, itfaiye/polis ve ilk yardım kelimelerini eşleştirin.",
    "instructionEn": "Match vocabulary on emergencies, dispatch services, and first response.",
    "items": [
      {
        "id": "m_ex_099_1",
        "sentenceNl": "Bij levensbedreigende situaties belt u altijd onmiddellijk het alarmnummer ___.",
        "answer": "112"
      },
      {
        "id": "m_ex_099_2",
        "sentenceNl": "De meldkamer vraagt kalm: 'Wilt u politie, brandweer of ___ spreken?'",
        "answer": "ambulance"
      },
      {
        "id": "m_ex_099_3",
        "sentenceNl": "Blijf rustig en geef uw exacte locatie en huisnummer zo duidelijk mogelijk ___.",
        "answer": "door"
      },
      {
        "id": "m_ex_099_4",
        "sentenceNl": "Hulpverleners arriveerden binnen enkele minuten met loeiende ___.",
        "answer": "sirenes"
      },
      {
        "id": "m_ex_099_5",
        "sentenceNl": "Omstanders boden eerste hulp totdat de arts ter plekke ___.",
        "answer": "was"
      }
    ],
    "distractors": [
      "politie",
      "ging"
    ],
    "explanationTr": "'112' (acil numara), 'ambulance' (ambulans), 'doorgeven' (bildirmek: geef door), 'sirenes' (sirenler), 'was' (ter plekke was - olay yerindeydi).",
    "explanationEn": "'112' (emergency dispatch), 'ambulance' (ambulance), 'door' (doorgeven - pass on/report), 'sirenes' (sirens), 'was' (was on the scene).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_matching_ch1_1",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "kennismaking",
      "begroeting",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor elke zin:",
    "instructionTr": "Aşağıdaki cümlelerdeki boşlukları kelime havuzundaki doğru kelimelerle eşleştirin.",
    "instructionEn": "Match the blanks in each sentence with the correct word from the pool.",
    "items": [
      {
        "id": "m_ch1_1",
        "sentenceNl": "Hallo, hoe ___ het met jou?",
        "answer": "gaat"
      },
      {
        "id": "m_ch1_2",
        "sentenceNl": "Ik ___ Mehmet en ik woon in Utrecht.",
        "answer": "heet"
      },
      {
        "id": "m_ch1_3",
        "sentenceNl": "Fijne avond en tot ___!",
        "answer": "morgen"
      },
      {
        "id": "m_ch1_4",
        "sentenceNl": "Wat is jouw ___?",
        "answer": "telefoonnummer"
      },
      {
        "id": "m_ch1_5",
        "sentenceNl": "Prettig om kennis te ___.",
        "answer": "maken"
      }
    ],
    "distractors": [
      "jaar",
      "wonen"
    ],
    "explanationTr": "Selamlaşma ve tanışma kalıpları: 'hoe gaat het', 'ik heet...', 'tot morgen', 'wat is jouw telefoonnummer', 'kennis te maken'.",
    "explanationEn": "Standard greetings and introductions phrases: 'hoe gaat het', 'ik heet...', 'tot morgen', 'wat is jouw telefoonnummer', 'kennis te maken'.",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_matching_ch2_verbs",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "verbs_present",
      "canteen",
      "matching"
    ],
    "questionNl": "Vul het juiste werkwoord in:",
    "instructionTr": "Her cümle için uygun şimdiki zaman fiilini havuzdan seçin.",
    "instructionEn": "Select the correct present tense verb for each sentence from the pool.",
    "items": [
      {
        "id": "m_ch2_1",
        "sentenceNl": "Ik ___ graag een kopje thee met suiker.",
        "answer": "drink"
      },
      {
        "id": "m_ch2_2",
        "sentenceNl": "Jij ___ elke ochtend vroeg op.",
        "answer": "staat"
      },
      {
        "id": "m_ch2_3",
        "sentenceNl": "De docent ___ een moeilijke vraag.",
        "answer": "stelt"
      },
      {
        "id": "m_ch2_4",
        "sentenceNl": "Wij ___ vanavond samen in een restaurant.",
        "answer": "eten"
      },
      {
        "id": "m_ch2_5",
        "sentenceNl": "De studenten ___ elke dag nieuwe woorden.",
        "answer": "leren"
      }
    ],
    "distractors": [
      "slaapt",
      "wonen"
    ],
    "explanationTr": "Özne-fiil uyumu: 'ik drink' (kök), 'jij staat' (kök+t), 'de docent stelt' (hij -> kök+t), 'wij eten' (çoğul), 'de studenten leren' (çoğul).",
    "explanationEn": "Subject-verb agreement: 'ik drink' (stem), 'jij staat' (stem+t), 'de docent stelt' (stem+t), 'wij eten' (plural), 'de studenten leren' (plural).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_matching_ch4_directions",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "directions",
      "traffic",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de routebeschrijving:",
    "instructionTr": "Yol tarifi cümlelerindeki boşlukları uygun kelimelerle doldurun.",
    "instructionEn": "Fill in the blanks in the directions sentences with the correct words.",
    "items": [
      {
        "id": "m_ch4_1",
        "sentenceNl": "Ga bij het verkeerslicht naar ___.",
        "answer": "links"
      },
      {
        "id": "m_ch4_2",
        "sentenceNl": "Loop rechtdoor tot aan de ___.",
        "answer": "kruising"
      },
      {
        "id": "m_ch4_3",
        "sentenceNl": "De supermarkt is aan de over___ van de straat.",
        "answer": "kant"
      },
      {
        "id": "m_ch4_4",
        "sentenceNl": "U moet hier bij het zebrapad ___.",
        "answer": "oversteken"
      },
      {
        "id": "m_ch4_5",
        "sentenceNl": "Pardon, weet u de ___ naar het station?",
        "answer": "weg"
      }
    ],
    "distractors": [
      "trein",
      "rijden"
    ],
    "explanationTr": "Yol tarifi kalıpları: 'naar links' (sola), 'tot aan de kruising' (kavşağa kadar), 'overkant' (karşı taraf), 'oversteken' (karşıya geçmek), 'de weg naar...' (yol).",
    "explanationEn": "Direction phrases: 'naar links' (to the left), 'kruising' (intersection), 'overkant' (opposite side), 'oversteken' (cross), 'de weg' (the way).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_matching_ch8_housing",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "housing",
      "makelaar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord over de woning:",
    "instructionTr": "Ev kiralama ve konut ile ilgili cümleleri doğru kelimelerle tamamlayın.",
    "instructionEn": "Complete the housing and apartment sentences with the correct words.",
    "items": [
      {
        "id": "m_ch8_1",
        "sentenceNl": "De huur bedraagt 950 euro per ___.",
        "answer": "maand"
      },
      {
        "id": "m_ch8_2",
        "sentenceNl": "In de ruime ___ staat een grote bank en een televisie.",
        "answer": "woonkamer"
      },
      {
        "id": "m_ch8_3",
        "sentenceNl": "De woning is per direct ___ voor een jaar.",
        "answer": "beschikbaar"
      },
      {
        "id": "m_ch8_4",
        "sentenceNl": "Achter het huis ligt een zonnige ___.",
        "answer": "tuin"
      },
      {
        "id": "m_ch8_5",
        "sentenceNl": "De keuken is voorzien van een ingebouwde ___.",
        "answer": "koelkast"
      }
    ],
    "distractors": [
      "slaapkamer",
      "duur"
    ],
    "explanationTr": "Konut terminolojisi: 'per maand' (aylık), 'ruime woonkamer' (geniş oturma odası), 'beschikbaar' (müsait/uygun), 'zonnige tuin' (güneşli bahçe), 'ingebouwde koelkast' (ankastre buzdolabı).",
    "explanationEn": "Housing terminology: 'per maand' (per month), 'woonkamer' (living room), 'beschikbaar' (available), 'tuin' (garden), 'koelkast' (refrigerator).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_matching_prepositions",
    "type": "matching",
    "tags": [
      "prepositions",
      "word_order",
      "matching"
    ],
    "questionNl": "Kies het juiste korte verbindingswoord (met, naar, op, in, voor):",
    "instructionTr": "Cümlelerdeki boşlukları doğru yer ve yön kelimeleri (met, naar, op, in, voor) ile eşleştirin.",
    "instructionEn": "Match the blanks in the sentences with the correct small words (met, naar, op, in, voor).",
    "items": [
      {
        "id": "m_prep_1",
        "sentenceNl": "Zij reist elke dag ___ de trein naar haar werk.",
        "answer": "met"
      },
      {
        "id": "m_prep_2",
        "sentenceNl": "Wij gaan vanavond ___ een gezellig restaurant.",
        "answer": "naar"
      },
      {
        "id": "m_prep_3",
        "sentenceNl": "Het boek ligt ___ de houten tafel.",
        "answer": "op"
      },
      {
        "id": "m_prep_4",
        "sentenceNl": "Ik woon al drie jaar ___ Amsterdam.",
        "answer": "in"
      },
      {
        "id": "m_prep_5",
        "sentenceNl": "Mijn broer is heel bang ___ honden.",
        "answer": "voor"
      }
    ],
    "distractors": [
      "bij",
      "zonder"
    ],
    "explanationTr": "Edat kullanımları: araçla gitmek ('met de trein'), bir yere gitmek ('naar het restaurant'), üzerinde olmak ('op de tafel'), şehirde ikamet ('in Amsterdam'), bir şeyden korkmak ('bang voor').",
    "explanationEn": "Preposition usages: travel by ('met de trein'), direction to ('naar het restaurant'), surface ('op de tafel'), in a city ('in Amsterdam'), afraid of ('bang voor').",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_ch1_3_basics",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch2",
      "summary_ch3",
      "verbs_present",
      "kennismaking",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor elke zin (Hoofdstuk 1-3):",
    "instructionTr": "Cümlelerdeki boşlukları tanışma, kafe ve zaman kalıplarına göre doğru kelimelerle doldurun.",
    "instructionEn": "Fill in the blanks with the correct words based on introductions, cafe, and time expressions.",
    "items": [
      {
        "id": "m_1_3_1",
        "sentenceNl": "Mag ik twee koppen koffie van u ___?",
        "answer": "hebben"
      },
      {
        "id": "m_1_3_2",
        "sentenceNl": "De ochtendles begint om kwart over ___ (09:15).",
        "answer": "negen"
      },
      {
        "id": "m_1_3_3",
        "sentenceNl": "Hoe ___ je jouw moeilijke achternaam?",
        "answer": "spelt"
      },
      {
        "id": "m_1_3_4",
        "sentenceNl": "Ik drink mijn thee het liefst zonder ___.",
        "answer": "suiker"
      },
      {
        "id": "m_1_3_5",
        "sentenceNl": "Hoe laat ___ we vanavond in het café af?",
        "answer": "spreken"
      }
    ],
    "distractors": [
      "weten",
      "twaalf"
    ],
    "explanationTr": "Kalıplar: 'mag ik hebben' (alabilir miyim), 'kwart over negen' (dokuzu çeyrek geçe), 'spelt' (hecelemek), 'zonder suiker' (şekersiz), 'afspreken' (buluşmak/sözleşmek).",
    "explanationEn": "Phrases: 'mag ik hebben' (may I have), 'kwart over negen' (quarter past nine), 'spelt' (spell), 'zonder suiker' (without sugar), 'afspreken' (meet up).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_ch1_3_grammar",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "summary_ch2",
      "summary_ch3",
      "word_order",
      "inversion",
      "negation",
      "verbs_present",
      "matching"
    ],
    "questionNl": "Vul het juiste woord in voor woordvolgorde, vragen en niet/geen:",
    "instructionTr": "Cümle dizilimi, soru ve olumsuzluk (niet/geen) kurallarına göre doğru kelimeleri eşleştirin.",
    "instructionEn": "Match the correct words according to sentence word order, questions, and 'niet'/'geen'.",
    "items": [
      {
        "id": "m_1_3_g1",
        "sentenceNl": "Morgen ___ wij met z'n allen naar Amsterdam.",
        "answer": "gaan"
      },
      {
        "id": "m_1_3_g2",
        "sentenceNl": "Ik heb vandaag helaas ___ tijd voor een pauze.",
        "answer": "geen"
      },
      {
        "id": "m_1_3_g3",
        "sentenceNl": "___ woon jij momenteel in Nederland?",
        "answer": "Waar"
      },
      {
        "id": "m_1_3_g4",
        "sentenceNl": "Kom ___ morgenavond ook naar het feestje?",
        "answer": "jij"
      },
      {
        "id": "m_1_3_g5",
        "sentenceNl": "Het restaurant is vandaag helaas ___ geopend.",
        "answer": "niet"
      }
    ],
    "distractors": [
      "Wat",
      "nooit"
    ],
    "explanationTr": "Gramer kuralları: Devrik cümlede zaman başa gelince fiil 2. sıraya geçer ('Morgen gaan wij'). Sayılamayan/belirsiz isimde 'geen tijd'. Soru kelimesi 'Waar'. Soru cümlesinde 'jij' fiilden sonra gelince fiildeki -t düşer ('Kom jij'). Sıfat veya zarf olumsuzluğunda 'niet'.",
    "explanationEn": "Grammar rules: Inversion moves verb to 2nd position ('Morgen gaan wij'). 'geen' before indefinite nouns ('geen tijd'). Question word 'Waar'. 'jij' after verb drops -t ('Kom jij'). 'niet' negates adjectives/verbs.",
    "difficulty": 2,
    "quality": 3
  },
  {
    "id": "q_match_ch3_5_street_market",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "summary_ch4",
      "summary_ch5",
      "directions",
      "adjectives",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor de stad en de markt (Hoofdstuk 3-5):",
    "instructionTr": "Şehirde yön tarifi ve pazar alışverişiyle ilgili cümleleri doğru kelimelerle tamamlayın.",
    "instructionEn": "Complete the sentences about city directions and market shopping with the correct words.",
    "items": [
      {
        "id": "m_3_5_1",
        "sentenceNl": "Bij de rotonde moet u de tweede afslag ___.",
        "answer": "nemen"
      },
      {
        "id": "m_3_5_2",
        "sentenceNl": "Mag ik een kilo van die ___ mandarijnen?",
        "answer": "zoete"
      },
      {
        "id": "m_3_5_3",
        "sentenceNl": "Het postkantoor ligt direct naast het ___.",
        "answer": "station"
      },
      {
        "id": "m_3_5_4",
        "sentenceNl": "Dit is een bijzonder ___ museum in het centrum.",
        "answer": "mooi"
      },
      {
        "id": "m_3_5_5",
        "sentenceNl": "Hoeveel ___ twee bloemkolen vandaag?",
        "answer": "kosten"
      }
    ],
    "distractors": [
      "rijden",
      "zoet"
    ],
    "explanationTr": "Yön ve pazar terminolojisi: 'de afslag nemen' (çıkışa girmek), 'zoete mandarijnen' (çoğul isim önünde sıfat -e alır), 'het station' (istasyon), 'een mooi museum' (het-woord ve een olunca sıfat -e almaz), 'kosten' (fiyat sorma).",
    "explanationEn": "Directions & market terms: 'afslag nemen' (take exit), 'zoete mandarijnen' (plural takes -e), 'het station', 'een mooi museum' (het-word with een gets no -e), 'kosten' (cost).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_ch4_6_city_food",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "summary_ch5",
      "summary_ch6",
      "modal_verbs",
      "restaurant",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor vervoer en restaurant (Hoofdstuk 4-6):",
    "instructionTr": "Ulaşım, yol ve restoran siparişiyle ilgili cümleleri uygun kelimelerle eşleştirin.",
    "instructionEn": "Match the sentences about transportation, traffic, and dining with the correct words.",
    "items": [
      {
        "id": "m_4_6_1",
        "sentenceNl": "U kunt lijn 12 nemen vanaf de ___.",
        "answer": "bushalte"
      },
      {
        "id": "m_4_6_2",
        "sentenceNl": "Wij willen graag voor zes personen ___.",
        "answer": "reserveren"
      },
      {
        "id": "m_4_6_3",
        "sentenceNl": "Als hoofdgerecht neem ik de gebakken ___.",
        "answer": "vis"
      },
      {
        "id": "m_4_6_4",
        "sentenceNl": "Voetgangers moeten op het trottoir ___.",
        "answer": "lopen"
      },
      {
        "id": "m_4_6_5",
        "sentenceNl": "Kunnen wij alstublieft apart ___?",
        "answer": "afrekenen"
      }
    ],
    "distractors": [
      "koken",
      "wachten"
    ],
    "explanationTr": "Ulaşım ve restoran kalıpları: 'de bushalte' (otobüs durağı), 'reserveren' (rezervasyon yapmak), 'vis' (balık menüsü), 'lopen' (yürümek), 'apart afrekenen' (hesabı ayrı ayrı ödemek).",
    "explanationEn": "Transport & restaurant phrases: 'bushalte' (bus stop), 'reserveren' (to reserve), 'vis' (fish main dish), 'lopen' (walk), 'apart afrekenen' (split the bill).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_ch6_8_clothing_housing",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "summary_ch7",
      "summary_ch8",
      "clothing",
      "housing",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor kleding en wonen (Hoofdstuk 6-8):",
    "instructionTr": "Kıyafet alışverişi, karşılaştırmalar ve ev kiralama cümlelerini uygun kelimelerle tamamlayın.",
    "instructionEn": "Complete the sentences about clothing, comparisons, and housing with the appropriate words.",
    "items": [
      {
        "id": "m_6_8_1",
        "sentenceNl": "Deze wollen trui is veel te groot, ik zoek een ___ maat.",
        "answer": "kleinere"
      },
      {
        "id": "m_6_8_2",
        "sentenceNl": "Bij het tekenen van het contract betaalt de nieuwe huurder één keer een ___ van 1000 euro.",
        "answer": "borg"
      },
      {
        "id": "m_6_8_3",
        "sentenceNl": "Ik wil deze zwarte jas graag even ___ in de paskamer.",
        "answer": "passen"
      },
      {
        "id": "m_6_8_4",
        "sentenceNl": "De flat bevindt zich op de derde ___ van het gebouw.",
        "answer": "verdieping"
      },
      {
        "id": "m_6_8_5",
        "sentenceNl": "Het eten in dit restaurant smaakt buitengewoon ___.",
        "answer": "heerlijk"
      }
    ],
    "distractors": [
      "duur",
      "kopen"
    ],
    "explanationTr": "Kıyafet ve konut terimleri: 'kleinere maat' (daha küçük beden - comparatief), 'borg' (depozito), 'passen' (denemek/üstüne uymak), 'verdieping' (kat), 'heerlijk' (nefis/lezzetli).",
    "explanationEn": "Clothing & housing terms: 'kleinere maat' (smaller size), 'borg' (deposit), 'passen' (try on), 'verdieping' (floor/story), 'heerlijk' (delicious).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_ch6_8_modals_grammar",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "summary_ch7",
      "summary_ch8",
      "modal_verbs",
      "prepositions",
      "matching"
    ],
    "questionNl": "Vul het juiste woord in (mogen, moeten, kunnen of op, aan, onder):",
    "instructionTr": "İzin/zorunluluk kelimeleri (mogen, moeten, kunnen) ve yer kelimeleri (onder, aan) ile cümleleri eşleştirin.",
    "instructionEn": "Match the sentences with the correct words (mogen, moeten, kunnen) and place words (onder, aan).",
    "items": [
      {
        "id": "m_6_8_g1",
        "sentenceNl": "Men ___ niet parkeren voor de uitrit.",
        "answer": "mag"
      },
      {
        "id": "m_6_8_g2",
        "sentenceNl": "De sloffen staan netjes ___ het bed.",
        "answer": "onder"
      },
      {
        "id": "m_6_8_g3",
        "sentenceNl": "Wij ___ vanavond de verhuisdozen inpakken.",
        "answer": "moeten"
      },
      {
        "id": "m_6_8_g4",
        "sentenceNl": "De grote spiegel hangt ___ de muur in de gang.",
        "answer": "aan"
      },
      {
        "id": "m_6_8_g5",
        "sentenceNl": "___ jij morgen die documenten voor me ondertekenen?",
        "answer": "Kun"
      }
    ],
    "distractors": [
      "zal",
      "tussen"
    ],
    "explanationTr": "Kural: 'mogen' izin/yasak ('niet mag' yasaktır), 'onder het bed' (yatağın altında), 'moeten' zorunluluk ('wij moeten inpakken'), 'aan de muur' (duvarda asılı), 'kun jij' (yapabilir misin - inversie).",
    "explanationEn": "Rules: 'mogen' permission/prohibition ('niet mag'), 'onder het bed' (under the bed), 'moeten' necessity ('wij moeten'), 'aan de muur' (on the wall), 'kun jij' (can you).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_ch8_10_health_bike",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch9",
      "summary_ch10",
      "health",
      "bike_repair",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor gezondheid en fietsreparatie (Hoofdstuk 8-10):",
    "instructionTr": "Doktor randevusu, sağlık şikayetleri ve bisiklet tamiriyle ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match the words related to doctor visits, symptoms, and bicycle repair.",
    "items": [
      {
        "id": "m_8_10_1",
        "sentenceNl": "Ik heb last van hoge koorts en hevige ___.",
        "answer": "hoofdpijn"
      },
      {
        "id": "m_8_10_2",
        "sentenceNl": "De voorrem piept en de ketting is ___.",
        "answer": "los"
      },
      {
        "id": "m_8_10_3",
        "sentenceNl": "U moet dit medicijn driemaal daags ___.",
        "answer": "innemen"
      },
      {
        "id": "m_8_10_4",
        "sentenceNl": "De fietsenmaker kan het achterlicht direct ___.",
        "answer": "vervangen"
      },
      {
        "id": "m_8_10_5",
        "sentenceNl": "De huurwoning heeft centrale ___ in alle kamers.",
        "answer": "verwarming"
      }
    ],
    "distractors": [
      "ziek",
      "rijden"
    ],
    "explanationTr": "Sağlık ve bisiklet terimleri: 'hoofdpijn' (baş ağrısı), 'los' (gevşek/bol), 'innemen' (ilaç almak/yutmak), 'vervangen' (yenisiyle değiştirmek), 'centrale verwarming' (merkezi ısıtma/kalorifer).",
    "explanationEn": "Health & bike repair terms: 'hoofdpijn' (headache), 'los' (loose), 'innemen' (take medicine), 'vervangen' (replace), 'centrale verwarming' (central heating).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_ch8_10_reflexive_er",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "summary_ch9",
      "summary_ch10",
      "reflexive_verbs",
      "er_structures",
      "matching"
    ],
    "questionNl": "Vul het juiste woord in (me, je, zich, ons of 'er'):",
    "instructionTr": "Kişiye göre uygun kelimeyi (zich, me, je, ons) ve 'er' kelimesini seçin.",
    "instructionEn": "Select the correct word for the person (me, je, zich, ons) or 'er' for each sentence.",
    "items": [
      {
        "id": "m_8_10_g1",
        "sentenceNl": "Zij voelt ___ de laatste tijd erg moe.",
        "answer": "zich"
      },
      {
        "id": "m_8_10_g2",
        "sentenceNl": "In de wachtkamer zitten ___ al vijf patiënten.",
        "answer": "er"
      },
      {
        "id": "m_8_10_g3",
        "sentenceNl": "Ik verheug ___ heel erg op onze reis.",
        "answer": "me"
      },
      {
        "id": "m_8_10_g4",
        "sentenceNl": "Schrijf ___ op tijd in voor de fietsles!",
        "answer": "je"
      },
      {
        "id": "m_8_10_g5",
        "sentenceNl": "Wij ontspannen ___ in het weekend graag in de tuin.",
        "answer": "ons"
      }
    ],
    "distractors": [
      "hem",
      "daar"
    ],
    "explanationTr": "Dönüşlü fiillerde özneye göre zamir seçilir: zij -> zich, ik -> me, jij -> je, wij -> ons. Belirsiz özneli cümlelerde 'er' kullanılır ('zitten er vijf patiënten').",
    "explanationEn": "Match the pronoun to the subject: zij -> zich, ik -> me, jij -> je, wij -> ons. Use 'er' with indefinite subjects ('zitten er vijf patiënten').",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_ch10_12_birthday_events",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "summary_ch11",
      "summary_ch12",
      "perfectum",
      "events",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor feesten en vrije tijd (Hoofdstuk 10-12):",
    "instructionTr": "Doğum günü kutlaması, etkinlikler ve geçmiş zaman cümlelerini doğru kelimelerle tamamlayın.",
    "instructionEn": "Complete the sentences about birthday parties, events, and past tense with the correct words.",
    "items": [
      {
        "id": "m_10_12_1",
        "sentenceNl": "Bedankt voor de uitnodiging en het mooie ___!",
        "answer": "cadeau"
      },
      {
        "id": "m_10_12_2",
        "sentenceNl": "Gisteren hebben we urenlang gezellig ___.",
        "answer": "gepraat"
      },
      {
        "id": "m_10_12_3",
        "sentenceNl": "In het weekend bezoeken we een interessante ___.",
        "answer": "tentoonstelling"
      },
      {
        "id": "m_10_12_4",
        "sentenceNl": "Mijn zus heeft de hele avond vrolijk ___.",
        "answer": "gedanst"
      },
      {
        "id": "m_10_12_5",
        "sentenceNl": "De fietsenmaker heeft mijn band snel ___.",
        "answer": "geplakt"
      }
    ],
    "distractors": [
      "feest",
      "gewerkt"
    ],
    "explanationTr": "Etkinlik ve geçmiş zaman: 'cadeau' (hediye), 'gepraat' (praten -> gepraat, 't kofschip), 'tentoonstelling' (sergi), 'gedanst' (dansen -> gedanst), 'geplakt' (plakken -> geplakt).",
    "explanationEn": "Event & past tense: 'cadeau' (gift), 'gepraat' (talked, perfectum), 'tentoonstelling' (exhibition), 'gedanst' (danced), 'geplakt' (patched the tire).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_ch11_13_perfectum_irreg",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "summary_ch12",
      "summary_ch13",
      "irregular_verbs",
      "perfectum",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in de verleden tijd (gevlogen, gelezen, gegeten, gevallen, gevonden):",
    "instructionTr": "'Hebben' veya 'zijn' ile kullanılan geçmiş zaman kelimelerini uygun cümlelerle eşleştirin.",
    "instructionEn": "Match the past-tense verb forms (used with hebben or zijn) with the appropriate sentences.",
    "items": [
      {
        "id": "m_11_13_1",
        "sentenceNl": "Zij zijn vanmorgen vroeg naar Spanje ___.",
        "answer": "gevlogen"
      },
      {
        "id": "m_11_13_2",
        "sentenceNl": "Ik heb gisteravond het hele artikel aandachtig ___.",
        "answer": "gelezen"
      },
      {
        "id": "m_11_13_3",
        "sentenceNl": "Wij hebben heerlijke lasagne in het restaurant ___.",
        "answer": "gegeten"
      },
      {
        "id": "m_11_13_4",
        "sentenceNl": "Hij is per ongeluk van zijn fiets ___.",
        "answer": "gevallen"
      },
      {
        "id": "m_11_13_5",
        "sentenceNl": "Heb jij je verloren fietssleutel weer ___?",
        "answer": "gevonden"
      }
    ],
    "distractors": [
      "gelopen",
      "gekocht"
    ],
    "explanationTr": "Düzensiz fiillerin perfectum halleri: 'vliegen' -> 'gevlogen' (zijn ile), 'lezen' -> 'gelezen', 'eten' -> 'gegeten', 'vallen' -> 'gevallen' (zijn ile), 'vinden' -> 'gevonden'.",
    "explanationEn": "Irregular perfectum forms: 'vliegen' -> 'gevlogen' (with zijn), 'lezen' -> 'gelezen', 'eten' -> 'gegeten', 'vallen' -> 'gevallen' (with zijn), 'vinden' -> 'gevonden'.",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_ch12_14_friends_sports",
    "type": "matching",
    "tags": [
      "summary_ch12",
      "summary_ch13",
      "summary_ch14",
      "separable_verbs",
      "conjunctions",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord of sportwoord (Hoofdstuk 12-14):",
    "instructionTr": "Bağlantı kelimeleri (want, omdat) ve spor/arkadaşlık kelimelerini doğru cümlelerle eşleştirin.",
    "instructionEn": "Match the connecting words (want, omdat) and sports/friendship vocabulary with the sentences.",
    "items": [
      {
        "id": "m_12_14_1",
        "sentenceNl": "Ik ga vanavond niet mee, ___ ik moet studeren.",
        "answer": "want"
      },
      {
        "id": "m_12_14_2",
        "sentenceNl": "Vóór de zware training moet je goed ___.",
        "answer": "opwarmen"
      },
      {
        "id": "m_12_14_3",
        "sentenceNl": "Zij blijft thuis ___ ze grieperig is.",
        "answer": "omdat"
      },
      {
        "id": "m_12_14_4",
        "sentenceNl": "De instructeur geeft duidelijke instructies in de ___.",
        "answer": "sportschool"
      },
      {
        "id": "m_12_14_5",
        "sentenceNl": "We hebben onze buren voor de borrel ___.",
        "answer": "uitgenodigd"
      }
    ],
    "distractors": [
      "maar",
      "afvallen"
    ],
    "explanationTr": "Bağlaç ve spor kuralları: 'want' düz cümle yapar ('want ik moet studeren'), 'omdat' yan cümle (bijzin) yapar ve fiili sona atar ('omdat ze grieperig is'). 'opwarmen' (ısınmak), 'sportschool' (spor salonu), 'uitnodigen -> uitgenodigd' (davet etmek).",
    "explanationEn": "Conjunction & gym rules: 'want' keeps normal word order, 'omdat' sends verb to end of clause. 'opwarmen' (warm up), 'sportschool' (gym), 'uitgenodigd' (invited).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_ch13_15_separable_transport",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "summary_ch14",
      "summary_ch15",
      "separable_verbs",
      "train_travel",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor treinreizen en korte werkwoordstukjes (in, op, aan):",
    "instructionTr": "Tren yolculuğu ve iki parçalı fiillerin (inchecken, opbellen, aantrekken) parçalarını eşleştirin.",
    "instructionEn": "Match train travel words and split verb parts (in, op, aan).",
    "items": [
      {
        "id": "m_13_15_1",
        "sentenceNl": "De intercity naar Rotterdam vertrekt van ___ 7b.",
        "answer": "spoor"
      },
      {
        "id": "m_13_15_2",
        "sentenceNl": "Vergeet niet met je kaartje in te ___.",
        "answer": "checken"
      },
      {
        "id": "m_13_15_3",
        "sentenceNl": "Zij belt haar oma elke woensdagmiddag ___.",
        "answer": "op"
      },
      {
        "id": "m_13_15_4",
        "sentenceNl": "Door de sneeuw heeft de trein twintig minuten ___.",
        "answer": "vertraging"
      },
      {
        "id": "m_13_15_5",
        "sentenceNl": "Trek voor het wandelen stevige bergschoenen ___.",
        "answer": "aan"
      }
    ],
    "distractors": [
      "halte",
      "uit"
    ],
    "explanationTr": "Ayrılabilen fiiller ve tren seyahati: 'inchecken' (bilet okutmak), 'opbellen' (telefon etmek -> 'belt op'), 'aantrekken' (giymek -> 'trek aan'). 'spoor' (tren rayı/peron numarası), 'vertraging' (rötar/gecikme).",
    "explanationEn": "Separable verbs & travel terms: 'inchecken' (check in), 'opbellen' (call up), 'aantrekken' (put on). 'spoor' (track/platform number), 'vertraging' (delay).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_ch15_17_relative_cinema",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "summary_ch16",
      "summary_ch17",
      "relative_clauses",
      "cinema",
      "matching"
    ],
    "questionNl": "Kies het juiste woord (die of dat) of bioscoopwoord (Hoofdstuk 15-17):",
    "instructionTr": "Cümledeki 'die/dat' kelimelerini ve sinema/film kelimelerini uygun boşluklara yerleştirin.",
    "instructionEn": "Match 'die' or 'dat' and cinema vocabulary with the blanks.",
    "items": [
      {
        "id": "m_15_17_1",
        "sentenceNl": "De documentaire ___ we gisteren bekeken, was erg boeiend.",
        "answer": "die"
      },
      {
        "id": "m_15_17_2",
        "sentenceNl": "Het filmfestival ___ in Rotterdam plaatsvindt, trekt veel bezoekers.",
        "answer": "dat"
      },
      {
        "id": "m_15_17_3",
        "sentenceNl": "De acteur werd na afloop geprezen om zijn sterke ___.",
        "answer": "hoofdrol"
      },
      {
        "id": "m_15_17_4",
        "sentenceNl": "De filmzaal zat bomvol voor de officiële ___.",
        "answer": "première"
      },
      {
        "id": "m_15_17_5",
        "sentenceNl": "We reserveerden van tevoren twee kaartjes bij de ___.",
        "answer": "kassa"
      }
    ],
    "distractors": [
      "wat",
      "regisseur"
    ],
    "explanationTr": "'de documentaire' (de-kelimesi) olduğu için 'die', 'het filmfestival' (het-kelimesi) olduğu için 'dat' kullanılır. Sinema terimleri: 'hoofdrol' (başrol), 'première' (ilk gösterim), 'kassa' (bilet gişesi).",
    "explanationEn": "Use 'die' with de-words ('de documentaire die') and 'dat' with het-words ('het festival dat'). Cinema terms: 'hoofdrol' (lead role), 'première' (premiere), 'kassa' (box office).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_ch15_18_subordinate_clauses",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "summary_ch15",
      "summary_ch16",
      "summary_ch17",
      "summary_ch18",
      "subordinate_clauses",
      "word_order",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord (dat, terwijl, als, omdat, toen — Hoofdstuk 14-18):",
    "instructionTr": "Cümleleri bağlayan kelimeleri (dat, omdat, terwijl, als, toen) anlam ve kurallara göre eşleştirin.",
    "instructionEn": "Match the connecting words (dat, omdat, terwijl, als, toen) according to meaning and word order.",
    "items": [
      {
        "id": "m_15_18_g1",
        "sentenceNl": "Zij vertelde me gisteren ___ ze geslaagd is voor het examen.",
        "answer": "dat"
      },
      {
        "id": "m_15_18_g2",
        "sentenceNl": "Mijn man kookte het eten, ___ ik de eettafel dekte.",
        "answer": "terwijl"
      },
      {
        "id": "m_15_18_g3",
        "sentenceNl": "___ het morgen mooi weer is, gaan we fietsen.",
        "answer": "Als"
      },
      {
        "id": "m_15_18_g4",
        "sentenceNl": "Zij kwam te laat op het werk ___ de trein niet reed.",
        "answer": "omdat"
      },
      {
        "id": "m_15_18_g5",
        "sentenceNl": "We woonden nog in Utrecht ___ ik klein was.",
        "answer": "toen"
      }
    ],
    "distractors": [
      "want",
      "maar"
    ],
    "explanationTr": "Yan cümle bağlaçları (bijzin - fiil cümlenin en sonuna gider): 'dat' (-dığını), 'terwijl' (iken), 'als' (eğer/ise), 'omdat' (çünkü), 'toen' (geçmişte bir an/dığında).",
    "explanationEn": "Sub-clause conjunctions (verbs move to the end): 'dat' (that), 'terwijl' (while), 'als' (if/when), 'omdat' (because), 'toen' (when, in the past).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_ch16_18_home_police",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "summary_ch17",
      "summary_ch18",
      "police",
      "household",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor huishouden en politiebureau (Hoofdstuk 16-18):",
    "instructionTr": "Ev işleri ve polis merkezinde şikayet/tutanak bildirme kelimelerini doğru cümlelerle eşleştirin.",
    "instructionEn": "Match the household chores and police report vocabulary with the sentences.",
    "items": [
      {
        "id": "m_16_18_1",
        "sentenceNl": "Ik moet dringend op het bureau ___ doen van inbraak.",
        "answer": "aangifte"
      },
      {
        "id": "m_16_18_2",
        "sentenceNl": "Zet de vuile theeglazen maar in de ___.",
        "answer": "afwasmachine"
      },
      {
        "id": "m_16_18_3",
        "sentenceNl": "De getuige gaf een nauwkeurig ___ van de dief.",
        "answer": "signalement"
      },
      {
        "id": "m_16_18_4",
        "sentenceNl": "Je moet eerst de woonkamer vegen en daarna ___.",
        "answer": "dweilen"
      },
      {
        "id": "m_16_18_5",
        "sentenceNl": "Mijn sportfiets is gisteren voor de bibliotheek ___.",
        "answer": "gestolen"
      }
    ],
    "distractors": [
      "boete",
      "strijken"
    ],
    "explanationTr": "Ev ve polis terimleri: 'aangifte doen' (suç duyurusunda/tutanakta bulunmak), 'afwasmachine' (bulaşık makinesi), 'signalement' (eşkal/fiziksel tanım), 'dweilen' (paspaslamak/vileda yapmak), 'gestolen' (çalınmış).",
    "explanationEn": "Home & police terms: 'aangifte doen' (report a crime), 'afwasmachine' (dishwasher), 'signalement' (suspect description), 'dweilen' (mop the floor), 'gestolen' (stolen).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_irreg_verbs_past_1",
    "type": "matching",
    "tags": [
      "irregular_verbs",
      "imperfectum",
      "summary_ch2",
      "summary_ch3",
      "summary_ch4",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord in de verleden tijd (zat, deed, zagen, sprak, droeg):",
    "instructionTr": "En sık kullanılan fiillerin geçmiş zaman (dün/geçen hafta) hallerini eşleştirin.",
    "instructionEn": "Match the past-tense forms of common Dutch verbs.",
    "items": [
      {
        "id": "m_irr_p1",
        "sentenceNl": "Gisteren ___ ik de hele middag aan mijn bureau te werken.",
        "answer": "zat"
      },
      {
        "id": "m_irr_p2",
        "sentenceNl": "Zij trok haar laarzen aan en ___ de zware deur dicht.",
        "answer": "deed"
      },
      {
        "id": "m_irr_p3",
        "sentenceNl": "Vorige week ___ wij een geweldige film in de bioscoop.",
        "answer": "zagen"
      },
      {
        "id": "m_irr_p4",
        "sentenceNl": "De docent ___ gisteren heel rustig en duidelijk.",
        "answer": "sprak"
      },
      {
        "id": "m_irr_p5",
        "sentenceNl": "Hij ___ de zware boodschappentas helemaal naar boven.",
        "answer": "droeg"
      }
    ],
    "distractors": [
      "bleef",
      "kwamen"
    ],
    "explanationTr": "Düzensiz fiillerin imperfectum halleri: 'zitten' -> 'zat', 'doen' -> 'deed', 'zien' -> 'zagen' (çoğul), 'spreken' -> 'sprak', 'dragen' -> 'droeg'.",
    "explanationEn": "Irregular imperfectum forms: 'zitten' -> 'zat', 'doen' -> 'deed', 'zien' -> 'zagen' (plural), 'spreken' -> 'sprak', 'dragen' -> 'droeg'.",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_irreg_verbs_perf_2",
    "type": "matching",
    "tags": [
      "irregular_verbs",
      "perfectum",
      "summary_ch10",
      "summary_ch11",
      "summary_ch12",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in de verleden tijd (met hebben of zijn):",
    "instructionTr": "'Hebben' veya 'zijn' ile kullanılan geçmiş zaman kelimelerini uygun cümlelere yerleştirin.",
    "instructionEn": "Match the past-tense verb forms (used with hebben or zijn) with the appropriate sentences.",
    "items": [
      {
        "id": "m_irr_p2_1",
        "sentenceNl": "De vergadering is vanochtend stipt om negen uur ___.",
        "answer": "begonnen"
      },
      {
        "id": "m_irr_p2_2",
        "sentenceNl": "Ik heb gisteren een belangrijke brief ___.",
        "answer": "gezonden"
      },
      {
        "id": "m_irr_p2_3",
        "sentenceNl": "Zij is na het zware werk nog uren wakker ___.",
        "answer": "gebleven"
      },
      {
        "id": "m_irr_p2_4",
        "sentenceNl": "Hij heeft zich altijd netjes aan zijn belofte ___.",
        "answer": "gehouden"
      },
      {
        "id": "m_irr_p2_5",
        "sentenceNl": "Mijn favoriete koffiekopje is helaas in stukken ___.",
        "answer": "gebroken"
      }
    ],
    "distractors": [
      "gekocht",
      "geworden"
    ],
    "explanationTr": "Düzensiz fiiller (perfectum): 'beginnen' -> 'begonnen' (zijn ile), 'zenden' -> 'gezonden' (hebben ile), 'blijven' -> 'gebleven' (zijn ile), 'houden' -> 'gehouden' (hebben ile), 'breken' -> 'gebroken' (zijn ile).",
    "explanationEn": "Irregular perfectum forms: 'beginnen' -> 'begonnen' (with zijn), 'zenden' -> 'gezonden', 'blijven' -> 'gebleven' (with zijn), 'houden' -> 'gehouden', 'breken' -> 'gebroken' (with zijn).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_001",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "family",
      "relationships",
      "matching"
    ],
    "questionNl": "Kies het juiste familielid voor elke zin:",
    "instructionTr": "Aile üyeleri ile ilgili cümleleri doğru kelimelerle tamamlayın.",
    "instructionEn": "Complete the sentences about family members with the correct words.",
    "items": [
      {
        "id": "m_c01_1",
        "sentenceNl": "De vader van mijn moeder is mijn ___.",
        "answer": "opa"
      },
      {
        "id": "m_c01_2",
        "sentenceNl": "De zus van mijn vader is mijn ___.",
        "answer": "tante"
      },
      {
        "id": "m_c01_3",
        "sentenceNl": "De zoon van mijn ouders is mijn ___.",
        "answer": "broer"
      },
      {
        "id": "m_c01_4",
        "sentenceNl": "Het kind van mijn oom en tante is mijn ___.",
        "answer": "neef"
      },
      {
        "id": "m_c01_5",
        "sentenceNl": "Mijn ouders en kinderen vormen samen mijn ___.",
        "answer": "familie"
      }
    ],
    "distractors": [
      "buurman",
      "collega"
    ],
    "explanationTr": "Aile ilişkileri: opa (dede), tante (hala/teyze), broer (erkek kardeş), neef (kuzen/yeğen), familie (aile/akrabalar).",
    "explanationEn": "Family relations: opa (grandfather), tante (aunt), broer (brother), neef (cousin/nephew), familie (family).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_002",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "cafe",
      "bestellen",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor een bestelling in het café:",
    "instructionTr": "Kafede sipariş verirken kullanılan kelimeleri eşleştirin.",
    "instructionEn": "Match the words used when ordering at a café.",
    "items": [
      {
        "id": "m_c02_1",
        "sentenceNl": "Mag ik van u een warm kopje ___ met melk?",
        "answer": "koffie"
      },
      {
        "id": "m_c02_2",
        "sentenceNl": "Pardon ober, mogen wij de ___ alstublieft betalen?",
        "answer": "rekening"
      },
      {
        "id": "m_c02_3",
        "sentenceNl": "Wilt u pinnen of contant ___?",
        "answer": "afrekenen"
      },
      {
        "id": "m_c02_4",
        "sentenceNl": "Voor mij graag een glas koud ___ zonder ijs.",
        "answer": "water"
      },
      {
        "id": "m_c02_5",
        "sentenceNl": "Heeft u ook verse appeltaart met ___?",
        "answer": "slagroom"
      }
    ],
    "distractors": [
      "soep",
      "menukaart"
    ],
    "explanationTr": "Kafede sipariş ifadeleri: koffie (kahve), rekening (hesap), afrekenen (hesap ödemek), water (su), slagroom (krem şanti).",
    "explanationEn": "Café vocabulary: koffie (coffee), rekening (bill), afrekenen (to settle/pay), water (water), slagroom (whipped cream).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_conv_003",
    "type": "matching",
    "tags": [
      "summary_ch2",
      "time",
      "de_klok",
      "matching"
    ],
    "questionNl": "Kies de juiste kloktijd-uitdrukking voor elke situatie:",
    "instructionTr": "Saat söyleme ifadelerini doğru durumlarla eşleştirin.",
    "instructionEn": "Match the time-telling expressions with each situation.",
    "items": [
      {
        "id": "m_c03_1",
        "sentenceNl": "Het is 14:30. In het Nederlands zeg je: het is half ___.",
        "answer": "drie"
      },
      {
        "id": "m_c03_2",
        "sentenceNl": "Het is 10:15. Dat is kwart ___ tien.",
        "answer": "over"
      },
      {
        "id": "m_c03_3",
        "sentenceNl": "Het is 08:45. Dat is kwart ___ negen.",
        "answer": "voor"
      },
      {
        "id": "m_c03_4",
        "sentenceNl": "De trein vertrekt stipt om 12:00 ___ 's middags.",
        "answer": "uur"
      },
      {
        "id": "m_c03_5",
        "sentenceNl": "We hebben een afspraak om vijf minuten over half ___ (09:35).",
        "answer": "tien"
      }
    ],
    "distractors": [
      "twaalf",
      "minuten"
    ],
    "explanationTr": "Saat kalıpları: half drie (14:30), kwart over tien (10:15 - çeyrek geçe), kwart voor negen (08:45 - çeyrek kala), 12:00 uur (tam saat), vijf over half tien (09:35 - buçuğu beş geçe).",
    "explanationEn": "Time expressions: half drie (14:30), kwart over tien (10:15 - quarter past), kwart voor negen (08:45 - quarter to), 12:00 uur (o'clock), vijf over half tien (09:35 - five past half past nine).",
    "difficulty": 2,
    "quality": 2
  },
  {
    "id": "q_match_conv_004",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "restaurant",
      "cutlery",
      "matching"
    ],
    "questionNl": "Kies het juiste bestek of serviesgoed in het restaurant:",
    "instructionTr": "Restoranda çatal-bıçak ve sofra takımlarını eşleştirin.",
    "instructionEn": "Match the cutlery and tableware in a restaurant context.",
    "items": [
      {
        "id": "m_c04_1",
        "sentenceNl": "Om soep te eten, gebruik je een grote ___.",
        "answer": "lepel"
      },
      {
        "id": "m_c04_2",
        "sentenceNl": "Om biefstuk te snijden, vraag je om een scherp ___.",
        "answer": "mes"
      },
      {
        "id": "m_c04_3",
        "sentenceNl": "Pasta en salade eet je meestal met een ___.",
        "answer": "vork"
      },
      {
        "id": "m_c04_4",
        "sentenceNl": "Het warme eten wordt geserveerd op een plat ___.",
        "answer": "bord"
      },
      {
        "id": "m_c04_5",
        "sentenceNl": "Rode wijn drink je uit een mooi ___.",
        "answer": "glas"
      }
    ],
    "distractors": [
      "kopje",
      "pan"
    ],
    "explanationTr": "Sofra takımları: lepel (kaşık), mes (bıçak), vork (çatal), bord (tabak), glas (bardak).",
    "explanationEn": "Tableware: lepel (spoon), mes (knife), vork (fork), bord (plate), glas (glass).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_conv_005",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "restaurant",
      "menu",
      "courses",
      "matching"
    ],
    "questionNl": "Kies de juiste gang op de menukaart van het restaurant:",
    "instructionTr": "Menüdeki yemek aşamalarını ve bölümlerini eşleştirin.",
    "instructionEn": "Match the courses on the restaurant menu.",
    "items": [
      {
        "id": "m_c05_1",
        "sentenceNl": "De kleine eerste schotel vóór de maaltijd heet het ___.",
        "answer": "voorgerecht"
      },
      {
        "id": "m_c05_2",
        "sentenceNl": "De belangrijkste warme schotel van het diner is het ___.",
        "answer": "hoofdgerecht"
      },
      {
        "id": "m_c05_3",
        "sentenceNl": "Het zoete toetje of ijs na het eten noemen we het ___.",
        "answer": "nagerecht"
      },
      {
        "id": "m_c05_4",
        "sentenceNl": "Koffie, bier en mineraalwater staan onder het kopje ___.",
        "answer": "drankjes"
      },
      {
        "id": "m_c05_5",
        "sentenceNl": "Een schotel zonder vlees of vis is een ___ maaltijd.",
        "answer": "vegetarische"
      }
    ],
    "distractors": [
      "rekening",
      "snack"
    ],
    "explanationTr": "Yemek aşamaları: voorgerecht (başlangıç), hoofdgerecht (ana yemek), nagerecht (tatlı), drankjes (içecekler), vegetarische (vejetaryen).",
    "explanationEn": "Courses: voorgerecht (starter), hoofdgerecht (main course), nagerecht (dessert), drankjes (drinks), vegetarische (vegetarian).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_conv_006",
    "type": "matching",
    "tags": [
      "summary_ch7",
      "clothing",
      "shopping",
      "matching"
    ],
    "questionNl": "Kies het juiste kledingstuk in de kledingwinkel:",
    "instructionTr": "Giyim mağazasındaki kıyafetleri doğru cümlelerle eşleştirin.",
    "instructionEn": "Match the clothing items in the clothing store.",
    "items": [
      {
        "id": "m_c06_1",
        "sentenceNl": "In de koude winter draag je over je kleren buiten een warme ___.",
        "answer": "jas"
      },
      {
        "id": "m_c06_2",
        "sentenceNl": "Onder je kleren draag je stevige leren ___ aan je voeten.",
        "answer": "schoenen"
      },
      {
        "id": "m_c06_3",
        "sentenceNl": "Naar een chique sollicitatiegesprek draagt Thomas een net ___.",
        "answer": "pak"
      },
      {
        "id": "m_c06_4",
        "sentenceNl": "Lisa zoekt voor de zomer een mooie fleurige ___.",
        "answer": "jurk"
      },
      {
        "id": "m_c06_5",
        "sentenceNl": "Een warme wollen ___ houdt je lekker warm in de herfst.",
        "answer": "trui"
      }
    ],
    "distractors": [
      "riem",
      "tas"
    ],
    "explanationTr": "Kıyafetler: jas (mont/kaban), schoenen (ayakkabılar), pak (takım elbise), jurk (elbise), trui (kazak).",
    "explanationEn": "Clothing: jas (coat), schoenen (shoes), pak (suit), jurk (dress), trui (sweater).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_conv_007",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "supermarket",
      "groceries",
      "matching"
    ],
    "questionNl": "Kies het juiste boodschappen-woord in de supermarkt:",
    "instructionTr": "Süpermarkette alışveriş yaparken kullanılan ürünleri eşleştirin.",
    "instructionEn": "Match the grocery words in the supermarket.",
    "items": [
      {
        "id": "m_c07_1",
        "sentenceNl": "Bij het ontbijt snijd ik twee sneetjes vers ___.",
        "answer": "brood"
      },
      {
        "id": "m_c07_2",
        "sentenceNl": "In Nederland eten veel mensen belegen Goudse ___ op brood.",
        "answer": "kaas"
      },
      {
        "id": "m_c07_3",
        "sentenceNl": "Appels, peren en bananen horen bij de afdeling ___.",
        "answer": "fruit"
      },
      {
        "id": "m_c07_4",
        "sentenceNl": "Wortels, spinazie en bloemkool zijn gezonde ___.",
        "answer": "groenten"
      },
      {
        "id": "m_c07_5",
        "sentenceNl": "Na het kiezen van je spullen betaal je bij de ___.",
        "answer": "kassa"
      }
    ],
    "distractors": [
      "winkelwagen",
      "melk"
    ],
    "explanationTr": "Market ürünleri: brood (ekmek), kaas (peynir), fruit (meyve), groenten (sebzeler), kassa (kasa).",
    "explanationEn": "Groceries: brood (bread), kaas (cheese), fruit (fruit), groenten (vegetables), kassa (checkout/cashier).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_conv_008",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "health",
      "doctor",
      "symptoms",
      "matching"
    ],
    "questionNl": "Kies het juiste gezondheidswoord bij de dokter:",
    "instructionTr": "Doktor randevusu ve sağlık şikayetleri ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match the healthcare and medical symptom words.",
    "items": [
      {
        "id": "m_c08_1",
        "sentenceNl": "Mijn voorhoofd voelt erg heet, ik denk dat ik hoge ___ heb.",
        "answer": "koorts"
      },
      {
        "id": "m_c08_2",
        "sentenceNl": "Door de verkoudheid doet slikken pijn, ik heb zware ___.",
        "answer": "keelpijn"
      },
      {
        "id": "m_c08_3",
        "sentenceNl": "De huisarts schrijft voor de infectie een kuur ___ voor.",
        "answer": "antibiotica"
      },
      {
        "id": "m_c08_4",
        "sentenceNl": "Met het recept ga je naar de apotheek voor je ___.",
        "answer": "medicijnen"
      },
      {
        "id": "m_c08_5",
        "sentenceNl": "U moet eerst de assistente bellen om een ___ te maken.",
        "answer": "afspraak"
      }
    ],
    "distractors": [
      "ziekenhuis",
      "pleister"
    ],
    "explanationTr": "Sağlık şikayetleri: koorts (ateş), keelpijn (boğaz ağrısı), antibiotica (antibiyotik), medicijnen (ilaçlar), afspraak (randevu).",
    "explanationEn": "Health terms: koorts (fever), keelpijn (sore throat), antibiotica (antibiotics), medicijnen (medicine), afspraak (appointment).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_009",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "directions",
      "route",
      "transport",
      "matching"
    ],
    "questionNl": "Kies de juiste route-instructie om de weg te wijzen:",
    "instructionTr": "Yol tarifinde kullanılan yön ve konum ifadelerini eşleştirin.",
    "instructionEn": "Match the directional and navigation expressions.",
    "items": [
      {
        "id": "m_c09_1",
        "sentenceNl": "Blijf deze straat volgen en loop 200 meter ___.",
        "answer": "rechtdoor"
      },
      {
        "id": "m_c09_2",
        "sentenceNl": "Bij het stoplicht slaat u naar de linkerkant af: ga ___.",
        "answer": "linksaf"
      },
      {
        "id": "m_c09_3",
        "sentenceNl": "Na de grote kerk slaat u naar de rechterkant af: ga ___.",
        "answer": "rechtsaf"
      },
      {
        "id": "m_c09_4",
        "sentenceNl": "Bij het drukke kruispunt moet u voorzichtig de straat ___.",
        "answer": "oversteken"
      },
      {
        "id": "m_c09_5",
        "sentenceNl": "Het museum bevindt zich direct aan de overkant van de ___.",
        "answer": "straat"
      }
    ],
    "distractors": [
      "terug",
      "rotonde"
    ],
    "explanationTr": "Yol tarifi: rechtdoor (düz), linksaf (sola), rechtsaf (sağa), oversteken (karşıya geçmek), straat (sokak/cadde).",
    "explanationEn": "Directions: rechtdoor (straight ahead), linksaf (turn left), rechtsaf (turn right), oversteken (cross), straat (street).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_conv_010",
    "type": "matching",
    "tags": [
      "summary_ch11",
      "reflexive_verbs",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor jezelf of elkaar (me, je, zich, ons, elkaar):",
    "instructionTr": "Her cümlede özneye uygun kelimeyi (me, je, zich, ons, elkaar) eşleştirin.",
    "instructionEn": "Match the correct word (me, je, zich, ons, elkaar) for each person.",
    "items": [
      {
        "id": "m_c10_1",
        "sentenceNl": "Ik voel ___ vandaag gelukkig al een stuk fitter.",
        "answer": "me"
      },
      {
        "id": "m_c10_2",
        "sentenceNl": "Haast ___ een beetje, anders missen we de bus!",
        "answer": "je"
      },
      {
        "id": "m_c10_3",
        "sentenceNl": "Thomas bereidt ___ goed voor op zijn gesprek.",
        "answer": "zich"
      },
      {
        "id": "m_c10_4",
        "sentenceNl": "Wij hebben ___ heel erg vermaakt op het strand.",
        "answer": "ons"
      },
      {
        "id": "m_c10_5",
        "sentenceNl": "De buren helpen ___ altijd met de boodschappen.",
        "answer": "elkaar"
      }
    ],
    "distractors": [
      "hen",
      "jouw"
    ],
    "explanationTr": "ik -> me, jij -> je, hij/zij -> zich, wij -> ons, en 'elkaar' = birbirine/birbirlerini.",
    "explanationEn": "ik -> me, jij -> je, hij/zij -> zich, wij -> ons, and 'elkaar' means each other.",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_011",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "conjunctions",
      "syntax",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord tussen twee zinnen (en, maar, want, dus, of):",
    "instructionTr": "İki cümleyi birbirine bağlayan kelimeleri (en, maar, want, dus, of) eşleştirin.",
    "instructionEn": "Match the connecting words (en, maar, want, dus, of) joining two parts of a sentence.",
    "items": [
      {
        "id": "m_c11_1",
        "sentenceNl": "Ik drink koffie ___ ik lees rustig de ochtendkrant.",
        "answer": "en"
      },
      {
        "id": "m_c11_2",
        "sentenceNl": "Hij wil graag komen, ___ hij heeft helaas geen tijd.",
        "answer": "maar"
      },
      {
        "id": "m_c11_3",
        "sentenceNl": "Ik blijf vanavond binnen, ___ het regent buiten heel hard.",
        "answer": "want"
      },
      {
        "id": "m_c11_4",
        "sentenceNl": "Het waaide koud, ___ we deden een warme trui aan.",
        "answer": "dus"
      },
      {
        "id": "m_c11_5",
        "sentenceNl": "Wil je vanavond pizza eten ___ koken we zelf soep?",
        "answer": "of"
      }
    ],
    "distractors": [
      "omdat",
      "toen"
    ],
    "explanationTr": "Ana cümle bağlaçları (dizilimi bozmaz): en (ve), maar (ama), want (çünkü), dus (bu yüzden), of (veya).",
    "explanationEn": "Main-clause conjunctions (normal word order): en (and), maar (but), want (because), dus (so/therefore), of (or).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_012",
    "type": "matching",
    "tags": [
      "summary_ch18",
      "subclauses",
      "conjunctions",
      "matching"
    ],
    "questionNl": "Kies het juiste verbindingswoord (omdat, als, toen, terwijl, voordat):",
    "instructionTr": "Fiili cümlenin sonuna gönderen bağlantı kelimelerini (omdat, als, toen, terwijl, voordat) eşleştirin.",
    "instructionEn": "Match the connecting words (omdat, als, toen, terwijl, voordat) where the verb goes to the end.",
    "items": [
      {
        "id": "m_c12_1",
        "sentenceNl": "Ik kom vandaag niet naar kantoor ___ ik ziek in bed lig.",
        "answer": "omdat"
      },
      {
        "id": "m_c12_2",
        "sentenceNl": "___ het morgen mooi weer is, gaan we lekker fietsen.",
        "answer": "Als"
      },
      {
        "id": "m_c12_3",
        "sentenceNl": "___ ik klein was in Turkije, speelde ik altijd buiten.",
        "answer": "Toen"
      },
      {
        "id": "m_c12_4",
        "sentenceNl": "Hij luistert naar muziek ___ hij de afwas doet.",
        "answer": "terwijl"
      },
      {
        "id": "m_c12_5",
        "sentenceNl": "We doen een dikke jas aan ___ we naar buiten gaan.",
        "answer": "voordat"
      }
    ],
    "distractors": [
      "want",
      "maar"
    ],
    "explanationTr": "Yan cümle bağlaçları (fiil sonda): omdat (çünkü), als (eğer/iken), toen (geçmişte -dığında), terwijl (iken), voordat (-meden önce).",
    "explanationEn": "Sub-clause conjunctions (verb at end): omdat (because), als (if/when), toen (when in past), terwijl (while), voordat (before).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_conv_013",
    "type": "matching",
    "tags": [
      "grammar_forms",
      "pronouns_object",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord (mij, hem, haar, ons, hen):",
    "instructionTr": "Kişi kelimelerini (mij, hem, haar, ons, hen) doğru cümlelerle eşleştirin.",
    "instructionEn": "Match the person words (mij, hem, haar, ons, hen) with the correct sentences.",
    "items": [
      {
        "id": "m_c13_1",
        "sentenceNl": "Ken je Ali al? Ja, ik zie ___ elke ochtend bij de halte.",
        "answer": "hem"
      },
      {
        "id": "m_c13_2",
        "sentenceNl": "Waar is Sandra? Ik heb ___ gisteren nog gesproken.",
        "answer": "haar"
      },
      {
        "id": "m_c13_3",
        "sentenceNl": "Ik heb een vraag. Kan de docent de regel rustig aan ___ uitleggen?",
        "answer": "mij"
      },
      {
        "id": "m_c13_4",
        "sentenceNl": "We nodigen onze buren uit en we helpen ___ graag.",
        "answer": "hen"
      },
      {
        "id": "m_c13_5",
        "sentenceNl": "Wij zitten in de bus en de gids vertelt ___ veel over de stad.",
        "answer": "ons"
      }
    ],
    "distractors": [
      "zij",
      "hij"
    ],
    "explanationTr": "Kişi zamirlerinin nesne hali: hem (onu-erkek), haar (onu-kadın), mij (bana/beni), hen (onları/onlara), ons (bizi/bize).",
    "explanationEn": "Object forms: hem (him), haar (her), mij (me), hen (them), ons (us).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_014",
    "type": "matching",
    "tags": [
      "grammar_forms",
      "pronouns_possessive",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor bezit (mijn, jouw, zijn, haar, ons):",
    "instructionTr": "Sahiplik kelimelerini (mijn, jouw, zijn, haar, ons) doğru cümlelerle eşleştirin.",
    "instructionEn": "Match the words showing ownership (mijn, jouw, zijn, haar, ons) with the correct sentences.",
    "items": [
      {
        "id": "m_c14_1",
        "sentenceNl": "Ik heb een nieuwe stadsfiets gekocht, dat is ___ fiets.",
        "answer": "mijn"
      },
      {
        "id": "m_c14_2",
        "sentenceNl": "Heb jij je tas vergeten? Is dit ___ rugzak op de stoel?",
        "answer": "jouw"
      },
      {
        "id": "m_c14_3",
        "sentenceNl": "Thomas rijdt in een elektrische auto, dat is ___ auto.",
        "answer": "zijn"
      },
      {
        "id": "m_c14_4",
        "sentenceNl": "Emma wil naar binnen, maar waar ligt ___ sleutelbos?",
        "answer": "haar"
      },
      {
        "id": "m_c14_5",
        "sentenceNl": "Wij wonen in een fijn huis, dat is ___ nieuwe woning.",
        "answer": "ons"
      }
    ],
    "distractors": [
      "hun",
      "jullie"
    ],
    "explanationTr": "İyelik zamirleri: mijn (benim), jouw (senin), zijn (onun-erkek), haar (onun-kadın), ons (bizim - het-woord).",
    "explanationEn": "Possessive pronouns: mijn (my), jouw (your), zijn (his), haar (her), ons (our for het-words).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_015",
    "type": "matching",
    "tags": [
      "grammar_forms",
      "demonstratives",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord om iets aan te wijzen (deze, die, dit, dat, welke):",
    "instructionTr": "İşaret kelimelerini (deze, die, dit, dat, welke) doğru boşluklara yerleştirin.",
    "instructionEn": "Match the pointing words (deze, die, dit, dat, welke) to each sentence.",
    "items": [
      {
        "id": "m_c15_1",
        "sentenceNl": "Hier dichtbij mij staat een tafel: ___ tafel is erg mooi.",
        "answer": "Deze"
      },
      {
        "id": "m_c15_2",
        "sentenceNl": "Daar verderop staat een boom: ___ boom is heel oud.",
        "answer": "Die"
      },
      {
        "id": "m_c15_3",
        "sentenceNl": "Hier dichtbij ligt een boek: ___ boek is heel spannend.",
        "answer": "Dit"
      },
      {
        "id": "m_c15_4",
        "sentenceNl": "Daar aan de overkant staat een huis: ___ huis is te huur.",
        "answer": "Dat"
      },
      {
        "id": "m_c15_5",
        "sentenceNl": "___ kleur vind jij mooier: blauw of groen?",
        "answer": "Welke"
      }
    ],
    "distractors": [
      "Wie",
      "Wij"
    ],
    "explanationTr": "deze (bu - de), die (şu/o - de), dit (bu - het), dat (şu/o - het), welke (hangi - de).",
    "explanationEn": "deze (this - de), die (that - de), dit (this - het), dat (that - het), welke (which - de).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_016",
    "type": "matching",
    "tags": [
      "grammar_forms",
      "comparatives",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste woord om dingen te vergelijken (groter, goedkoopst, kouder):",
    "instructionTr": "Karşılaştırma ve 'en ...' derecelerini (groter, goedkoopst, kouder, beter, mooist) eşleştirin.",
    "instructionEn": "Match words used to compare things (more / most).",
    "items": [
      {
        "id": "m_c16_1",
        "sentenceNl": "Mijn oude kamer was groot, maar mijn nieuwe woonkamer is nog ___.",
        "answer": "groter"
      },
      {
        "id": "m_c16_2",
        "sentenceNl": "Deze hotelkamer is goedkoop, maar die kamer is het ___ van allemaal.",
        "answer": "goedkoopst"
      },
      {
        "id": "m_c16_3",
        "sentenceNl": "Vandaag is het koud, maar morgen wordt het nog ___.",
        "answer": "kouder"
      },
      {
        "id": "m_c16_4",
        "sentenceNl": "Ik vind appels lekker, maar ik vind peren nog ___.",
        "answer": "beter"
      },
      {
        "id": "m_c16_5",
        "sentenceNl": "Van alle seizoenen vind ik de lente het ___.",
        "answer": "mooist"
      }
    ],
    "distractors": [
      "klein",
      "warm"
    ],
    "explanationTr": "Karşılaştırma: groter (daha büyük), goedkoopst (en ucuz), kouder (daha soğuk), beter (daha iyi), mooist (en güzel).",
    "explanationEn": "Comparisons: groter (bigger), goedkoopst (cheapest), kouder (colder), beter (better), mooist (most beautiful).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_017",
    "type": "matching",
    "tags": [
      "irregular_verbs",
      "past_tense",
      "movement",
      "matching"
    ],
    "questionNl": "Kies het juiste verleden tijd werkwoord (beweging):",
    "instructionTr": "Hareket bildiren düzensiz fiillerin geçmiş zaman hallerini eşleştirin.",
    "instructionEn": "Match the irregular past tense motion verbs.",
    "items": [
      {
        "id": "m_c17_1",
        "sentenceNl": "Gisteren ___ ik met de sneltrein naar Utrecht.",
        "answer": "ging"
      },
      {
        "id": "m_c17_2",
        "sentenceNl": "Thomas ___ gisteren precies om negen uur aan op zijn werk.",
        "answer": "kwam"
      },
      {
        "id": "m_c17_3",
        "sentenceNl": "Wij ___ vanmiddag een vol uur rustig door het bos.",
        "answer": "liepen"
      },
      {
        "id": "m_c17_4",
        "sentenceNl": "De chauffeur ___ heel voorzichtig over de gladde weg.",
        "answer": "reed"
      },
      {
        "id": "m_c17_5",
        "sentenceNl": "De nachttrein ___ stipt op tijd vanaf spoor vier.",
        "answer": "vertrok"
      }
    ],
    "distractors": [
      "bleef",
      "viel"
    ],
    "explanationTr": "Hareket bildiren geçmiş zaman fiilleri: ging (gitti), kwam (geldi), liepen (yürüdüler), reed (araba sürdü), vertrok (hareket etti).",
    "explanationEn": "Motion past tense verbs: ging (went), kwam (came), liepen (walked), reed (drove), vertrok (departed).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_018",
    "type": "matching",
    "tags": [
      "irregular_verbs",
      "past_tense",
      "communication",
      "matching"
    ],
    "questionNl": "Kies het juiste verleden tijd werkwoord (communicatie):",
    "instructionTr": "İletişim bildiren düzensiz fiillerin geçmiş zaman hallerini eşleştirin.",
    "instructionEn": "Match the irregular past tense communication verbs.",
    "items": [
      {
        "id": "m_c18_1",
        "sentenceNl": "De docent ___ gisteren heel duidelijk wat we moesten doen.",
        "answer": "zei"
      },
      {
        "id": "m_c18_2",
        "sentenceNl": "Ik ___ gisteren langdurig met de huisarts over mijn klachten.",
        "answer": "sprak"
      },
      {
        "id": "m_c18_3",
        "sentenceNl": "Zij ___ een formele e-mail naar de afdeling personeelszaken.",
        "answer": "schreef"
      },
      {
        "id": "m_c18_4",
        "sentenceNl": "In de trein ___ Daan het hele ochtendnieuws op zijn tablet.",
        "answer": "las"
      },
      {
        "id": "m_c18_5",
        "sentenceNl": "De toerist ___ aan een voorbijganger waar het station was.",
        "answer": "vroeg"
      }
    ],
    "distractors": [
      "riep",
      "dacht"
    ],
    "explanationTr": "İletişim fiilleri (geçmiş zaman): zei (dedi/söyledi), sprak (konuştu), schreef (yazdı), las (okudu), vroeg (sordu).",
    "explanationEn": "Communication verbs in past: zei (said), sprak (spoke), schreef (wrote), las (read), vroeg (asked).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_019",
    "type": "matching",
    "tags": [
      "irregular_verbs",
      "perfectum",
      "food_drink",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in de verleden tijd (eten en drinken):",
    "instructionTr": "Yeme ve içme ile ilgili geçmiş zaman kelimelerini eşleştirin.",
    "instructionEn": "Match the past-tense verb forms related to food and drink.",
    "items": [
      {
        "id": "m_c19_1",
        "sentenceNl": "Wij hebben gisteravond heerlijke pizza in de stad ___.",
        "answer": "gegeten"
      },
      {
        "id": "m_c19_2",
        "sentenceNl": "Na het sporten heb ik twee volle glazen koud water ___.",
        "answer": "gedronken"
      },
      {
        "id": "m_c19_3",
        "sentenceNl": "Mijn oma heeft een verse appeltaart in de oven ___.",
        "answer": "gebakken"
      },
      {
        "id": "m_c19_4",
        "sentenceNl": "Op het feestje heeft hij bij de koffie een lekker stuk cake ___.",
        "answer": "genomen"
      },
      {
        "id": "m_c19_5",
        "sentenceNl": "Voor de soep heeft de kok alle groenten fijn ___.",
        "answer": "gesneden"
      }
    ],
    "distractors": [
      "gekookt",
      "gelopen"
    ],
    "explanationTr": "Yeme içme fiilleri (perfectum): gegeten (yemiş), gedronken (içmiş), gebakken (pişirmiş), genomen (almış), gesneden (doğramış).",
    "explanationEn": "Food & drink perfectum forms: gegeten (eaten), gedronken (drunk), gebakken (baked), genomen (taken), gesneden (cut/sliced).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_020",
    "type": "matching",
    "tags": [
      "irregular_verbs",
      "perfectum",
      "daily_life",
      "matching"
    ],
    "questionNl": "Kies het juiste woord in de verleden tijd (dagelijks leven):",
    "instructionTr": "Günlük yaşamda sık kullanılan fiillerin geçmiş zaman (ge-/ver-) hallerini eşleştirin.",
    "instructionEn": "Match everyday past-tense verb forms (with ge-/ver-).",
    "items": [
      {
        "id": "m_c20_1",
        "sentenceNl": "Ik ben al drie keer in het Rijksmuseum in Amsterdam ___.",
        "answer": "geweest"
      },
      {
        "id": "m_c20_2",
        "sentenceNl": "Wij hebben vorig weekend een heel gezellige tijd ___.",
        "answer": "gehad"
      },
      {
        "id": "m_c20_3",
        "sentenceNl": "Wat heb jij vanmorgen allemaal op kantoor ___?",
        "answer": "gedaan"
      },
      {
        "id": "m_c20_4",
        "sentenceNl": "Vanwege de zware regen zijn we lekker de hele middag thuis ___.",
        "answer": "gebleven"
      },
      {
        "id": "m_c20_5",
        "sentenceNl": "Vorige week is mijn jongste broertje dertig jaar oud ___.",
        "answer": "geworden"
      }
    ],
    "distractors": [
      "geslapen",
      "gewoond"
    ],
    "explanationTr": "Günlük fiiller (perfectum): geweest (bulunmuş/olmuş), gehad (sahip olmuş), gedaan (yapmış), gebleven (kalmış), geworden (olmuş/yaşına girmiş).",
    "explanationEn": "Core daily perfectum forms: geweest (been), gehad (had), gedaan (done), gebleven (stayed), geworden (become).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_021",
    "type": "matching",
    "tags": [
      "grammar_tenses",
      "auxiliary_verbs",
      "perfectum",
      "matching"
    ],
    "questionNl": "Kies 'hebben' of 'zijn' in de verleden tijd:",
    "instructionTr": "Geçmiş zaman cümlelerinde doğru 'hebben' veya 'zijn' formunu eşleştirin.",
    "instructionEn": "Match the correct form of 'hebben' or 'zijn' in past-tense sentences.",
    "items": [
      {
        "id": "m_c21_1",
        "sentenceNl": "Ik ___ gisteren de hele dag hard op kantoor gewerkt.",
        "answer": "heb"
      },
      {
        "id": "m_c21_2",
        "sentenceNl": "Mijn vriendin ___ vanochtend met de trein naar Utrecht gegaan.",
        "answer": "is"
      },
      {
        "id": "m_c21_3",
        "sentenceNl": "Wij ___ gisteren gezellig in het centrum gebleven.",
        "answer": "zijn"
      },
      {
        "id": "m_c21_4",
        "sentenceNl": "Jullie ___ een prachtige nieuwe stadsfiets gekocht.",
        "answer": "hebben"
      },
      {
        "id": "m_c21_5",
        "sentenceNl": "Hij ___ gisteren een lange e-mail naar zijn vriend gestuurd.",
        "answer": "heeft"
      }
    ],
    "distractors": [
      "ben",
      "hebt"
    ],
    "explanationTr": "Hareket ve durum değişikliği fiilleri (gaan, blijven) 'zijn' ile ('is gegaan', 'zijn gebleven'); werken, kopen, sturen ise 'hebben' ile ('heb gewerkt', 'hebben gekocht', 'heeft gestuurd') kullanılır.",
    "explanationEn": "Verbs of motion/staying (gaan, blijven) take 'zijn' ('is gegaan', 'zijn gebleven'); werken, kopen, sturen take 'hebben' ('heb gewerkt', 'hebben gekocht', 'heeft gestuurd').",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_022",
    "type": "matching",
    "tags": [
      "grammar_tenses",
      "modal_verbs",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste werkwoord (moet, mag, kan, wil, zal):",
    "instructionTr": "Zorunluluk, izin, yetenek, istek ve söz bildiren kelimeleri (moet, mag, kan, wil, zal) eşleştirin.",
    "instructionEn": "Match the verbs (moet, mag, kan, wil, zal) according to context and meaning.",
    "items": [
      {
        "id": "m_c22_1",
        "sentenceNl": "Het stoplicht staat op rood, dus u ___ hier stoppen.",
        "answer": "moet"
      },
      {
        "id": "m_c22_2",
        "sentenceNl": "In het ziekenhuis ___ je niet roken; dat is verboden.",
        "answer": "mag"
      },
      {
        "id": "m_c22_3",
        "sentenceNl": "Ali spreekt al heel goed Nederlands, hij ___ alles verstaan.",
        "answer": "kan"
      },
      {
        "id": "m_c22_4",
        "sentenceNl": "Het is koud buiten, ik ___ graag een warme kop thee drinken.",
        "answer": "wil"
      },
      {
        "id": "m_c22_5",
        "sentenceNl": "Maak je geen zorgen, ik ___ je vanavond zeker helpen.",
        "answer": "zal"
      }
    ],
    "distractors": [
      "hoeft",
      "gaat"
    ],
    "explanationTr": "Modal fiiller: moet (zorunluluk), mag (izin/yasak), kan (yetenek/olabilirlik), wil (istek), zal (söz/gelecek).",
    "explanationEn": "Modal verbs: moet (obligation), mag (permission/prohibition), kan (ability), wil (desire), zal (promise/future).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_023",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "separable_verbs",
      "grammar",
      "matching"
    ],
    "questionNl": "Kies het juiste kleine woordje aan het einde (op, mee, aan, uit, af):",
    "instructionTr": "İki parçalı fiillerin (opbellen, meenemen, aankomen, uittrekken, afrekenen) cümle sonundaki eklerini eşleştirin.",
    "instructionEn": "Match the end words of split verbs (op, mee, aan, uit, af) in sentences.",
    "items": [
      {
        "id": "m_c23_1",
        "sentenceNl": "Ik bel mijn moeder vanavond even ___ om te vragen hoe het gaat.",
        "answer": "op"
      },
      {
        "id": "m_c23_2",
        "sentenceNl": "Thomas neemt elke ochtend een lunchpakket ___ naar zijn werk.",
        "answer": "mee"
      },
      {
        "id": "m_c23_3",
        "sentenceNl": "De trein komt over vijf minuten op spoor twee ___.",
        "answer": "aan"
      },
      {
        "id": "m_c23_4",
        "sentenceNl": "Op warme dagen trekt hij zijn dikke winterjas meteen ___.",
        "answer": "uit"
      },
      {
        "id": "m_c23_5",
        "sentenceNl": "We rekenen de boodschappen direct bij de kassa ___.",
        "answer": "af"
      }
    ],
    "distractors": [
      "in",
      "na"
    ],
    "explanationTr": "Ayrılabilen fiillerde (opbellen, meenemen, aankomen, uittrekken, afrekenen) ön ek ana cümlede en sona gider.",
    "explanationEn": "In separable verbs (opbellen, meenemen, aankomen, uittrekken, afrekenen), the prefix moves to the end of the main clause.",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_024",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "greetings_farewells",
      "communication",
      "matching"
    ],
    "questionNl": "Kies de juiste begroeting of afscheidsgroet voor elke situatie:",
    "instructionTr": "Selamlaşma ve vedalaşma kalıplarını uygun zaman ve durumla eşleştirin.",
    "instructionEn": "Match greetings and farewells with the correct situation.",
    "items": [
      {
        "id": "m_c24_1",
        "sentenceNl": "Om 08:30 zeg ik tegen mijn collega op het werk: '___!'",
        "answer": "Goedemorgen"
      },
      {
        "id": "m_c24_2",
        "sentenceNl": "Om 14:00 begroet ik de buurman op straat met: '___!'",
        "answer": "Goedemiddag"
      },
      {
        "id": "m_c24_3",
        "sentenceNl": "Om 20:00 zeg ik bij binnenkomst tegen het bezoek: '___!'",
        "answer": "Goedenavond"
      },
      {
        "id": "m_c24_4",
        "sentenceNl": "Als mijn kinderen 's avonds gaan slapen, zeg ik: '___!'",
        "answer": "Welterusten"
      },
      {
        "id": "m_c24_5",
        "sentenceNl": "Als ik na het werk naar huis ga, zeg ik tegen iedereen: '___!'",
        "answer": "Tot ziens"
      }
    ],
    "distractors": [
      "Alsjeblieft",
      "Dankjewel"
    ],
    "explanationTr": "Selamlaşma ve vedalaşma: Goedemorgen (günaydın), Goedemiddag (iyi günler), Goedenavond (iyi akşamlar), Welterusten (iyi uykular), Tot ziens (hoşça kal / görüşürüz).",
    "explanationEn": "Greetings and farewells: Goedemorgen (good morning), Goedemiddag (good afternoon), Goedenavond (good evening), Welterusten (goodnight), Tot ziens (goodbye).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_conv_025",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "housing",
      "wonen",
      "matching"
    ],
    "questionNl": "Kies de juiste kamer of ruimte in het huis:",
    "instructionTr": "Evdeki odaları ve bölümleri doğru açıklamalarla eşleştirin.",
    "instructionEn": "Match the rooms and areas of the house with their descriptions.",
    "items": [
      {
        "id": "m_c25_1",
        "sentenceNl": "De ruimte waar we eten koken en afwassen is de ___.",
        "answer": "keuken"
      },
      {
        "id": "m_c25_2",
        "sentenceNl": "De kamer waar we 's avonds op de bank tv-kijken is de ___.",
        "answer": "woonkamer"
      },
      {
        "id": "m_c25_3",
        "sentenceNl": "De kamer waar het bed staat en we slapen is de ___.",
        "answer": "slaapkamer"
      },
      {
        "id": "m_c25_4",
        "sentenceNl": "De ruimte waar de douche en wastafel staan is de ___.",
        "answer": "badkamer"
      },
      {
        "id": "m_c25_5",
        "sentenceNl": "De groene buitenruimte achter het huis met gras en bloemen is de ___.",
        "answer": "tuin"
      }
    ],
    "distractors": [
      "gang",
      "balkon"
    ],
    "explanationTr": "Ev bölümleri: keuken (mutfak), woonkamer (oturma odası), slaapkamer (yatak odası), badkamer (banyo), tuin (bahçe).",
    "explanationEn": "House areas: keuken (kitchen), woonkamer (living room), slaapkamer (bedroom), badkamer (bathroom), tuin (garden).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_conv_026",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "gemeente",
      "official",
      "matching"
    ],
    "questionNl": "Kies het juiste woord bij het bezoek aan de gemeente:",
    "instructionTr": "Belediye (gemeente) işlemleri ile ilgili terimleri eşleştirin.",
    "instructionEn": "Match the municipality (gemeente) and official procedure terms.",
    "items": [
      {
        "id": "m_c26_1",
        "sentenceNl": "Voor uw reis naar het buitenland vraagt u een nieuw ___ aan.",
        "answer": "paspoort"
      },
      {
        "id": "m_c26_2",
        "sentenceNl": "Als u naar een ander adres verhuist, meldt u uw ___.",
        "answer": "verhuizing"
      },
      {
        "id": "m_c26_3",
        "sentenceNl": "Bij binnenkomst meldt u zich met uw afspraaknummer bij de ___.",
        "answer": "balie"
      },
      {
        "id": "m_c26_4",
        "sentenceNl": "Om geholpen te worden moet u vooraf digitaal een ___ maken.",
        "answer": "afspraak"
      },
      {
        "id": "m_c26_5",
        "sentenceNl": "Voor de aanvraag moet u een officieel formulier ___.",
        "answer": "invullen"
      }
    ],
    "distractors": [
      "betalen",
      "postzegel"
    ],
    "explanationTr": "Belediye terimleri: paspoort (pasaport), verhuizing (taşınma/adres değişikliği), balie (banko), afspraak (randevu), invullen (doldurmak).",
    "explanationEn": "Municipality terms: paspoort (passport), verhuizing (change of address), balie (desk/counter), afspraak (appointment), invullen (to fill in).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_027",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "weather",
      "seasons",
      "matching"
    ],
    "questionNl": "Kies het juiste weerwoord of seizoen:",
    "instructionTr": "Hava durumu ve mevsimlerle ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match the weather and seasonal terms.",
    "items": [
      {
        "id": "m_c27_1",
        "sentenceNl": "Als er veel water uit de lucht valt, neem je een paraplu mee tegen de ___.",
        "answer": "regen"
      },
      {
        "id": "m_c27_2",
        "sentenceNl": "In de zomer schijnt de ___ warm aan de hemel.",
        "answer": "zon"
      },
      {
        "id": "m_c27_3",
        "sentenceNl": "In de herfst waait er vaak een hele harde ___.",
        "answer": "wind"
      },
      {
        "id": "m_c27_4",
        "sentenceNl": "In de winter vriest het en ligt er soms witte ___.",
        "answer": "sneeuw"
      },
      {
        "id": "m_c27_5",
        "sentenceNl": "In het voorjaar (de lente) is het weer vaak aangenaam en ___.",
        "answer": "zacht"
      }
    ],
    "distractors": [
      "warmte",
      "donker"
    ],
    "explanationTr": "Hava durumu: regen (yağmur), zon (güneş), wind (rüzgar), sneeuw (kar), zacht (ılıman).",
    "explanationEn": "Weather terms: regen (rain), zon (sun), wind (wind), sneeuw (snow), zacht (mild).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_028",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "public_transport",
      "travel",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor reizen met het openbaar vervoer:",
    "instructionTr": "Toplu taşıma ve tren yolculuğu ile ilgili terimleri eşleştirin.",
    "instructionEn": "Match the public transport and train travel terms.",
    "items": [
      {
        "id": "m_c28_1",
        "sentenceNl": "De trein naar Rotterdam vertrekt vandaag vanaf ___ 4b.",
        "answer": "spoor"
      },
      {
        "id": "m_c28_2",
        "sentenceNl": "Mensen wachten op het overdekte ___ tot de trein stopt.",
        "answer": "perron"
      },
      {
        "id": "m_c28_3",
        "sentenceNl": "Voor de bus en trein check je in met je OV-___.",
        "answer": "chipkaart"
      },
      {
        "id": "m_c28_4",
        "sentenceNl": "De trein komt tien minuten later aan door een wisselstoring: er is ___.",
        "answer": "vertraging"
      },
      {
        "id": "m_c28_5",
        "sentenceNl": "U moet in Utrecht uitstappen en naar een andere trein ___.",
        "answer": "overstappen"
      }
    ],
    "distractors": [
      "halte",
      "conducteur"
    ],
    "explanationTr": "Toplu taşıma: spoor (hat/ray), perron (peron), chipkaart (ulaşım kartı), vertraging (rötar/gecikme), overstappen (aktarma yapmak).",
    "explanationEn": "Public transport: spoor (track), perron (platform), chipkaart (smart card), vertraging (delay), overstappen (to transfer).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_029",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "work",
      "sollicitatie",
      "matching"
    ],
    "questionNl": "Kies het juiste woord bij werk en solliciteren:",
    "instructionTr": "İş hayatı ve iş başvurusu (sollicitatie) ile ilgili terimleri eşleştirin.",
    "instructionEn": "Match the terms related to employment and job interviews.",
    "items": [
      {
        "id": "m_c29_1",
        "sentenceNl": "Voor de baan stuurt u een motivatiebrief en uw ___.",
        "answer": "cv"
      },
      {
        "id": "m_c29_2",
        "sentenceNl": "De werkgever nodigt u uit voor een persoonlijk ___.",
        "answer": "sollicitatiegesprek"
      },
      {
        "id": "m_c29_3",
        "sentenceNl": "De mensen met wie je samenwerkt op de afdeling zijn je ___.",
        "answer": "collega's"
      },
      {
        "id": "m_c29_4",
        "sentenceNl": "Het bedrag dat u elke maand voor uw werk ontvangt is uw ___.",
        "answer": "salaris"
      },
      {
        "id": "m_c29_5",
        "sentenceNl": "Voordat u begint, ondertekent u een officieel arbeids-___.",
        "answer": "contract"
      }
    ],
    "distractors": [
      "vacature",
      "kantoor"
    ],
    "explanationTr": "İş terimleri: cv (özgeçmiş), sollicitatiegesprek (iş mülakatı), collega's (meslektaşlar), salaris (maaş), contract (sözleşme).",
    "explanationEn": "Work terms: cv (resume), sollicitatiegesprek (job interview), collega's (colleagues), salaris (salary), contract (contract).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_conv_030",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "professions",
      "werk",
      "matching"
    ],
    "questionNl": "Kies het juiste beroep bij de omschrijving:",
    "instructionTr": "Meslek tanımları ile doğru meslek isimlerini eşleştirin.",
    "instructionEn": "Match the professions with their descriptions.",
    "items": [
      {
        "id": "m_c30_1",
        "sentenceNl": "Iemand die zieke mensen verzorgt in het ziekenhuis is een ___.",
        "answer": "verpleegkundige"
      },
      {
        "id": "m_c30_2",
        "sentenceNl": "Iemand die lesgeeft aan cursisten op een school is een ___.",
        "answer": "docent"
      },
      {
        "id": "m_c30_3",
        "sentenceNl": "Iemand die klanten helpt en spullen verkoopt in een winkel is een ___.",
        "answer": "verkoper"
      },
      {
        "id": "m_c30_4",
        "sentenceNl": "Iemand die de bus of tram bestuurt is een ___.",
        "answer": "chauffeur"
      },
      {
        "id": "m_c30_5",
        "sentenceNl": "Iemand die heerlijk brood en verse croissants bakt is een ___.",
        "answer": "bakker"
      }
    ],
    "distractors": [
      "politieagent",
      "kapper"
    ],
    "explanationTr": "Meslekler: verpleegkundige (hemşire), docent (öğretmen), verkoper (satıcı), chauffeur (şoför), bakker (fırıncı).",
    "explanationEn": "Professions: verpleegkundige (nurse), docent (teacher), verkoper (salesperson), chauffeur (driver), bakker (baker).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_adv_001",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "health",
      "ziek_melden",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor ziekmelden en contact met het werk:",
    "instructionTr": "İşe hastalık bildirimi yaparken kullanılan ifadeleri eşleştirin.",
    "instructionEn": "Match the expressions used when calling in sick at work.",
    "items": [
      {
        "id": "m_adv01_1",
        "sentenceNl": "Ik bel mijn leidinggevende om mij vandaag ziek te ___.",
        "answer": "melden"
      },
      {
        "id": "m_adv01_2",
        "sentenceNl": "Ik heb zware griep en kan vandaag helaas niet komen ___.",
        "answer": "werken"
      },
      {
        "id": "m_adv01_3",
        "sentenceNl": "De manager wenst me aan de telefoon van harte beterschap en een spoedig ___.",
        "answer": "herstel"
      },
      {
        "id": "m_adv01_4",
        "sentenceNl": "Als ik geen koorts meer heb, neem ik weer contact met u ___.",
        "answer": "op"
      },
      {
        "id": "m_adv01_5",
        "sentenceNl": "Mijn collega neemt tijdens mijn afwezigheid de belangrijkste taken ___.",
        "answer": "over"
      }
    ],
    "distractors": [
      "vragen",
      "bellen"
    ],
    "explanationTr": "İşe hastalık bildirme: ziek melden (hastalık bildirmek), werken (çalışmak), herstel (iyileşme), contact opnemen (iletişime geçmek), overnemen (devralmak).",
    "explanationEn": "Calling in sick: ziek melden (call in sick), werken (work), herstel (recovery), contact opnemen (get in touch), overnemen (take over).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_002",
    "type": "matching",
    "tags": [
      "summary_ch8",
      "wonen",
      "buren",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor contact met de buren in de flat:",
    "instructionTr": "Apartmanda komşuluk ilişkileri ve kurallar ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match words related to neighbor relations and apartment living.",
    "items": [
      {
        "id": "m_adv02_1",
        "sentenceNl": "Als u een pakketje voor de buren aanneemt, bewaart u het in de ___.",
        "answer": "gang"
      },
      {
        "id": "m_adv02_2",
        "sentenceNl": "In ons appartementencomplex mag je na 22:00 uur geen harde ___ maken.",
        "answer": "muziek"
      },
      {
        "id": "m_adv02_3",
        "sentenceNl": "We organiseren zaterdag een straatfeest om de nieuwe buren te ___.",
        "answer": "ontmoeten"
      },
      {
        "id": "m_adv02_4",
        "sentenceNl": "De verhuurder vraagt om de gemeenschappelijke hal altijd netjes en schoon te ___.",
        "answer": "houden"
      },
      {
        "id": "m_adv02_5",
        "sentenceNl": "Iedere maand betaal ik op tijd de huur en de bijkomende service-___.",
        "answer": "kosten"
      }
    ],
    "distractors": [
      "tuin",
      "bellen"
    ],
    "explanationTr": "Komşuluk ve apartman: gang (koridor), muziek (müzik), ontmoeten (tanışmak/buluşmak), houden (tutmak), kosten (masraflar/aidat).",
    "explanationEn": "Apartment living: gang (hallway), muziek (music), ontmoeten (meet), houden (keep), kosten (costs/fees).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_adv_003",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "school",
      "onderwijs",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het tienminutengesprek op school:",
    "instructionTr": "Okulda öğretmenle görüşme (tienminutengesprek) terimlerini eşleştirin.",
    "instructionEn": "Match terms used during parent-teacher meetings at school.",
    "items": [
      {
        "id": "m_adv03_1",
        "sentenceNl": "De ouders hebben vanavond een kort gesprek met de ___ van hun kind.",
        "answer": "leraar"
      },
      {
        "id": "m_adv03_2",
        "sentenceNl": "De leerkracht vertelt trots over de goede resultaten op het ___.",
        "answer": "rapport"
      },
      {
        "id": "m_adv03_3",
        "sentenceNl": "De leerlingen oefenen elke dag intensief met lezen en ___.",
        "answer": "schrijven"
      },
      {
        "id": "m_adv03_4",
        "sentenceNl": "Tussen de middag eten de kinderen gezellig een boterham in de ___.",
        "answer": "pauze"
      },
      {
        "id": "m_adv03_5",
        "sentenceNl": "Als een kind ziek is, moeten de ouders de school voor half negen ___.",
        "answer": "bellen"
      }
    ],
    "distractors": [
      "leren",
      "boeken"
    ],
    "explanationTr": "Okul terimleri: leraar (öğretmen), rapport (karne), schrijven (yazmak), pauze (teneffüs), bellen (aramak).",
    "explanationEn": "School terms: leraar (teacher), rapport (report card), schrijven (writing), pauze (break), bellen (to call).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_004",
    "type": "matching",
    "tags": [
      "summary_ch14",
      "station",
      "trein",
      "matching"
    ],
    "questionNl": "Kies het juiste reiswoord bij vertraging op het station:",
    "instructionTr": "İstasyonda tren gecikmesi ve anonslarla ilgili terimleri eşleştirin.",
    "instructionEn": "Match railway announcement and travel disruption terms.",
    "items": [
      {
        "id": "m_adv04_1",
        "sentenceNl": "De omroeper meldt: 'Beste reizigers, de intercity heeft vijftien minuten ___.'",
        "answer": "vertraging"
      },
      {
        "id": "m_adv04_2",
        "sentenceNl": "Wegens werkzaamheden aan het spoor rijden er vandaag snelbussen in plaats van ___.",
        "answer": "treinen"
      },
      {
        "id": "m_adv04_3",
        "sentenceNl": "Vergeet niet om bij het verlaten van het perron direct uit te ___.",
        "answer": "checken"
      },
      {
        "id": "m_adv04_4",
        "sentenceNl": "Op het grote gele informatiebord zoekt de reiziger naar de juiste ___.",
        "answer": "vertrektijd"
      },
      {
        "id": "m_adv04_5",
        "sentenceNl": "Als u hulp nodig heeft bij het instappen, meldt u zich bij de NS-___.",
        "answer": "balie"
      }
    ],
    "distractors": [
      "halte",
      "spoor"
    ],
    "explanationTr": "Tren istasyonu terimleri: vertraging (gecikme), treinen (trenler), uitchecken (çıkış yapmak), vertrektijd (kalkış saati), balie (danışma bankosu).",
    "explanationEn": "Railway terms: vertraging (delay), treinen (trains), uitchecken (check out), vertrektijd (departure time), balie (service counter).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_005",
    "type": "matching",
    "tags": [
      "summary_ch7",
      "winkel",
      "ruilen",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor kleding ruilen in de winkel:",
    "instructionTr": "Mağazada kıyafet değiştirme (ruilen) ve fiş ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match terms for returning or exchanging clothing in a store.",
    "items": [
      {
        "id": "m_adv05_1",
        "sentenceNl": "Deze trui is helaas een maatje te klein, mag ik hem ___ voor een grotere?",
        "answer": "ruilen"
      },
      {
        "id": "m_adv05_2",
        "sentenceNl": "Om uw geld terug te krijgen, moet u altijd de originele kassa-___ laten zien.",
        "answer": "bon"
      },
      {
        "id": "m_adv05_3",
        "sentenceNl": "De pashokjes zijn achter in de winkel om de kleding eerst te ___.",
        "answer": "passen"
      },
      {
        "id": "m_adv05_4",
        "sentenceNl": "In de uitverkoop krijgt u op alle winterjassen dertig procent ___.",
        "answer": "korting"
      },
      {
        "id": "m_adv05_5",
        "sentenceNl": "Kan ik het bedrag pinnen of moet ik contant aan de kassa ___?",
        "answer": "betalen"
      }
    ],
    "distractors": [
      "kopen",
      "verkopen"
    ],
    "explanationTr": "Alışveriş terimleri: ruilen (değiştirmek), bon (fiş), passen (denemek), korting (indirim), betalen (ödemek).",
    "explanationEn": "Store terms: ruilen (exchange), bon (receipt), passen (try on), korting (discount), betalen (pay).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_adv_006",
    "type": "matching",
    "tags": [
      "summary_ch15",
      "werk",
      "contract",
      "matching"
    ],
    "questionNl": "Kies het juiste arbeidsvoorwaarden-woord op het werk:",
    "instructionTr": "İş sözleşmesi ve çalışma koşulları terimlerini eşleştirin.",
    "instructionEn": "Match terms related to employment conditions and job contracts.",
    "items": [
      {
        "id": "m_adv06_1",
        "sentenceNl": "Volgens mijn contract werk ik 36 uur per week: dat is een fulltime ___.",
        "answer": "baan"
      },
      {
        "id": "m_adv06_2",
        "sentenceNl": "Werknemers hebben in Nederland elk jaar recht op betaalde vakantie-___.",
        "answer": "dagen"
      },
      {
        "id": "m_adv06_3",
        "sentenceNl": "Aan het einde van de maand ontvangt u een overzicht: de loon-___.",
        "answer": "strook"
      },
      {
        "id": "m_adv06_4",
        "sentenceNl": "Als u langer werkt dan de normale uren, ontvangt u een toeslag voor ___.",
        "answer": "overwerk"
      },
      {
        "id": "m_adv06_5",
        "sentenceNl": "Beide partijen zetten aan het einde hun officiële handtekening onder het ___.",
        "answer": "contract"
      }
    ],
    "distractors": [
      "geld",
      "gesprek"
    ],
    "explanationTr": "İş terimleri: baan (iş), vakantiedagen (tatil günleri), loonstrook (maaş bordrosu), overwerk (fazla mesai), contract (sözleşme).",
    "explanationEn": "Employment terms: baan (job), vakantiedagen (vacation days), loonstrook (pay slip), overwerk (overtime), contract (contract).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_007",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "post",
      "pakket",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor post en pakketbezorging:",
    "instructionTr": "Posta ve kargo teslimatı ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match terms for post and parcel delivery.",
    "items": [
      {
        "id": "m_adv07_1",
        "sentenceNl": "Omdat u niet thuis was, ligt uw pakket klaar bij het afhaal-___.",
        "answer": "punt"
      },
      {
        "id": "m_adv07_2",
        "sentenceNl": "Om een gewone brief te versturen, plakt u rechtsboven een geldige ___.",
        "answer": "postzegel"
      },
      {
        "id": "m_adv07_3",
        "sentenceNl": "De postbode stopt de brieven vanmiddag door de opening van de ___.",
        "answer": "brievenbus"
      },
      {
        "id": "m_adv07_4",
        "sentenceNl": "Voor het ontvangen van een aangetekende brief moet u uw handtekening ___.",
        "answer": "zetten"
      },
      {
        "id": "m_adv07_5",
        "sentenceNl": "Via de track-en-trace code kunt u online de status van uw bezorging ___.",
        "answer": "volgen"
      }
    ],
    "distractors": [
      "schrijven",
      "adres"
    ],
    "explanationTr": "Posta terimleri: afhaalpunt (teslim alma noktası), postzegel (posta pulu), brievenbus (posta kutusu), zetten (imza atmak), volgen (takip etmek).",
    "explanationEn": "Postal terms: afhaalpunt (pickup point), postzegel (stamp), brievenbus (mailbox), zetten (sign), volgen (track).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_008",
    "type": "matching",
    "tags": [
      "summary_ch13",
      "vrijwilligerswerk",
      "maatschappij",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor meedoen in de samenleving (participatie):",
    "instructionTr": "Topluma katılım ve gönüllü çalışmalar ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match terms about participating in Dutch society and volunteering.",
    "items": [
      {
        "id": "m_adv08_1",
        "sentenceNl": "Veel mensen helpen in het buurthuis zonder betaling: zij doen ___.",
        "answer": "vrijwilligerswerk"
      },
      {
        "id": "m_adv08_2",
        "sentenceNl": "Om de taal sneller te leren, praat ik wekelijks met een Nederlandse taal-___.",
        "answer": "maatje"
      },
      {
        "id": "m_adv08_3",
        "sentenceNl": "In de bibliotheek kun je gratis kranten lezen en boeken ___.",
        "answer": "lenen"
      },
      {
        "id": "m_adv08_4",
        "sentenceNl": "Inburgeraars leren over de Nederlandse normen, waarden en de ___.",
        "answer": "cultuur"
      },
      {
        "id": "m_adv08_5",
        "sentenceNl": "Bij de sportvereniging schrijf ik me in als actief nieuw ___.",
        "answer": "lid"
      }
    ],
    "distractors": [
      "cursus",
      "geld"
    ],
    "explanationTr": "Topluma katılım: vrijwilligerswerk (gönüllü iş), taalmaatje (dil koçu/arkadaşı), lenen (ödünç almak), cultuur (kültür), lid (üye).",
    "explanationEn": "Societal participation: vrijwilligerswerk (volunteer work), taalmaatje (language buddy), lenen (borrow), cultuur (culture), lid (member).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_009",
    "type": "matching",
    "tags": [
      "summary_ch4",
      "afspraak",
      "agenda",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor het plannen van een afspraak:",
    "instructionTr": "Ajanda ve randevu planlama kalıplarını eşleştirin.",
    "instructionEn": "Match terms for scheduling and managing appointments.",
    "items": [
      {
        "id": "m_adv09_1",
        "sentenceNl": "Heb je tijd als we elkaar vrijdagmiddag ___?",
        "answer": "ontmoeten"
      },
      {
        "id": "m_adv09_2",
        "sentenceNl": "Ik moet de afspraak helaas verzetten omdat ik ziek ___.",
        "answer": "ben"
      },
      {
        "id": "m_adv09_3",
        "sentenceNl": "Zullen we de datum meteen opschrijven in onze ___?",
        "answer": "agenda"
      },
      {
        "id": "m_adv09_4",
        "sentenceNl": "Komt donderdagochtend om tien uur jou goed ___?",
        "answer": "uit"
      },
      {
        "id": "m_adv09_5",
        "sentenceNl": "We spreken af voor de ingang van het centraal ___.",
        "answer": "station"
      }
    ],
    "distractors": [
      "tijd",
      "maken"
    ],
    "explanationTr": "Randevu kalıpları: ontmoeten (buluşmak), ben (ziek ben - hastayım), agenda (ajanda), uit (goed uitkomen - uygun olmak), station (istasyon).",
    "explanationEn": "Appointment terms: ontmoeten (meet), ben (am sick), agenda (calendar), uit (suit you), station (station).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_adv_010",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "apotheek",
      "medicatie",
      "matching"
    ],
    "questionNl": "Kies het juiste woord bij het bezoek aan de apotheek:",
    "instructionTr": "Eczaneden ilaç alma ve kullanım talimatları ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match terms used at the pharmacy and for medication instructions.",
    "items": [
      {
        "id": "m_adv10_1",
        "sentenceNl": "De apotheker vraagt: 'Heeft u van de arts een officieel ___ meegekregen?'",
        "answer": "recept"
      },
      {
        "id": "m_adv10_2",
        "sentenceNl": "U moet deze tabletten driemaal daags na de maaltijd met water ___.",
        "answer": "innemen"
      },
      {
        "id": "m_adv10_3",
        "sentenceNl": "Lees vóór gebruik altijd aandachtig de bijgevoegde patiënten-___.",
        "answer": "bijsluiter"
      },
      {
        "id": "m_adv10_4",
        "sentenceNl": "Dit geneesmiddel kan slaperigheid veroorzaken als mogelijke bij-___.",
        "answer": "werking"
      },
      {
        "id": "m_adv10_5",
        "sentenceNl": "Tegen de acute pijn kunt u paracetamol bij de drogist zonder recept ___.",
        "answer": "kopen"
      }
    ],
    "distractors": [
      "arts",
      "drinken"
    ],
    "explanationTr": "Eczane terimleri: recept (reçete), innemen (içmek/yutmak), bijsluiter (prospektüs), bijwerking (yan etki), kopen (satın almak).",
    "explanationEn": "Pharmacy terms: recept (prescription), innemen (take pills), bijsluiter (leaflet), bijwerking (side effect), kopen (buy).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_011",
    "type": "matching",
    "tags": [
      "summary_ch12",
      "social",
      "uitnodiging",
      "matching"
    ],
    "questionNl": "Kies de juiste reactie op een uitnodiging:",
    "instructionTr": "Davetlere olumlu veya olumsuz yanıt verme kalıplarını eşleştirin.",
    "instructionEn": "Match appropriate responses to social invitations.",
    "items": [
      {
        "id": "m_adv11_1",
        "sentenceNl": "Wat leuk dat je jarig bent! Ik kom heel graag naar je ___.",
        "answer": "feestje"
      },
      {
        "id": "m_adv11_2",
        "sentenceNl": "Bedankt voor de uitnodiging, maar ik kan helaas niet: ik heb al een andere ___.",
        "answer": "afspraak"
      },
      {
        "id": "m_adv11_3",
        "sentenceNl": "Gefeliciteerd met je nieuwe woning en veel succes met de ___!",
        "answer": "verhuizing"
      },
      {
        "id": "m_adv11_4",
        "sentenceNl": "Zullen we samen een klein cadeautje kopen voor de gast-___?",
        "answer": "vrouw"
      },
      {
        "id": "m_adv11_5",
        "sentenceNl": "Hartelijk dank voor de gastvrijheid en de gezellige ___ bij jullie thuis!",
        "answer": "avond"
      }
    ],
    "distractors": [
      "dag",
      "komen"
    ],
    "explanationTr": "Davet kalıpları: feestje (parti), afspraak (randevu/plan), verhuizing (taşınma), gastvrouw (ev sahibesi), avond (akşam).",
    "explanationEn": "Invitation responses: feestje (party), afspraak (appointment), verhuizing (move), gastvrouw (hostess), avond (evening).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_012",
    "type": "matching",
    "tags": [
      "summary_ch9",
      "bank",
      "betalen",
      "matching"
    ],
    "questionNl": "Kies het juiste bank- en betaalwoord:",
    "instructionTr": "Banka, ödeme ve para işlemleri ile ilgili terimleri eşleştirin.",
    "instructionEn": "Match banking and payment transaction terms.",
    "items": [
      {
        "id": "m_adv12_1",
        "sentenceNl": "Om geld uit de geldautomaat te halen, toetst u uw geheime pin-___ in.",
        "answer": "code"
      },
      {
        "id": "m_adv12_2",
        "sentenceNl": "In Nederland betalen de meeste mensen contactloos met hun bank-___.",
        "answer": "pas"
      },
      {
        "id": "m_adv12_3",
        "sentenceNl": "U kunt het openstaande bedrag eenvoudig via internetbankieren over-___.",
        "answer": "maken"
      },
      {
        "id": "m_adv12_4",
        "sentenceNl": "Op uw maandelijkse bankafschrift controleert u uw huidige saldo en ___.",
        "answer": "uitgaven"
      },
      {
        "id": "m_adv12_5",
        "sentenceNl": "Heeft u van deze aankoop ook het officiële bewijs van ___ bewaard?",
        "answer": "betaling"
      }
    ],
    "distractors": [
      "rekening",
      "geld"
    ],
    "explanationTr": "Banka ve ödeme terimleri: pincode (şifre), bankpas (banka kartı), overmaken (havale/transfer etmek), uitgaven (harcamalar), betaling (ödeme kanıtı).",
    "explanationEn": "Banking terms: pincode (PIN), bankpas (debit card), overmaken (transfer), uitgaven (expenses), betaling (proof of payment).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_013",
    "type": "matching",
    "tags": [
      "summary_ch16",
      "vrije_tijd",
      "hobby",
      "matching"
    ],
    "questionNl": "Kies het juiste woord voor vrije tijd en sport:",
    "instructionTr": "Boş zaman, hobiler ve spor aktiviteleri ile ilgili kelimeleri eşleştirin.",
    "instructionEn": "Match terms for leisure time, hobbies, and sports activities.",
    "items": [
      {
        "id": "m_adv13_1",
        "sentenceNl": "In het weekend ga ik graag met vrienden hardlopen in het ___.",
        "answer": "park"
      },
      {
        "id": "m_adv13_2",
        "sentenceNl": "Elke woensdagavond speel ik ontspannen piano en luister naar klassieke ___.",
        "answer": "muziek"
      },
      {
        "id": "m_adv13_3",
        "sentenceNl": "Om fit te blijven heeft Lisa zich ingeschreven bij de plaatselijke sport-___.",
        "answer": "school"
      },
      {
        "id": "m_adv13_4",
        "sentenceNl": "Op zondagmiddag maken we een lange ontspannende fietstocht door de ___.",
        "answer": "natuur"
      },
      {
        "id": "m_adv13_5",
        "sentenceNl": "In de bibliotheek leent hij elke maand drie spannende Nederlandse ___.",
        "answer": "boeken"
      }
    ],
    "distractors": [
      "zwembad",
      "stad"
    ],
    "explanationTr": "Hobiler ve spor: park (park), muziek (müzik), sportschool (spor salonu), natuur (doğa), boeken (kitaplar).",
    "explanationEn": "Leisure terms: park (park), muziek (music), sportschool (gym), natuur (nature), boeken (books).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_adv_014",
    "type": "matching",
    "tags": [
      "summary_ch10",
      "communicatie",
      "babbel",
      "matching"
    ],
    "questionNl": "Kies de passende reactie in een informeel praatje (small talk):",
    "instructionTr": "Günlük informal sohbetlerde (small talk) uygun karşılıkları eşleştirin.",
    "instructionEn": "Match the natural responses in everyday small talk.",
    "items": [
      {
        "id": "m_adv14_1",
        "sentenceNl": "Wat een heerlijk zonnig weer vandaag, vind je ook niet? -> 'Ja, heerlijk, geniet er ___!'",
        "answer": "van"
      },
      {
        "id": "m_adv14_2",
        "sentenceNl": "Hoe was jouw weekend in Amsterdam? -> 'Erg gezellig, we hebben het heel leuk ___!'",
        "answer": "gehad"
      },
      {
        "id": "m_adv14_3",
        "sentenceNl": "Veel succes morgen met je rijexamen! -> 'Dank je wel, ik hoop dat ik zal ___!'",
        "answer": "slagen"
      },
      {
        "id": "m_adv14_4",
        "sentenceNl": "Prettig weekend alvast en tot volgende week maandag! -> 'Jij ook, rust lekker ___!'",
        "answer": "uit"
      },
      {
        "id": "m_adv14_5",
        "sentenceNl": "Pardon, mag ik u iets vragen over de bushalte? -> 'Natuurlijk, zeg het ___!'",
        "answer": "maar"
      }
    ],
    "distractors": [
      "goed",
      "wel"
    ],
    "explanationTr": "Small talk kalıpları: geniet ervan (tadını çıkar), leuk gehad (güzel geçti), slagen (başarmak/geçmek), uitrusten (dinlenmek), zeg het maar (buyrun söyleyin).",
    "explanationEn": "Small talk responses: van (enjoy it), gehad (had a good time), slagen (to pass), uit (rest well), maar (go ahead/tell me).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_adv_015",
    "type": "matching",
    "tags": [
      "summary_ch5",
      "markt",
      "boodschappen",
      "matching"
    ],
    "questionNl": "Kies de juiste uitdrukking op de wekelijkse markt:",
    "instructionTr": "Haftalık pazarda (op de markt) alışveriş yaparken kullanılan ifadeleri eşleştirin.",
    "instructionEn": "Match expressions used when shopping at the weekly open-air market.",
    "items": [
      {
        "id": "m_adv15_1",
        "sentenceNl": "De marktkoopman roept vrolijk: 'Wie kan ik als volgende ___?'",
        "answer": "helpen"
      },
      {
        "id": "m_adv15_2",
        "sentenceNl": "Mag ik van u een pond verse aardbeien en een kilo zoete ___?",
        "answer": "appels"
      },
      {
        "id": "m_adv15_3",
        "sentenceNl": "Anders nog iets, mevrouw? -> 'Nee dank u wel, dat was het ___.'",
        "answer": "zo"
      },
      {
        "id": "m_adv15_4",
        "sentenceNl": "Wilt u er een stevig plastic tasje omheen? -> 'Nee, ik heb zelf een stoffen tasje ___.'",
        "answer": "bij me"
      },
      {
        "id": "m_adv15_5",
        "sentenceNl": "Dat is samen vier euro vijftig. Alstublieft en tot de volgende ___!",
        "answer": "keer"
      }
    ],
    "distractors": [
      "keuze",
      "markt"
    ],
    "explanationTr": "Pazar alışverişi: helpen (yardımcı olmak), appels (elmalar), zo (hepsi bu kadar), bij me (yanımda var), keer (tot de volgende keer - haftaya görüşürüz).",
    "explanationEn": "Market shopping: helpen (to help), appels (apples), zo (that is all), bij me (with me), keer (until next time).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_adv_016",
    "type": "matching",
    "tags": [
      "summary_ch3",
      "drankjes",
      "horeca",
      "matching"
    ],
    "questionNl": "Kies het juiste drankje bij de bestelling:",
    "instructionTr": "İçecek siparişlerinde kullanılan kelimeleri doğru tanımlarla eşleştirin.",
    "instructionEn": "Match beverage orders with their descriptions.",
    "items": [
      {
        "id": "m_adv16_1",
        "sentenceNl": "Een warme drank gemaakt van gemalen bonen en heet water is ___.",
        "answer": "koffie"
      },
      {
        "id": "m_adv16_2",
        "sentenceNl": "Een warme drank getrokken van gedroogde blaadjes of munt en kamille is ___.",
        "answer": "thee"
      },
      {
        "id": "m_adv16_3",
        "sentenceNl": "Koude drank van vers geperste oranje vruchten is sinaasappel-___.",
        "answer": "sap"
      },
      {
        "id": "m_adv16_4",
        "sentenceNl": "Witte zuiveldrank die rijk is aan calcium en vaak bij de lunch gedronken wordt: ___.",
        "answer": "melk"
      },
      {
        "id": "m_adv16_5",
        "sentenceNl": "Een traditioneel koud Nederlands alcoholisch tapdrankje van gerst en hop: ___.",
        "answer": "bier"
      }
    ],
    "distractors": [
      "wijn",
      "water"
    ],
    "explanationTr": "İçecekler: koffie (kahve), thee (çay), sap (meyve suyu), melk (süt), bier (bira).",
    "explanationEn": "Beverages: koffie (coffee), thee (tea), sap (juice), melk (milk), bier (beer).",
    "difficulty": 2,
    "quality": 1
  },
  {
    "id": "q_match_adv_017",
    "type": "matching",
    "tags": [
      "summary_ch17",
      "emoties",
      "gevoelens",
      "matching"
    ],
    "questionNl": "Kies de juiste gemoedstoestand (emotie / gevoel):",
    "instructionTr": "Duygu durumları ve hisleri doğru bağlamlarla eşleştirin.",
    "instructionEn": "Match emotional states and feelings with the correct contexts.",
    "items": [
      {
        "id": "m_adv17_1",
        "sentenceNl": "Na een nacht van slechts vier uur slaap voel ik me overdag erg ___.",
        "answer": "moe"
      },
      {
        "id": "m_adv17_2",
        "sentenceNl": "Omdat hij het moeilijke examen heeft gehaald, is Ali ontzettend ___.",
        "answer": "blij"
      },
      {
        "id": "m_adv17_3",
        "sentenceNl": "Als ik alleen in het donker over straat loop, voel ik me soms een beetje ___.",
        "answer": "bang"
      },
      {
        "id": "m_adv17_4",
        "sentenceNl": "Omdat de trein alweer geannuleerd is, reageert de reiziger behoorlijk ___.",
        "answer": "boos"
      },
      {
        "id": "m_adv17_5",
        "sentenceNl": "Als je vriend verhuist naar een ander land, voel je je vanbinnen een beetje ___.",
        "answer": "verdrietig"
      }
    ],
    "distractors": [
      "ziek",
      "fit"
    ],
    "explanationTr": "Duygular: moe (yorgun), blij (mutlu/sevinçli), bang (korkmuş), boos (kızgın), verdrietig (üzgün).",
    "explanationEn": "Emotions: moe (tired), blij (happy), bang (scared), boos (angry), verdrietig (sad).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_adv_018",
    "type": "matching",
    "tags": [
      "summary_ch18",
      "verkeer",
      "fietsen",
      "matching"
    ],
    "questionNl": "Kies het juiste verkeerswoord voor veilig fietsen in Nederland:",
    "instructionTr": "Hollanda'da güvenli bisiklet kullanımı ve trafik kurallarını eşleştirin.",
    "instructionEn": "Match terms for safe cycling and traffic rules in the Netherlands.",
    "items": [
      {
        "id": "m_adv18_1",
        "sentenceNl": "In het donker moet je fiets voorzien zijn van een goed werkend voor- en achter-___.",
        "answer": "licht"
      },
      {
        "id": "m_adv18_2",
        "sentenceNl": "Fietsers rijden in Nederland op het speciale roodgekleurde ___.",
        "answer": "fietspad"
      },
      {
        "id": "m_adv18_3",
        "sentenceNl": "Voordat je naar links of rechts afslaat, steek je altijd duidelijk je ___ uit.",
        "answer": "hand"
      },
      {
        "id": "m_adv18_4",
        "sentenceNl": "Om diefstal te voorkomen, zet je je fiets vast met een stevig ketting-___.",
        "answer": "slot"
      },
      {
        "id": "m_adv18_5",
        "sentenceNl": "Als een voetganger oversteekt bij het zebrapad, moet de fietser altijd ___.",
        "answer": "stoppen"
      }
    ],
    "distractors": [
      "rem",
      "helm"
    ],
    "explanationTr": "Bisiklet ve trafik: licht (far/ışık), fietspad (bisiklet yolu), hand (el uzatmak), slot (kilit), stoppen (durmak).",
    "explanationEn": "Cycling safety: licht (light), fietspad (bike lane), hand (signal by hand), slot (lock), stoppen (to stop).",
    "difficulty": 5,
    "quality": 2
  },
  {
    "id": "q_match_adv_019",
    "type": "matching",
    "tags": [
      "summary_ch6",
      "mening",
      "smaak",
      "matching"
    ],
    "questionNl": "Kies de juiste uitdrukking om over eten en smaak te praten:",
    "instructionTr": "Yemeklerin tadı ve beğenisi hakkında konuşurken kullanılan ifadeleri eşleştirin.",
    "instructionEn": "Match expressions used to describe food quality and taste.",
    "items": [
      {
        "id": "m_adv19_1",
        "sentenceNl": "Het eten smaakt uitstekend! Wat is dit een ontzettend ___ gerecht!",
        "answer": "heerlijk"
      },
      {
        "id": "m_adv19_2",
        "sentenceNl": "Er zit veel suiker in het dessert, het smaakt behoorlijk ___.",
        "answer": "zoet"
      },
      {
        "id": "m_adv19_3",
        "sentenceNl": "Ik krijg veel dorst van deze chips en soep: het smaakt veel te ___.",
        "answer": "zout"
      },
      {
        "id": "m_adv19_4",
        "sentenceNl": "De groenten zijn net geoogst van het land, ze smaken heerlijk ___.",
        "answer": "vers"
      },
      {
        "id": "m_adv19_5",
        "sentenceNl": "Ik wens jullie een lekkere maaltijd: ___!",
        "answer": "eet smakelijk"
      }
    ],
    "distractors": [
      "heet",
      "bitter"
    ],
    "explanationTr": "Tat ve lezzet ifadeleri: heerlijk (lezzetli), zoet (tatlı), zout (tuzlu), vers (taze), eet smakelijk (afiyet olsun).",
    "explanationEn": "Taste terms: heerlijk (delicious), zoet (sweet), zout (salty), vers (fresh), eet smakelijk (enjoy your meal).",
    "difficulty": 3,
    "quality": 2
  },
  {
    "id": "q_match_adv_020",
    "type": "matching",
    "tags": [
      "summary_ch1",
      "kennismaking",
      "afkomst",
      "matching"
    ],
    "questionNl": "Kies het juiste land, de taal of de nationaliteit:",
    "instructionTr": "Ülke, dil ve milliyet eşleştirmelerini doğru tamamlayın.",
    "instructionEn": "Match countries, languages, and nationalities.",
    "items": [
      {
        "id": "m_adv20_1",
        "sentenceNl": "Ali is geboren in Ankara, zijn vaderland is ___.",
        "answer": "Turkije"
      },
      {
        "id": "m_adv20_2",
        "sentenceNl": "Sanne woont al haar hele leven in Nederland, haar moedertaal is ___.",
        "answer": "Nederlands"
      },
      {
        "id": "m_adv20_3",
        "sentenceNl": "Maria komt uit Madrid, zij heeft de Spaanse ___.",
        "answer": "nationaliteit"
      },
      {
        "id": "m_adv20_4",
        "sentenceNl": "Jean komt uit Frankrijk, hij spreekt vloeiend ___.",
        "answer": "Frans"
      },
      {
        "id": "m_adv20_5",
        "sentenceNl": "Inburgeraars leren Nederlands om goed te communiceren in hun nieuwe ___.",
        "answer": "woonplaats"
      }
    ],
    "distractors": [
      "Engeland",
      "België"
    ],
    "explanationTr": "Köken ve dil: Turkije (Türkiye), Nederlands (Hollandaca), nationaliteit (milliyet), Frans (Fransızca), woonplaats (ikamet edilen yer).",
    "explanationEn": "Origins & languages: Turkije (Turkey), Nederlands (Dutch), nationaliteit (nationality), Frans (French), woonplaats (residence).",
    "difficulty": 1,
    "quality": 2
  },
  {
    "id": "q_match_r3_001",
    "type": "matching",
    "tags": [
      "matching",
      "lezen",
      "boodschappen"
    ],
    "skill": "lezen",
    "image": "/images/quiz/match_supermarkt_bon.svg",
    "imageAlt": "Een kassabon van een Nederlandse supermarkt met producten, prijzen en betaalgegevens.",
    "imageCaptionTr": "Süpermarket fişi — boşlukları fişteki bilgilere göre doldurun.",
    "imageCaptionEn": "Supermarket receipt — complete the blanks using the receipt.",
    "questionNl": "Bekijk de kassabon en maak de vijf zinnen compleet:",
    "instructionTr": "Süpermarket fişini inceleyin ve cümlelerdeki boşlukları doğru kelimelerle eşleştirin.",
    "instructionEn": "Look at the supermarket receipt and match the blanks with the correct words or amounts.",
    "items": [
      {
        "id": "m_r3_001_1",
        "sentenceNl": "Volgens de kassabon kost één volkorenbrood € ___.",
        "answer": "2,15"
      },
      {
        "id": "m_r3_001_2",
        "sentenceNl": "Het duurste product op de kassabon is ___.",
        "answer": "kaas"
      },
      {
        "id": "m_r3_001_3",
        "sentenceNl": "De klant heeft de boodschappen betaald met de ___.",
        "answer": "pinpas"
      },
      {
        "id": "m_r3_001_4",
        "sentenceNl": "Het totaalbedrag op de kassabon is € ___.",
        "answer": "12,00"
      },
      {
        "id": "m_r3_001_5",
        "sentenceNl": "Met de kassabon mag je een product binnen ___ dagen ruilen.",
        "answer": "zeven"
      }
    ],
    "distractors": [
      "creditcard",
      "2,95",
      "melk",
      "veertien",
      "14,50"
    ],
    "explanationTr": "Fişte tam buğday ekmeği (volkorenbrood) € 2,15, en pahalı ürün peynir (kaas: € 4,50; melk değil), ödeme yöntemi banka kartı (pinpas; creditcard değil), toplam tutar € 12,00 ve değişim süresi 7 (zeven; veertien değil) gündür (€ 2,95 elmaların fiyatıdır).",
    "explanationEn": "On the receipt, wholewheat bread costs € 2,15, the most expensive item is 'kaas' (cheese € 4,50, not melk), payment was by 'pinpas' (debit card, not creditcard), the total is € 12,00 (not 14,50), and items can be exchanged within 'zeven' (7, not veertien) days (€ 2,95 is apples).",
    "difficulty": 1,
    "quality": 3
  },
  {
    "id": "q_match_r3_002",
    "type": "matching",
    "tags": [
      "matching",
      "spreken",
      "gesprekken"
    ],
    "skill": "spreken",
    "questionNl": "Kies de juiste reactie voor elk alledaags gesprek:",
    "instructionTr": "Günlük konuşma durumlarına en uygun cevabı seçerek boşlukları tamamlayın.",
    "instructionEn": "Choose the most natural spoken response for each everyday dialogue.",
    "items": [
      {
        "id": "m_r3_002_1",
        "sentenceNl": "Medewerker: 'Wilt u melk en suiker in uw koffie?' Klant: '___, ik drink hem graag zwart.'",
        "answer": "Nee, dank u"
      },
      {
        "id": "m_r3_002_2",
        "sentenceNl": "Vriend: 'Veel succes met je rijexamen vandaag!' Jij: '___, ik ben een beetje zenuwachtig.'",
        "answer": "Dank je wel"
      },
      {
        "id": "m_r3_002_3",
        "sentenceNl": "Buurman: 'Hoe laat gaat de laatste trein naar Utrecht?' Jij: '___, ik reis bijna nooit met de trein.'",
        "answer": "Sorry, dat weet ik niet"
      },
      {
        "id": "m_r3_002_4",
        "sentenceNl": "Collega: 'Eet smakelijk tijdens de pauze!' Jij: 'Dank je, ___!'",
        "answer": "jij ook"
      },
      {
        "id": "m_r3_002_5",
        "sentenceNl": "Vriendin: 'Zullen we zaterdagmiddag samen gaan fietsen?' Jij: '___! Hoe laat spreken we af?'",
        "answer": "Goed idee"
      }
    ],
    "distractors": [
      "Gefeliciteerd",
      "Beterschap"
    ],
    "explanationTr": "Süt ve şeker istemezken 'Nee, dank u', başarı dileğine 'Dank je wel', bilmediğimiz soruda 'Sorry, dat weet ik niet', 'Dank je' sonrası dileği iade ederken 'jij ook', daveti kabul ederken 'Goed idee' kullanılır.",
    "explanationEn": "Use 'Nee, dank u' to politely decline, 'Dank je wel' to thank for good wishes, 'Sorry, dat weet ik niet' when unsure, 'jij ook' to return a wish after 'Dank je', and 'Goed idee' to accept an invitation.",
    "difficulty": 2,
    "quality": 3
  },
  {
    "id": "q_match_r3_003",
    "type": "matching",
    "tags": [
      "matching",
      "knm",
      "huisarts",
      "gezondheid"
    ],
    "skill": "knm",
    "image": "/images/quiz/match_huisarts_brief.svg",
    "imageAlt": "Een afsprakenkaart en recept van een Nederlandse huisartsenpraktijk.",
    "imageCaptionTr": "Aile hekimi randevu kartı ve reçete — bilgileri okuyarak cümleleri tamamlayın.",
    "imageCaptionEn": "GP appointment card and prescription — read the card to complete the sentences.",
    "questionNl": "Lees de afsprakenkaart van de huisarts en vul de zinnen aan:",
    "instructionTr": "Aile hekimi randevu kartını ve reçeteyi okuyarak cümlelerdeki boşlukları tamamlayın.",
    "instructionEn": "Read the GP appointment card and prescription to fill in the blanks.",
    "items": [
      {
        "id": "m_r3_003_1",
        "sentenceNl": "Fatima heeft haar afspraak bij de huisarts op woensdag ___.",
        "answer": "20 mei"
      },
      {
        "id": "m_r3_003_2",
        "sentenceNl": "Ze moet voor haar afspraak om kwart over ___ bij de praktijk zijn.",
        "answer": "twee"
      },
      {
        "id": "m_r3_003_3",
        "sentenceNl": "Na binnenkomst wacht Fatima op de eerste verdieping bij ___.",
        "answer": "wachtkamer 2"
      },
      {
        "id": "m_r3_003_4",
        "sentenceNl": "Voor de afspraak moet zij haar zorgpas en ___ meenemen.",
        "answer": "ID-kaart"
      },
      {
        "id": "m_r3_003_5",
        "sentenceNl": "Vandaag na vier uur kan zij bij de apotheek haar ___ ophalen.",
        "answer": "neusspray"
      }
    ],
    "distractors": [
      "15 mei",
      "vier",
      "balie 1",
      "paspoort",
      "pijnstillers"
    ],
    "explanationTr": "Kartta randevu tarihi 20 mei (15 mei değil), saat 14:15 (kwart over twee; vier değil), bekleme yeri wachtkamer 2 (balie 1 değil), belgeler zorgpas ve ID-kaart (paspoort değil), reçetedeki ilaç ise neusspray (pijnstillers değil) olarak belirtilmiştir.",
    "explanationEn": "The appointment card specifies Wednesday '20 mei' (not 15 mei) at 14:15 (kwart over 'twee', not vier), 'wachtkamer 2' (not balie 1), bringing zorgpas and 'ID-kaart' (not paspoort), and picking up 'neusspray' (not pijnstillers) after 16:00.",
    "difficulty": 3,
    "quality": 3
  },
  {
    "id": "q_match_r3_004",
    "type": "matching",
    "tags": [
      "matching",
      "luisteren",
      "gemeente",
      "knm"
    ],
    "skill": "luisteren",
    "audioText": "Goedemorgen meneer Bakker, u spreekt met Sarah van de gemeente Utrecht. Uw nieuwe identiteitskaart ligt vanaf donderdagochtend negen uur voor u klaar bij balie vier. Vergeet niet om uw oude kaart en de brief van de gemeente mee te nemen. Als u donderdag niet kunt komen, bel dan naar nul drie nul, twee vier zes. Fijne dag!",
    "questionNl": "Luister naar het spraakbericht van de gemeente en vul de vijf zinnen aan:",
    "instructionTr": "Belediyeden gelen sesli mesajı dinleyin ve duyduğunuz bilgilere göre boşlukları eşleştirin.",
    "instructionEn": "Listen to the voicemail from the municipality and match the blanks with the details you hear.",
    "items": [
      {
        "id": "m_r3_004_1",
        "sentenceNl": "Sarah belt namens de ___ Utrecht.",
        "answer": "gemeente"
      },
      {
        "id": "m_r3_004_2",
        "sentenceNl": "Meneer Bakker kan vanaf donderdag zijn nieuwe ___ ophalen.",
        "answer": "identiteitskaart"
      },
      {
        "id": "m_r3_004_3",
        "sentenceNl": "Het document ligt voor hem klaar op ___ om negen uur.",
        "answer": "donderdagochtend"
      },
      {
        "id": "m_r3_004_4",
        "sentenceNl": "Hij moet zich bij aankomst melden bij ___ vier.",
        "answer": "balie"
      },
      {
        "id": "m_r3_004_5",
        "sentenceNl": "Hij moet zijn oude kaart en de ___ meenemen.",
        "answer": "brief"
      }
    ],
    "distractors": [
      "rijbewijs",
      "vrijdagmiddag"
    ],
    "explanationTr": "Sesli mesajda Utrecht belediyesi (gemeente) yeni kimlik kartının (identiteitskaart) Perşembe sabahı (donderdagochtend) saat 09:00'da 4 numaralı gişede (balie vier) hazır olduğunu, eski kart ve belediye mektubunun (brief) getirilmesi gerektiğini bildiriyor.",
    "explanationEn": "The voicemail from the municipality (gemeente) Utrecht says Mr. Bakker's new ID card (identiteitskaart) is ready on Thursday morning (donderdagochtend) at 9:00 at counter 4 (balie vier), and he must bring his old card and the letter (brief).",
    "difficulty": 4,
    "quality": 2
  },
  {
    "id": "q_match_r3_005",
    "type": "matching",
    "tags": [
      "matching",
      "schrijven",
      "ns_reizen",
      "openbaar_vervoer"
    ],
    "skill": "schrijven",
    "image": "/images/quiz/match_ns_vertrektijden.svg",
    "imageAlt": "Een vertrekbord van de NS op een Nederlands treinstation met tijden, bestemmingen en spoornummers.",
    "imageCaptionTr": "NS tren kalkış panosu — cümleleri panodaki bilgilere göre tamamlayın.",
    "imageCaptionEn": "NS train departure board — complete the sentences based on the display.",
    "questionNl": "Bekijk het NS-vertrekbord en maak de zinnen over de treinen compleet:",
    "instructionTr": "NS kalkış panosunu inceleyin ve tren yolculuğu hakkındaki cümleleri doğru kelimelerle tamamlayın.",
    "instructionEn": "Inspect the NS departure board and complete the travel sentences with the correct words.",
    "items": [
      {
        "id": "m_r3_005_1",
        "sentenceNl": "De trein van 09:12 naar Amsterdam Centraal vertrekt van spoor ___.",
        "answer": "5"
      },
      {
        "id": "m_r3_005_2",
        "sentenceNl": "Volgens het bord staat er bij de trein van 09:12 naar Amsterdam Centraal: +5 min ___.",
        "answer": "vertraging"
      },
      {
        "id": "m_r3_005_3",
        "sentenceNl": "De trein van 09:24 naar Arnhem Centraal is een ___ die ook in Driebergen stopt.",
        "answer": "Sprinter"
      },
      {
        "id": "m_r3_005_4",
        "sentenceNl": "De Intercity van ___ naar Rotterdam Centraal rijdt op tijd.",
        "answer": "09:18"
      },
      {
        "id": "m_r3_005_5",
        "sentenceNl": "De trein van 09:30 naar Schiphol Airport rijdt vandaag niet vanwege ___.",
        "answer": "werkzaamheden"
      }
    ],
    "distractors": [
      "7",
      "reistijd",
      "Intercity",
      "09:24",
      "storing"
    ],
    "explanationTr": "Panoya göre Amsterdam treni 5. perondan (7 değil) 5 dakika gecikmeyle (vertraging) kalkıyor. 09:24 Arnhem treni Driebergen'de duran bir Sprinter'dır (Intercity değil). Rotterdam'a giden Intercity saat 09:18'de (09:24 değil) zamanında kalkıyor. Schiphol treni arıza (storing) değil bakım çalışması (werkzaamheden) nedeniyle çalışmıyor.",
    "explanationEn": "On the board, the Amsterdam train leaves from platform 5 (not 7) with 5 minutes delay (vertraging). The 09:24 Arnhem train is a Sprinter (not Intercity). The on-time Intercity to Rotterdam is at 09:18 (not 09:24), and Schiphol is cancelled due to engineering works (werkzaamheden, not storing).",
    "difficulty": 5,
    "quality": 3
  }
];

export const matchingQuestions = [
  ...matchingQuestionsBase,
  ...matchingDictionary
];
