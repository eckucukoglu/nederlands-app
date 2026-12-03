// src/data/vocabGuides.js
// Comprehensive A2 Inburgering Vocabulary & Grammar Guides for Chapters 1 - 18

export const CHAPTER_VOCAB_GUIDES = {
  1: {
    title: {
      tr: "1. Ünite: Tanışma, Sayılar ve Temel Fiil Çekimi Rehberi",
      en: "Chapter 1: Greetings, Numbers & Present Tense Guide"
    },
    icon: "fa-solid fa-handshake",
    summary: {
      tr: "Bu ünitede Hollandacada tanışma, selamlaşma, kendini tanıtma kalıpları, şahıs zamirleriyle şimdiki zaman fiil çekimi (presens), alfabe kodlama ve 0–1000 arası sayılar öğrenilir.",
      en: "In this chapter, you learn introductions, greetings, personal pronouns with present-tense verb conjugation, spelling the alphabet, and numbers 0–1000."
    },
    keyPatterns: [
      {
        rule: { tr: "Tanışma Soru Kalıpları (Vraagwoorden)", en: "Introduction Question Words" },
        explanation: {
          tr: "Wie (Kim?), Wat (Ne?), Waar (Nerede?), Waar ... vandaan? (Nereden?). Dikkat: 'Hoe heet je?' (Adın ne?) sorusunda 'wat' değil 'hoe' (nasıl) kullanılır.",
          en: "Wie (Who?), Wat (What?), Waar (Where?), Waar ... vandaan? (Where from?). Note: 'Hoe heet je?' literally asks 'How are you called?'."
        },
        examples: ["Wie ben jij? - Ik ben Maria.", "Waar kom je vandaan? - Ik kom uit Turkije.", "Hoe heet je? - Ik heet Emre."]
      },
      {
        rule: { tr: "Sayı Mantığı ve Trema (ë) Kuralı", en: "Dutch Number Logic & Diaeresis (ë)" },
        explanation: {
          tr: "21'den itibaren birler basamağı onlar basamağından önce gelir: 21 = eenentwintig, 54 = vierenvijftig. İki 'e' sesini ayırmak için 22, 23, 32, 33 gibi sayılarda trema (ë) konur: tweeëntwintig, drieëntwintig.",
          en: "From 21 onwards, units precede tens: 21 = eenentwintig, 54 = vierenvijftig. A diaeresis (ë) separates vowel syllables in numbers like tweeëntwintig (22) and drieëntwintig (23)."
        },
        examples: ["18 = achttien", "22 = tweeëntwintig", "58 = achtenvijftig", "100 = honderd"]
      },
      {
        rule: { tr: "Şimdiki Zaman (Presens) ve 'Zijn' Fiili", en: "Present Tense Verbs & 'Zijn' (To Be)" },
        explanation: {
          tr: "Düzenli fiillerde kök (stam = mastar - en) bulunur: ik + stam, jij/u/hij/zij/het + stam + t, wij/jullie/zij + stam + en. Kökü -t ile biten fiillere ikinci -t eklenmez (hij heet). 'Zijn' düzensizdir: ik ben, jij bent, hij/zij/het is, wij/jullie/zij zijn.",
          en: "Regular verbs use the stem (infinitive minus -en): ik + stem, jij/u/hij/zij/het + stem + t, plural + stem + en. Stems ending in -t do not double (hij heet). 'Zijn' is irregular: ben / bent / is / zijn."
        },
        examples: ["ik werk, jij werkt, hij/zij werkt, wij werken", "heten -> ik heet, hij heet", "zijn -> ik ben, jij bent, hij is, wij zijn"]
      },
      {
        rule: { tr: "U (Resmi) vs. Jij/Je (Samimi)", en: "U (Formal) vs. Jij/Je (Informal)" },
        explanation: {
          tr: "Resmi durumlarda, tanımadığınız yetişkinlere, doktora ve kurumlarda 'U' kullanılır. Arkadaş ortamında, yaşıtlar arasında ve sınıfta 'jij / je' tercih edilir.",
          en: "Use 'U' with unfamiliar adults, doctors, and officials. Use 'jij / je' with friends, classmates, and informal contacts."
        },
        examples: ["Wat is uw naam? (Resmi)", "Hoe heet je? (Samimi)", "Waar woont u? / Waar woon je?"]
      }
    ],
    inburgeringTip: {
      tr: "İnburgering Konuşma ve Dinleme sınavlarında adınızı ve adresinizi hecelemeniz (spellen) ve telefon numaranızı ikili gruplar halinde söylemeniz sıkça istenir. 'ij' harfini 'lange ij', 'y' harfini 'Griekse ij' olarak telaffuz etmeye dikkat edin.",
      en: "In the Inburgering speaking/listening exam, you are often asked to spell your name/address and state phone numbers in two-digit pairs."
    }
  },
  2: {
    title: {
      tr: "2. Ünite: Aile, İyelik Zamirleri, Saatler ve Zaman Rehberi",
      en: "Chapter 2: Family, Possessives, Telling Time & Calendar Guide"
    },
    icon: "fa-solid fa-clock",
    summary: {
      tr: "Aile ilişkileri ve kişi betimleme, iyelik zamirleri (mijn, jouw, ons/onze, hun), cümle/soru yapısı (inversiyon), saat söyleme, günler, aylar, mevsimler ve zaman edatları (om, op, in).",
      en: "Family relations and describing people, possessive pronouns, yes/no and WH-questions, telling clock time, days/months/seasons, and time prepositions."
    },
    keyPatterns: [
      {
        rule: { tr: "Hollandaca Saat Sistemi (Yarımlar ve Çeyrekler)", en: "Dutch Clock Time System" },
        explanation: {
          tr: "'Half' bir sonraki saate göre söylenir: 'half elf' = 10:30 (11'e yarım saat). 10:20 = 'tien voor half elf' (10:30'a 10 var), 10:40 = 'tien over half elf' (10:30'u 10 geçiyor).",
          en: "'Half' always looks toward the upcoming hour: 'half elf' = 10:30 (half before 11). 10:20 = 'tien voor half elf', 10:40 = 'tien over half elf'."
        },
        examples: ["10:00 = tien uur", "10:15 = kwart over tien", "10:30 = half elf", "10:45 = kwart voor elf"]
      },
      {
        rule: { tr: "Zaman Edatları (Om, Op, In) ve Günün Bölümleri", en: "Time Prepositions (Om, Op, In) & Parts of the Day" },
        explanation: {
          tr: "Saatlerde 'om', günlerde ve tarihlerde 'op', aylarda, mevsimlerde ve yıllarda 'in' kullanılır. Günün bölümlerinde 'op' KULLANILMAZ: 's ochtends, 's middags, 's avonds, 's nachts denir.",
          en: "Use 'om' for clock times, 'op' for days and dates, and 'in' for months, seasons, and years. Parts of the day do NOT take 'op': use 's ochtends, 's middags, 's avonds, 's nachts."
        },
        examples: ["om half tien (saat 09:30'da)", "op maandag / op 12 januari", "in de zomer / in januari", "'s ochtends / 's avonds (sabahları/akşamları)"]
      },
      {
        rule: { tr: "İyelik Zamirleri (Possessief Pronomen): Ons vs. Onze", en: "Possessive Pronouns: Ons vs. Onze" },
        explanation: {
          tr: "mijn (benim), jouw/je (senin), uw (sizin-resmi), zijn (onun-erkek), haar (onun-kadın), jullie (sizin-çoğul), hun (onların). 'Bizim' için tekil 'het' kelimelerden önce 'ons', tüm 'de' ve çoğul kelimelerden önce 'onze' kullanılır.",
          en: "mijn, jouw/je, uw, zijn, haar, jullie, hun. For 'our', use 'ons' before singular 'het'-words (ons huis) and 'onze' before 'de'-words and all plurals (onze kat, onze ouders)."
        },
        examples: ["ons huis (het huis -> ons)", "onze tuin (de tuin -> onze)", "Dat is zijn auto. / Haar haar is blond."]
      },
      {
        rule: { tr: "Evet/Hayır ve Soru Kelimeli Cümleler (Jij Kuralı)", en: "Yes/No & WH-Questions ('Jij' Drops -t)" },
        explanation: {
          tr: "Evet/Hayır sorularında fiil başa gelir (Fiil + Özne). Soru kelimesi varsa önce soru kelimesi sonra fiil gelir. DİKKAT: 'jij / je' fiilden hemen sonra gelirse fiilin sonundaki '-t' düşer!",
          en: "Yes/no questions start with the finite verb (Verb + Subject). WH-questions keep the verb in 2nd position. IMPORTANT: when 'jij / je' immediately follows the verb, drop '-t'!"
        },
        examples: ["Woon je al lang in Utrecht? (Woont je DEĞİL!)", "Wanneer ben je jarig?", "Wat drinkt Susy? - Zij drinkt koffie."]
      }
    ],
    inburgeringTip: {
      tr: "Doktor, belediye veya iş görüşmesi randevularında (afspraak) Hollandaca saat ifadelerini doğru anlamak hayati önem taşır. 'Half elf' dendiğinde saat 11:30 değil 10:30 olduğunu unutmayın!",
      en: "When booking appointments (afspraak), remember that 'half elf' is 10:30, not 11:30!"
    }
  },
  3: {
    title: {
      tr: "3. Ünite: Kafe & Restoranda Sipariş, Artikeller ve İnversiyon",
      en: "Chapter 3: Ordering in Café, Articles, Ordinals & Inversion"
    },
    icon: "fa-solid fa-utensils",
    summary: {
      tr: "Kafe/restoranda sipariş verme ('Wat voor...?', 'Mag ik...?') ve hesap isteme, 'de' ve 'het' artikelleri (küçültme '-je' ve çoğul kuralları), devrik cümle (inversie) ve sıra sayıları (rangtelwoorden).",
      en: "Ordering drinks and paying the bill, 'de' and 'het' articles (diminutives and plurals), word-order inversion, and ordinal numbers."
    },
    keyPatterns: [
      {
        rule: { tr: "Sipariş, Hesap ve 'Wat voor...?' Kalıpları", en: "Ordering, Paying & 'Wat voor...?' Questions" },
        explanation: {
          tr: "Sipariş verirken 'Mag ik...', 'Doe mij maar...', 'Ik wil graag...' kullanılır. Çeşit sormak için 'Wat voor (wijn) wil je?' (Ne tür şarap istersin?) denir. Hesap için: 'Mogen we afrekenen?'.",
          en: "Order with 'Mag ik...', 'Doe mij maar...', or 'Ik wil graag...'. Ask type with 'Wat voor...?'. Ask for the bill with 'Mogen we afrekenen?'."
        },
        examples: ["Wat voor wijn wilt u?", "Doe mij maar een biertje.", "Mogen we afrekenen? - Alles samen of apart?"]
      },
      {
        rule: { tr: "Cümlede İnversiyon (Devrik Cümle: Fiil 2. Sırada)", en: "Word Order: Inversion Rule (Verb Always 2nd)" },
        explanation: {
          tr: "Cümle özne dışında bir öğeyle (zaman, yer veya nesne) başlarsa özne ile fiil yer değiştirir. Yüklem olan fiil DAİMA 2. sırada kalır.",
          en: "If a sentence starts with anything other than the subject (time, place, object), subject and verb invert so the finite verb stays in position 2."
        },
        examples: ["Ik drink vandaag koffie. -> Vandaag drink ik koffie.", "In de kantine drinken we koffie.", "Op maandag geef ik les."]
      },
      {
        rule: { tr: "Artikeller (De / Het / Een), Küçültme ve Çoğul", en: "Articles (De / Het / Een), Diminutives & Plurals" },
        explanation: {
          tr: "Hollandacada belirli artikel 'de' veya 'het', belirsiz artikel 'een'dir. İki kesin kural vardır: (1) '-je / -tje' küçültme eki alan her kelime HET olur (het biertje, het kopje); (2) TÜM çoğullar DE olur (de mannen, de biertjes).",
          en: "Definite articles are 'de' and 'het'; indefinite is 'een'. Two golden rules: (1) all '-je' diminutives take 'het' (het biertje); (2) ALL plurals take 'de' (de biertjes)."
        },
        examples: ["het bier / het biertje (tekil küçültme = het)", "de biertjes (çoğul = her zaman de)", "de cursus, het café, het gezin"]
      },
      {
        rule: { tr: "Sıra Sayıları (Rangtelwoorden: -de vs. -ste)", en: "Ordinal Numbers (-de vs. -ste)" },
        explanation: {
          tr: "1–19 arası sayılara '-de' eklenir (tweede, vierde, tiende), 20 ve sonrasında (ayrıca 1e 'eerste' ve 8e 'achtste' istisnalarında) '-ste' gelir (twintigste). Kısa yazım: 1e, 2e, 3e...",
          en: "Numbers 1–19 take '-de' (tweede, vierde), while 20+ plus irregular 1e ('eerste') and 8e ('achtste') take '-ste' (twintigste). Short form: 1e, 2e, 3e."
        },
        examples: ["1e = eerste, 8e = achtste (İstisna!)", "2e = tweede, 3e = derde, 13e = dertiende", "20e = twintigste, 25e = vijfentwintigste"]
      }
    ],
    inburgeringTip: {
      tr: "İnburgering yazma sınavında cümlelere 'Vandaag...', 'Morgen...', 'In de pauze...' gibi zaman/yer ifadeleriyle başlarken fiili hemen arkasına getirmeyi (inversiyon) unutmayın: 'Vandaag koop ik een appel' (Vandaag ik koop DEĞİL!).",
      en: "In the writing exam, starting sentences with time or place phrases requires inversion: 'Vandaag koop ik een appel'."
    }
  },
  4: {
    title: {
      tr: "4. Ünite: Sokakta Karşılaşma, Zullen (1) ve Randevu Alma Rehberi",
      en: "Chapter 4: On the Street, Making Proposals (Zullen 1) & Appointments"
    },
    icon: "fa-solid fa-road",
    summary: {
      tr: "Tanıdıklarla sokakta karşılaşma, hal-hatır sorma ('Het gaat goed met...'), 'Zullen (1)' ile öneri/teklif sunma ('Zal ik...?' / 'Zullen we...?'), olumlu/olumsuz tepki verme, randevulaşma ve açılış saatleri.",
      en: "Bumping into acquaintances, asking how someone is, making proposals with 'zullen' ('Zal ik...?' / 'Zullen we...?'), accepting/declining, making appointments, and opening hours."
    },
    keyPatterns: [
      {
        rule: { tr: "Hal-Hatır Sorma ('Het gaat goed met...')", en: "Asking & Telling How Someone Is" },
        explanation: {
          tr: "'Hoe gaat het (met je)?' sorusuna 'Prima!', 'Uitstekend!', 'Het gaat wel' (şöyle böyle) veya 'Niet zo goed' denir. DİKKAT: İnsanlar için '❌ Hans is goed' DENMEZ, '✅ Het gaat goed met Hans' denir!",
          en: "Reply to 'Hoe gaat het?' with 'Prima!', 'Uitstekend!', 'Het gaat wel', or 'Niet zo goed'. NOTE: Do NOT say '❌ Hans is goed' — always say '✅ Het gaat goed met Hans'."
        },
        examples: ["Hoe gaat het met Hans? -> ✅ Het gaat goed met Hans.", "Dat is lang geleden, zeg!", "Ik moet ervandoor. (Gitmem gerek.)"]
      },
      {
        rule: { tr: "Zullen (1) – Öneri ve Teklif (Voorstel)", en: "Zullen (1) – Making Proposals & Suggestions" },
        explanation: {
          tr: "Birine bir şey teklif ederken 'Zal ik...?' (Ben ... yapayım mı?) veya 'Zullen we...?' (... yapalım mı?) kalıbı kullanılır. Ana fiil mastar halinde cümlenin EN SONUNA gider.",
          en: "Use 'Zal ik...?' (Shall I...?) or 'Zullen we...?' (Shall we...?) to propose an activity. The second verb goes to the END as an infinitive."
        },
        examples: ["Zullen we voor zaterdag een afspraak maken?", "Zal ik spaghetti carbonara maken?", "Zullen we na de les koffie drinken?"]
      },
      {
        rule: { tr: "Teklife Yanıt Verme ve Randevu ('Zin om ... te' vs. 'Zin in')", en: "Responding & Appointments ('Zin om ... te' vs. 'Zin in')" },
        explanation: {
          tr: "Olumlu: 'Ja, leuk!', 'Ja, goed idee!', 'Hartstikke leuk!'. Olumsuz: 'Nee, dat lukt niet', 'Nee, ik heb al een afspraak', 'Nee, ik heb geen zin'. Bir isimden önce 'zin in', fiilden önce 'zin om ... te' kullanılır.",
          en: "Accept with 'Ja, leuk!' / 'Goed idee!'. Decline with 'Nee, dat lukt niet' / 'Ik heb al een afspraak'. Use 'zin in + noun' vs. 'zin om ... te + infinitive'."
        },
        examples: ["Ik heb zin in koffie. (isim -> zin in)", "Heb je zin om mee te gaan? (fiil -> zin om ... te)", "Nee, dan kan ik niet. Zullen we om vier uur afspreken?"]
      },
      {
        rule: { tr: "Açılış Saatleri İfadeleri (Openingstijden)", en: "Opening Hours Expressions" },
        explanation: {
          tr: "Dükkan ve kurumların açık/kapalı olma durumları: 'open / geopend' (açık), 'gesloten / dicht' (kapalı), 'van ... tot ...' (... saatinden ... saatine kadar).",
          en: "'Open / geopend' vs. 'gesloten / dicht', and time ranges with 'van ... tot ...'."
        },
        examples: ["De winkel is open van 09.00 tot 18.00 uur.", "Op zondag zijn we gesloten.", "Op donderdag is het koopavond."]
      }
    ],
    inburgeringTip: {
      tr: "Sokak tabelaları ve mağaza camlarındaki açılış saatleri (koopavond: geç kapanış akşamı, koopzondag: pazar açık mağazalar) ile 'Zullen we...?' randevu kalıpları Inburgering Konuşma ve Okuma bölümlerinde sıkça sorulur.",
      en: "Opening-hour notices ('koopavond', 'koopzondag') and 'Zullen we...?' scheduling questions appear regularly in Speaking and Reading exams."
    }
  },
  5: {
    title: {
      tr: "5. Ünite: Pazarda Alışveriş, Çoğul, Sıfat Çekimi (-e) ve Emir Kipi",
      en: "Chapter 5: Market Shopping, Plurals, Adjectives (-e) & Imperative"
    },
    icon: "fa-solid fa-basket-shopping",
    summary: {
      tr: "Pazarda sebze-meyve alışverişi, miktar ve ambalaj birimleri (pond, ons, kilo, bakje, bosje), isimleri çoğul yapma (pluralis: -s / -en), sıfat çekimi (adjectief + e) ve emir kipi (imperatief).",
      en: "Market produce shopping, measurement units, plural nouns (-s / -en), inflected adjectives (+e), and the imperative mood."
    },
    keyPatterns: [
      {
        rule: { tr: "Miktar ve Ambalaj Birimleri", en: "Units of Measurement & Market Phrases" },
        explanation: {
          tr: "Hollanda'da 1 pond = 500 gram, 1 ons = 100 gramdır. Sebze-meyvede 'een bakje' (küçük kutu), 'een bosje' (demet) kullanılır. Ölçü ve para birimlerinden sonra çoğul eklenmez: twee kilo, acht euro.",
          en: "1 pond = 500 g; 1 ons = 100 g. Packaging: 'een bakje' (punnet), 'een bosje' (bunch). Units/currency stay singular after numbers: twee kilo, acht euro."
        },
        examples: ["Mag ik een pond druiven?", "Twee kilo aardappelen, alstublieft.", "Dat is dan acht euro dertig."]
      },
      {
        rule: { tr: "İsimlerde Çoğul Yapma (Pluralis: -s vs. -en)", en: "Noun Plurals (-s vs. -en)" },
        explanation: {
          tr: "-el, -em, -en, -er ile biten kelimeler, '-je' küçültmeleri ve yabancı kökenli kelimeler '-s' alır (tafels, meisjes, cafés). Kısa ünlülü tek hecelilerde ünsüz çiftleşir, uzun ünlülerde teke düşer (bak -> bakken, aap -> apen; s/f -> z/v).",
          en: "Words ending in unstressed -el/-em/-en/-er, diminutives (-je), and loanwords take '-s' (tafels, meisjes, cafés). Most other nouns take '-en' with standard Dutch vowel/consonant spelling rules."
        },
        examples: ["de tafel -> de tafels, het meisje -> de meisjes", "het café -> de cafés (apostrof YOK!)", "de tomaat -> de tomaten, het kind -> de kinderen"]
      },
      {
        rule: { tr: "Sıfat Çekimi (Adjectief + e Kuralı)", en: "Adjective Inflection (+e Rule)" },
        explanation: {
          tr: "Sıfat yüklem konumunda ise (fiilden sonra) asla '-e' almaz: 'Het eten is lekker'. İsimden önce geldiğinde neredeyse her zaman '-e' alır. TEK İSTİSNA: tekil 'een' (veya artikelsiz) HET-kelimesi! ('een groot café').",
          en: "Predicative adjectives after a verb NEVER take '-e' ('Het eten is lekker'). Before a noun, adjectives take '-e' EXCEPT before singular indefinite 'het'-words ('een groot café', 'groot café')."
        },
        examples: ["Het eten is lekker. (yüklem -> yalın)", "de grote komkommer / een grote komkommer", "het grote café (het ile -> +e)", "een groot café (een + het -> YALIN!)"]
      },
      {
        rule: { tr: "Emir Kipi (De Imperatief)", en: "The Imperative Mood" },
        explanation: {
          tr: "Emir kipi için fiilin yalın kökü (stam) kullanılır ve özne yazılmaz: 'Kom!', 'Kijk maar even!', 'Zeg het maar!'. Resmi 'u' formunda özne ve '-t' eklenebilir: 'Komt u binnen!'.",
          en: "Form the imperative with the bare verb stem and no subject pronoun: 'Kom!', 'Kijk maar even!'. With formal 'u', use stem+t + u: 'Komt u verder!'."
        },
        examples: ["Zeg het maar! (Buyurun söyleyin!)", "Pas op! (Dikkat et!)", "Snijd de uien klein."]
      }
    ],
    inburgeringTip: {
      tr: "Pazarcının sorduğu 'Wie is er aan de beurt?' (Sıra kimde?) sorusuna 'Ik ben aan de beurt' veya 'Ik!' yanıtı verilir. 'Anders nog iets?' sorusuna ise 'Nee, dat was het, dank u' denir.",
      en: "Common market dialogue responses: 'Wie is er aan de beurt?' -> 'Ik!', 'Anders nog iets?' -> 'Nee, dat was het'."
    }
  },
  6: {
    title: {
      tr: "6. Ünite: Restoranda Yemek, Görüş Bildirme ve Modale Werkwoorden",
      en: "Chapter 6: Restaurant Dining, Opinions & Modal Verbs Guide"
    },
    icon: "fa-solid fa-wine-glass",
    summary: {
      tr: "Restoranda masa isteme, yemek öğünleri (voorgerecht, hoofdgerecht, nagerecht) ve çatal-bıçak takımı (bestek), yemekler hakkında fikir bildirme ('Ik vind...', 'houden van') ve 5 temel modal fiil (mogen, willen, moeten, kunnen, zullen).",
      en: "Restaurant table requests, courses and cutlery, expressing opinions on food ('Ik vind...', 'houden van'), and the 5 core modal verbs (mogen, willen, moeten, kunnen, zullen)."
    },
    keyPatterns: [
      {
        rule: { tr: "Yemek Öğünleri ve Çatal-Bıçak (Gangen & Bestek)", en: "Courses & Cutlery" },
        explanation: {
          tr: "Het voorgerecht (başlangıç), het hoofdgerecht (ana yemek), het nagerecht / het toetje (tatlı). Het bestek: de vork (çatal), het mes (bıçak), de lepel (kaşık). Hesap isterken 'Mag ik de rekening?' denir.",
          en: "Voorgerecht (starter), hoofdgerecht (main), nagerecht/toetje (dessert). Bestek: de vork (fork), het mes (knife), de lepel (spoon)."
        },
        examples: ["Hebt u een tafel voor twee personen?", "Als voorgerecht neem ik de mosterdsoep.", "Waarmee eet je soep? - Met een lepel."]
      },
      {
        rule: { tr: "Görüş ve Beğeni Bildirme (Meningen & Houden van)", en: "Expressing Opinions & Likes ('Ik vind...' & 'Houden van')" },
        explanation: {
          tr: "Soru: 'Hoe vind je de soep?' / 'Wat vind je van...?' / 'Houd je van kip?'. Cevap: 'Ik vind het heerlijk / lekker / niet zo lekker / vies' veya 'Ja, ik houd van kip' / 'Nee, ik houd niet van mosselen'.",
          en: "Ask with 'Hoe vind je...?' or 'Houd je van...?'. Reply with 'Ik vind het heerlijk / lekker / vies', 'Het gaat wel', or 'Ik houd (niet) van...'."
        },
        examples: ["Hoe vind je de soep? - Ik vind hem heerlijk!", "Ik vind het niet zo lekker.", "Ik houd heel veel van vis."]
      },
      {
        rule: { tr: "Modale Werkwoorden (Mogen, Willen, Moeten, Kunnen, Zullen)", en: "Modal Verbs + Infinitive at the End" },
        explanation: {
          tr: "5 temel modal fiil: mogen (izinli olmak), willen (istemek), moeten (zorunda olmak), kunnen (yapabilmek), zullen (-ecek/öneri). DİKKAT: ik / hij / zij tekillerinde '-t' almazlar! İkinci fiil mastar olarak EN SONDA yer alır.",
          en: "The 5 modal verbs are mogen, willen, moeten, kunnen, zullen. Note: NO '-t' in singular (ik/jij/hij wil, kan, mag, moet, zal). The main verb moves to the END as an infinitive."
        },
        examples: ["Ik wil soep bestellen. (willen)", "Wij mogen bij het raam zitten. (mogen)", "De serveerster moet een lepel halen. (moeten)"]
      },
      {
        rule: { tr: "Hesap Ödeme ve Bahşiş Kültürü (Pinnen & Fooi)", en: "Paying by Card (Pinnen) & Tipping" },
        explanation: {
          tr: "Hollanda'da bahşiş zorunlu değildir; memnun kalınırsa tutar yukarı yuvarlanır: 'Laat de rest maar zitten' (Üstü kalsın) veya 'Maak er maar 70 van'. Banka kartıyla ödemek 'pinnen'dir.",
          en: "Tipping is optional by rounding up: 'Laat de rest maar zitten' (Keep the change) or 'Maak er maar 70 van'. Debit card payment is 'pinnen'."
        },
        examples: ["Kan ik hier pinnen?", "Dat is dan 67 euro. - Maak er maar 70 van."]
      }
    ],
    inburgeringTip: {
      tr: "Modal fiillerde 'hij wilt' veya 'hij kant' yazmak çok yaygın bir hatadır; doğru biçimler 'hij wil', 'hij kan', 'hij mag', 'hij moet', 'hij zal' şeklindedir. Çoğu restoranda ise 'Alleen pinnen' (yalnızca kart) geçerlidir.",
      en: "Never add '-t' to singular modals ('hij wil', 'hij kan', 'hij mag'). Also remember many Dutch venues are cashless ('alleen pinnen')."
    }
  },
  7: {
    title: {
      tr: "7. Ünite: Kıyafet Alışverişi, Karşılaştırma ve Zamirler Rehberi",
      en: "Chapter 7: Clothing, Comparatives, Demonstratives & Object Pronouns"
    },
    icon: "fa-solid fa-shirt",
    summary: {
      tr: "Kıyafet, renk, beden, deneme kabini ve iade/değişim kalıpları, sıfatlarda karşılaştırma ve üstünlük (comparatief & superlatief), işaret zamirleri (deze/die vs. dit/dat) ve nesne zamirleri (objectvorm: hem/haar/het/ze).",
      en: "Clothing, colors, sizes, fitting rooms, comparatives & superlatives, demonstrative pronouns (deze/die vs. dit/dat), and object pronouns (hem/haar/het/ze)."
    },
    keyPatterns: [
      {
        rule: { tr: "Karşılaştırma & Üstünlük (Comparatief & Superlatief)", en: "Comparatives & Superlatives" },
        explanation: {
          tr: "Düzenli: sıfat + '-er' (kleiner, duurder [r'den sonra -der!]) ve 'het + -st' (het kleinst, het duurst). Eşitlik: 'even ... als'. Düzensizler: goed–beter–het best, veel–meer–het meest, weinig–minder–het minst, graag–liever–het liefst.",
          en: "Regular: '-er' (adding '-d-' after '-r': duurder) and 'het + -st'. Equality: 'even ... als'. Irregulars: goed–beter–het best, veel–meer–het meest, weinig–minder–het minst, graag–liever–het liefst."
        },
        examples: ["Deze broek is duurder dan die broek.", "Dit shirt is even duur als dat shirt.", "Ik drink liever thee, maar het liefst cappuccino."]
      },
      {
        rule: { tr: "İşaret Zamirleri (Deze/Die vs. Dit/Dat)", en: "Demonstrative Pronouns (Deze/Die vs. Dit/Dat)" },
        explanation: {
          tr: "'De'-kelimeleri ve TÜM çoğullar için yakında 'deze', uzakta 'die' kullanılır. Tekil 'het'-kelimeleri için yakında 'dit', uzakta 'dat' kullanılır.",
          en: "For 'de'-words and ALL plurals: 'deze' (near) / 'die' (far). For singular 'het'-words: 'dit' (near) / 'dat' (far)."
        },
        examples: ["de broek -> deze broek / die broek", "het T-shirt -> dit T-shirt / dat T-shirt", "de schoenen (çoğul) -> deze schoenen / die schoenen"]
      },
      {
        rule: { tr: "Nesne Zamirleri (Objectvorm: Hij/Hem, Het/Het, Ze/Ze)", en: "Object Pronouns (Hem, Haar, Het, Ze, Hen/Hun)" },
        explanation: {
          tr: "Eşya veya kişiyi nesne olarak yerine koyarken: 'de'-kelimesi (veya erkek) -> hij / hem; kadın -> zij / haar; 'het'-kelimesi -> het / het; çoğul eşyalar -> ze / ze. Kişiler için çoğul nesne 'hen/hun/ze'dir.",
          en: "For objects/people as grammatical objects: 'de'-noun (or male) -> hem, female -> haar, 'het'-noun -> het, plural things -> ze. Plural people: ze / hen / hun."
        },
        examples: ["de telefoon -> Ik heb hem in mijn hand.", "het glas -> Ik heb het in mijn hand.", "de glazen / de broeken (çoğul) -> Waar kan ik ze passen?"]
      },
      {
        rule: { tr: "Mağaza İletişimi, Renkler & Kıyafetler", en: "Clothing Store Phrases, Colors & Fitting" },
        explanation: {
          tr: "de maat (beden), passen (denemek), het pashokje / de paskamer (deneme kabini), ruilen (değiştirmek), te wijd / te strak (çok bol / çok dar), 'Hij zit goed' / 'Hij staat me goed'.",
          en: "de maat (size), passen (try on), het pashokje (fitting room), ruilen (exchange), te wijd / te strak (too wide / too tight)."
        },
        examples: ["Hebt u hem in een kleinere maat?", "Kan ik hem eventueel nog ruilen?", "Dit shirt staat me goed."]
      }
    ],
    inburgeringTip: {
      tr: "Mağaza ve günlük konuşmalarda hem işaret zamiri ('deze broek' vs 'dit shirt') hem de nesne zamiri ('Hebt u hem in maat 40?') uyumu çok sık test edilir: kelimenin 'de' mi 'het' mi olduğunu bilmek kilit rol oynar.",
      en: "Knowing whether a clothing item is a 'de' or 'het' word lets you choose both demonstratives (deze/dit) and object pronouns (hem/het) accurately."
    }
  },
  8: {
    title: {
      tr: "8. Ünite: Emlakçıda, Ev Tipleri, Negatie (Geen/Niet) ve Yer Edatları",
      en: "Chapter 8: Real Estate, Housing, Negation (Geen/Niet) & Prepositions"
    },
    icon: "fa-solid fa-house",
    summary: {
      tr: "Hollanda'da ev arama ve konut tipleri, evin bölümleri ve mobilyalar, olumsuzluk kuralları ('geen' vs. 'niet') ve yer bildiren edatlar (voor, achter, naast, tussen, tegenover).",
      en: "House hunting and Dutch housing types, rooms and furniture, negation rules ('geen' vs. 'niet'), and prepositions of place."
    },
    keyPatterns: [
      {
        rule: { tr: "Olumsuzluk: 'Geen' vs. 'Niet' Kuralı (Negatie)", en: "Negation: 'Geen' vs. 'Niet'" },
        explanation: {
          tr: "'Geen' sadece belirsiz isimlerin (een + isim veya artikelsiz çoğul/sayılamayan isim) önünde kullanılır — ASLA 'geen een' denmez! Fiil, sıfat, yer veya belirli isimlerin (de, het, mijn, deze...) olumsuzunda 'niet' kullanılır.",
          en: "Use 'geen' before indefinite nouns (replaces 'een' — NEVER say 'geen een'!). Use 'niet' for verbs, adjectives, locations, and specific nouns (with de/het/mijn/deze)."
        },
        examples: ["Ik heb een fiets -> Ik heb geen fiets. (geen een YASAK!)", "Dat is niet mijn auto. (mijn auto -> niet)", "Het huis is niet groot. / Ik woon niet in Amsterdam."]
      },
      {
        rule: { tr: "Hollanda Konut Tipleri (Woningtypen)", en: "Dutch Housing Types" },
        explanation: {
          tr: "Het rijtjeshuis (sıra ev), het appartement / de flat (daire), de bovenwoning (üst kat daire), de benedenwoning (alt kat daire), het vrijstaande huis (müstakil ev), het studentenhuis (öğrenci evi).",
          en: "Rijtjeshuis (terraced house), appartement/flat (apartment), bovenwoning (upper-floor flat), benedenwoning (ground-floor flat), vrijstaand huis (detached house)."
        },
        examples: ["We zoeken een bovenwoning met drie slaapkamers.", "De benedenwoning heeft een grote tuin."]
      },
      {
        rule: { tr: "Evin Bölümleri ve Eşyalar (In huis & Meubels)", en: "Rooms & Furniture" },
        explanation: {
          tr: "de woonkamer (oturma odası), de slaapkamer (yatak odası), de keuken (mutfak), de badkamer (banyo), de gang (koridor), de verdieping (kat), gemeubileerd (eşyalı), te huur (kiralık).",
          en: "woonkamer (living room), slaapkamer (bedroom), keuken (kitchen), verdieping (floor/storey), gemeubileerd (furnished), te huur (for rent)."
        },
        examples: ["De woonkamer is 35 vierkante meter.", "De slaapkamers zijn op de eerste verdieping."]
      },
      {
        rule: { tr: "Yer Bildiren Edatlar (Preposities van plaats)", en: "Prepositions of Place" },
        explanation: {
          tr: "in (içinde), op (üstünde), onder (altında), boven (yukarısında), voor (önünde), achter (arkasında), naast (yanında), tussen (arasında), tegenover (karşısında), dicht bij (yakınında).",
          en: "in, op (on), onder (under), boven (above), voor (in front of), achter (behind), naast (next to), tussen (between), tegenover (opposite), dicht bij (close to)."
        },
        examples: ["De supermarkt is tegenover het station.", "De bank staat tussen de tafel en de kast."]
      }
    ],
    inburgeringTip: {
      tr: "Yazma sınavında 'Ik heb geen een auto' gibi hatalar çok sık puan kaybettirir: belirsiz isimde doğrudan 'geen auto' yazın. KNM sınavında ise 'huurprijs', 'borg' ve 'inschrijven bij de gemeente' terimleri bu üniteyle bağlantılıdır.",
      en: "Never write 'geen een' in the writing exam—use 'geen' alone. Housing terms ('huurprijs', 'gemeente') are also key for KNM."
    }
  },
  9: {
    title: {
      tr: "9. Ünite: Doktorda, Vücut, Perfectum (Geçmiş Zaman) ve Dagdelen",
      en: "Chapter 9: At the Doctor, Present Perfect (Perfectum) & Parts of the Day"
    },
    icon: "fa-solid fa-user-doctor",
    summary: {
      tr: "Aile hekiminde (huisarts) şikayet anlatma, vücut organları ve eczane, şimdiki geçmiş zaman (het perfectum: hebben/zijn + ge- + stam + t/d), günün bölümleri (dagdelen), TeMPo sözcük sırası ve iets/niets.",
      en: "Doctor visits, body parts and pharmacy, forming the present perfect tense (het perfectum), parts of the day, TeMPo word order, and iets/niets."
    },
    keyPatterns: [
      {
        rule: { tr: "Het Perfectum (hebben/zijn + ge- + stam + t/d)", en: "Present Perfect (Het Perfectum & 'Soft Ketchup')" },
        explanation: {
          tr: "Kurallı ortaç: ge- + kök + t/d. Kökün son harfi 'soft ketchup' (s, f, t, k, ch, p) içinde varsa '-t', yoksa '-d' eklenir (werken -> gewerkt, wonen -> gewoond). Hareket/durum değişimi fiillerinde (gaan, komen, blijven) yardımcı fiil 'zijn' olur!",
          en: "Regular past participle: ge- + stem + t/d. Use '-t' if the stem ends in 'soft ketchup' (s, f, t, k, ch, p); otherwise '-d'. Movement/state-change verbs (gaan, komen) take 'zijn'; others take 'hebben'."
        },
        examples: ["werken -> Ik heb gisteren gewerkt.", "wonen -> Hij heeft in Utrecht gewoond.", "gaan / komen -> Ik ben naar de dokter gegaan."]
      },
      {
        rule: { tr: "Doktorda Şikayet & Eczane Kalıpları", en: "Symptoms, GP (Huisarts) & Pharmacy Phrases" },
        explanation: {
          tr: "'Wat zijn de klachten?', 'Ik heb pijn aan mijn...', 'Ik heb last van mijn keel', 'Ik heb koorts', 'Het lijkt op een allergische reactie', 'Ik geef u een recept / een zalf mee'. Tepkiler: 'Beterschap!', 'Sterkte!'.",
          en: "'Ik heb pijn aan...', 'Ik heb last van...', 'Ik heb koorts', 'Het lijkt op een allergische reactie', 'een recept voor de apotheek'. Reactions: 'Beterschap!' (get well soon), 'Sterkte!'."
        },
        examples: ["Ik heb last van mijn rug en ik hoest veel.", "De bultjes jeuken verschrikkelijk.", "Beterschap! Hopelijk gaat het snel beter."]
      },
      {
        rule: { tr: "Günün Bölümleri (Dagdelen) ve TeMPo Sözcük Sırası", en: "Parts of the Day (Dagdelen) & TeMPo Word Order" },
        explanation: {
          tr: "06:00–12:00 de ochtend, 12:00–18:00 de middag, 18:00–24:00 de avond, 00:00–06:00 de nacht. 'Bu gece' = vannacht, 'dün gece' = gisternacht. Cümlede ek öğeler sırası TeMPo'dur: Time – Manner – Place – Object.",
          en: "ochtend (06–12), middag (12–18), avond (18–24), nacht (00–06). Combine with van-/gister-/morgen- (vannacht, gisteravond). Sentence order follows TeMPo: Time – Manner – Place – Object."
        },
        examples: ["Gisteravond had hij koorts.", "Vannacht heb ik slecht geslapen.", "Hij heeft gisteren snel bij de apotheek een zalf gekocht. (T-M-P-O)"]
      },
      {
        rule: { tr: "Belgisiz Zamirler: Iets vs. Niets", en: "Indefinite Pronouns: Iets vs. Niets" },
        explanation: {
          tr: "'Iets' = bir şey; 'Niets' = hiçbir şey. Olumsuzluk için 'niets' tek başına yeterlidir, yanına 'niet' konmaz. İsimleşen sıfatlarda '-s' gelir: 'iets bijzonders'.",
          en: "'Iets' = something; 'niets' = nothing (never add 'niet' with 'niets'). Adjectives after iets/niets take '-s': 'iets bijzonders'."
        },
        examples: ["Hebt u iets tegen de jeuk?", "Hebt u iets bijzonders gegeten?", "Nee, ik voel niets."]
      }
    ],
    inburgeringTip: {
      tr: "Hollanda sağlık sisteminde uzman doktora (specialist) gitmek için önce aile hekiminden sevk (verwijsbrief) alınır. Ayrıca Perfectum'da 'soft ketchup' kuralı ile zijn/hebben seçimi A2 yazma sınavının temelidir.",
      en: "In Dutch healthcare, you need a GP referral (verwijsbrief) for a specialist. Perfectum ('soft ketchup' + hebben/zijn) is core for A2 writing."
    }
  },
  10: {
    title: {
      tr: "10. Ünite: Bisikletçide, Anlama Kalıpları ve Geçmiş Zaman (Imperfectum)",
      en: "Chapter 10: Bike Repair, Clarifying & Simple Past (Imperfectum)"
    },
    icon: "fa-solid fa-bicycle",
    summary: {
      tr: "Bisiklet parçaları ve arızalar, duyamama/anlayamama ifadeleri (verstaan vs. begrijpen, bedoelen vs. betekenen) ve hikayeleştirilmiş geçmiş zaman (het imperfectum: düzenli, düzensiz ve modal fiiller).",
      en: "Bicycle parts and breakdowns, clarifying speech/meaning (verstaan vs. begrijpen, bedoelen vs. betekenen), and the simple past tense (het imperfectum)."
    },
    keyPatterns: [
      {
        rule: { tr: "Het Imperfectum (Düzenli, Düzensiz ve Modal Fiiller)", en: "Simple Past (Het Imperfectum: Regular, Irregular & Modals)" },
        explanation: {
          tr: "Düzenli fiillerde: tekil 'stam + te/de', çoğul 'stam + ten/den' ('soft ketchup' s, f, t, k, ch, p -> -te(n); diğerleri -> -de(n)). Düzensizler: was/waren, had/hadden, ging, kwam, zag, vond, deed. Modallar: mocht, wilde/wou, moest, kon, zou.",
          en: "Regular: singular 'stem + te/de', plural 'stem + ten/den' ('soft ketchup' -> -te(n), else -de(n)). Key irregulars: was/waren, had/hadden, ging, kwam, zag. Modals: mocht, wilde/wou, moest, kon, zou."
        },
        examples: ["Ik werkte gisteren, wij werkten. / Hij fietste naar school.", "zijn -> Ik was thuis. / hebben -> Wij hadden pech.", "mogen/willen/moeten/kunnen/zullen -> mocht, wilde, moest, kon, zou"]
      },
      {
        rule: { tr: "Perfectum vs. Imperfectum Farkı", en: "Perfectum vs. Imperfectum Usage" },
        explanation: {
          tr: "Perfectum ('Ik heb gewerkt') tamamlanmış tekil olayları ve günlük haber vermeyi anlatır. Imperfectum ('Ik werkte', 'Het was goed') geçmişteki durumları, alışkanlıkları ve hikayeleri anlatır; 'zijn/hebben/modallar' genellikle Imperfectum'da tercih edilir.",
          en: "Perfectum reports completed events/results; Imperfectum describes past states, habits, and narratives (especially common with zijn, hebben, and modal verbs)."
        },
        examples: ["Het was gisteren erg druk in de winkel.", "Ik heb mijn fiets laten repareren; de monteur zei dat de rem kapot was."]
      },
      {
        rule: { tr: "Verstaan vs. Begrijpen Farkı", en: "Verstaan vs. Begrijpen (Hear vs. Understand)" },
        explanation: {
          tr: "'Verstaan' sesi fiziksel olarak duymak/seçebilmek demektir ('Sorry, ik versta u niet goed'). 'Begrijpen' ise kelimeleri duymuş olup anlamını kavrayamamak demektir ('Ik begrijp dat woord niet').",
          en: "'Verstaan' means hearing/making out the spoken words physically. 'Begrijpen' means grasping the meaning of what was said."
        },
        examples: ["Kunt u dat herhalen? Ik versta u niet. (Ses duyulmadı)", "Ik begrijp het niet. Wat betekent 'tiptop'? (Anlamı bilinmiyor)"]
      },
      {
        rule: { tr: "Bedoelen vs. Betekenen + Bisiklet Parçaları", en: "Bedoelen vs. Betekenen & Bike Parts" },
        explanation: {
          tr: "'Bedoelen' İNSANLAR içindir (kişinin ne kastettiği), 'betekenen' KELİME/İŞARETLER içindir (ne anlama geldiği). Bisiklet: het frame, de bel, het voorlicht/achterlicht, het slot, de standaard, de ketting, de band, de rem.",
          en: "'Bedoelen' is for people (what someone means); 'betekenen' is for words/signs. Bike parts: frame, bel, voorlicht, achterlicht, slot, standaard, ketting, band, rem."
        },
        examples: ["Wat bedoelt u precies? / Wat betekent dit woord?", "Mijn fiets heeft een lekke band en het achterlicht is kapot."]
      }
    ],
    inburgeringTip: {
      tr: "'Verstaan vs. begrijpen' ve 'bedoelen vs. betekenen' ayrımları Dinleme/Dilbilgisi testlerinde sıkça ölçülür. Ayrıca Imperfectum'da 'zou/zouden' (would) ve 'moest/kon' formlarını mutlaka ezberleyin.",
      en: "Distinguish verstaan/begrijpen and bedoelen/betekenen, and master imperfectum modals (mocht, wilde, moest, kon, zou) for A2 grammar."
    }
  },
  11: {
    title: {
      tr: "11. Ünite: Doğum Günü, Tepkiler ve Dönüşlü Fiiller Rehberi",
      en: "Chapter 11: Birthday, Reactions, Reflexives & 'Elkaar' Guide"
    },
    icon: "fa-solid fa-cake-candles",
    summary: {
      tr: "Doğum günü ve kutlamalar, iş/eğitim/hobi konuşmaları, duygu tepkileri ('Wat leuk/toevallig/vervelend!'), dönüşlü fiiller (reflexieve werkwoorden), 'bij zich hebben' ve 'elkaar'.",
      en: "Birthday parties, talking about work/study/hobbies, exclamation reactions, reflexive verbs (including formal 'u'), 'bij zich hebben', and 'elkaar'."
    },
    keyPatterns: [
      {
        rule: { tr: "Dönüşlü Fiiller (Reflexieve Werkwoorden & 'U' Kuralı)", en: "Reflexive Verbs & Formal 'U'" },
        explanation: {
          tr: "Zamirler: ik -> me, jij/je -> je, u -> u veya zich, hij/zij/het -> zich, wij/we -> ons, jullie -> je, zij/ze -> zich. Resmi 'u' ile hem 'u' hem 'zich' kullanılabilir.",
          en: "Reflexive pronouns: ik me, jij je, u u/zich, hij/zij/het zich, wij ons, jullie je, zij zich. Both 'u' and 'zich' work with formal 'u'."
        },
        examples: ["Ik voel me hier helemaal thuis.", "Stelt u zich / u even voor!", "Wij bereiden ons voor op het feest."]
      },
      {
        rule: { tr: "'Bij zich hebben' & 'Elkaar'", en: "'Bij zich hebben' (With Oneself) & 'Elkaar' (Each Other)" },
        explanation: {
          tr: "Birinin yanında eşya taşımasını anlatırken 'bij + dönüşlü zamir + hebben' kullanılır (ik -> bij me, hij -> bij zich). Karşılıklılık (birbirini/birbirine) için her öznede 'elkaar' kullanılır.",
          en: "Use 'bij + reflexive pronoun + hebben' to say someone has something on them. Use 'elkaar' for 'each other'."
        },
        examples: ["Heb je een pen bij je? - Ja, ik heb mijn tas bij me.", "Hij heeft zijn telefoon bij zich.", "Kennen jullie elkaar? - Wij helpen elkaar."]
      },
      {
        rule: { tr: "Tepki İfadeleri (Reacties: Wat ...!)", en: "Exclamation Reactions (Wat leuk / toevallig / vervelend!)" },
        explanation: {
          tr: "Sohbette karşıdakinin söylediklerine kısa tepki vermek önemlidir: 'Wat leuk!', 'Wat gezellig!', 'Wat toevallig!' (Ne tesadüf!), 'Wat jammer!', 'Wat vervelend!' (Ne kötü/can sıkıcı!), 'Beterschap!', 'Veel plezier!'.",
          en: "React naturally in conversations with 'Wat leuk!', 'Wat toevallig!' (What a coincidence!), 'Wat jammer!', 'Wat vervelend!', 'Beterschap!', and 'Veel plezier!'."
        },
        examples: ["Ik ben jarig! - Gefeliciteerd! Wat gezellig!", "Ik ben ziek. - Wat vervelend, beterschap!"]
      },
      {
        rule: { tr: "İş, Eğitim, Hobi & Kutlama Kültürü", en: "Work, Study, Hobbies & Birthday Culture" },
        explanation: {
          tr: "de jarige (doğum günü sahibi), uitpakken (paket açmak), het bijbaantje (ek iş), het eigen bedrijf (kendi işi). Hollanda'da hediyeler hemen açılır ve tüm yakın aile tebrik edilir.",
          en: "de jarige (birthday person), uitpakken (unwrap), bijbaantje (part-time job). In Dutch culture, gifts are opened immediately and family members are congratulated too."
        },
        examples: ["Ik heb een bijbaantje in een bioscoop.", "De jarige pakt het cadeautje meteen uit."]
      }
    ],
    inburgeringTip: {
      tr: "Hollanda doğum günü çemberi ('de kringverjaardag') ve herkesin birbiriyle tokalaşıp aile üyelerini de tebrik etmesi, KNM sınavında en klasik kültürel sorulardandır.",
      en: "The Dutch birthday circle party ('kringverjaardag') and greeting all guests/relatives is a classic cultural topic on the KNM exam."
    }
  },
  12: {
    title: {
      tr: "12. Ünite: Yol Tarifi ve Ayrılabilen Fiiller (4 Zaman/Biçim) Rehberi",
      en: "Chapter 12: Directions & Separable Verbs (All 4 Forms) Guide"
    },
    icon: "fa-solid fa-map-location-dot",
    summary: {
      tr: "Etkinlik ve fuarlarda yol tarifi sorma/verme, duyulan rotayı kibar biçimde kontrol etme ('Dus eerst rechtdoor... Klopt dat?') ve ayrılabilen fiillerin (scheidbare werkwoorden) Presens, Imperfectum, Perfectum ve Infinitief/'te' çekimleri.",
      en: "Asking and giving directions, politely verifying a route ('Klopt dat?'), and using separable verbs across Present, Imperfectum, Perfectum, and Infinitive/'te'."
    },
    keyPatterns: [
      {
        rule: { tr: "Ayrılabilen Fiiller: Presens & Imperfectum", en: "Separable Verbs: Present & Imperfectum" },
        explanation: {
          tr: "Ana cümlede şimdiki (Presens) ve geçmiş (Imperfectum) zamanda fiilin ön eki (aan-, op-, uit-, mee-, in-, over-) ayrılıp cümlenin EN SONUNA gider!",
          en: "In main clauses in both Present and Imperfectum, the separable prefix splits off and moves to the VERY END of the clause!"
        },
        examples: ["Presens: Hij stapt bij het centraal station in.", "Imperfectum: Hij stapte bij het centraal station in.", "Ik neem een plattegrond mee. / Ik kwam Peter tegen."]
      },
      {
        rule: { tr: "Ayrılabilen Fiiller: Perfectum & Infinitief / 'te'", en: "Separable Verbs: Perfectum & Infinitive / 'te'" },
        explanation: {
          tr: "Perfectum'da 'ge-' ön ek ile kökün ARASINA girer (in + ge + stapt -> ingestapt, mee + ge + nomen -> meegenomen). Modal fiillerle bitişik mastar en sona gider (kunt instappen). 'Hoeven' ile 'te' de araya girer (in te stappen).",
          en: "In Perfectum, 'ge-' goes BETWEEN prefix and verb (ingestapt, meegenomen). With modals, the full infinitive stays together at the end; with 'hoeven', 'te' sits in between (in te stappen)."
        },
        examples: ["Perfectum: Hij is bij het station ingestapt.", "Modal: U kunt direct instappen.", "'te': U hoeft nog niet in te stappen."]
      },
      {
        rule: { tr: "Yol Tarifi Sorma & Verme Kalıpları", en: "Asking & Giving Directions" },
        explanation: {
          tr: "rechtdoor (düz), linksaf / rechtsaf slaan (sola/sağa dönmek), de hoek om (köşeyi dönmek), de trap op/af (merdivenden çık/in), oversteken (karşıya geçmek), aan de linkerkant / rechterkant (sol/sağ tarafta).",
          en: "rechtdoor (straight ahead), linksaf/rechtsaf (left/right), de trap op/af (up/down stairs), oversteken (cross), aan de linkerkant/rechterkant."
        },
        examples: ["Ga bij het stoplicht naar rechts.", "De toiletten zijn aan de linkerkant.", "Loop de gang uit tot aan de balie."]
      },
      {
        rule: { tr: "Kibar Yol Kontrolü (Route Controleren)", en: "Politely Checking & Confirming a Route" },
        explanation: {
          tr: "Tarifi doğru anladığınızdan emin olmak için: 'Bedoelt u de eerste straat links?', 'Dus eerst rechtdoor en dan rechts?', 'Klopt dat?' (Doğru mu?), 'Bedankt voor uw hulp!'.",
          en: "Double-check directions politely: 'Bedoelt u de eerste straat links?', 'Dus eerst rechtdoor en dan rechts?', 'Klopt dat?'."
        },
        examples: ["Dus eerst rechtdoor en dan de tweede straat links? - Ja, dat klopt.", "Kunt u dat nog een keer zeggen?"]
      }
    ],
    inburgeringTip: {
      tr: "Ayrılabilen fiillerde hem Present/Imperfectum'da eki sona atmayı ('ik doe de deur open') hem de Perfectum'da 'ge-'yi araya koymayı ('ik heb meegenomen') bilmek A2 yazma ve konuşma sınavında çok önemlidir.",
      en: "Remember both splitting in Present/Imperfectum and placing 'ge-' inside in Perfectum ('aangekomen', 'ingestapt')."
    }
  },
  13: {
    title: {
      tr: "13. Ünite: Ev Ziyareti, Görüş Bildirme ve Zullen (2) Belofte Rehberi",
      en: "Chapter 13: Visiting Friends, Opinions & Future Promises (Zullen 2)"
    },
    icon: "fa-solid fa-users",
    summary: {
      tr: "Arkadaş/komşu ziyareti ve hediye kültürü, havadan sudan sohbet (praten over koetjes en kalfjes) ve hava durumu, görüş sorma/bildirme ('Wat vind je van...?', 'Volgens mij...') ve 'Zullen (2)' ile söz verme (belofte).",
      en: "Visiting friends and gift etiquette, small talk and weather, asking/giving opinions ('Wat vind je van...?', 'Volgens mij...'), and making promises with 'zullen'."
    },
    keyPatterns: [
      {
        rule: { tr: "Görüş Sorma & Verme (Mening vragen en geven)", en: "Asking & Expressing Opinions" },
        explanation: {
          tr: "Soru: 'Wat vind je van...?', 'Hoe vind je...?', 'Vind je ... leuk?'. Cevap: 'Ik vind [nesne/kişi] [sıfat]', 'Volgens mij...' (Bence...), 'Ja, dat vind ik ook', 'Nee, dat vind ik niet'.",
          en: "Ask: 'Wat vind je van...?', 'Hoe vind je...?'. Express: 'Ik vind [noun] [adjective]', 'Volgens mij...', 'Ja, dat vind ik ook' / 'Nee, dat vind ik niet'."
        },
        examples: ["Wat vind je van deze film? - Ik vind hem interessant.", "Volgens mij is die buurt heel gezellig.", "Vind je dat niet duur? - Nee, dat vind ik niet."]
      },
      {
        rule: { tr: "Zullen (2) – Söz Verme (Belofte)", en: "Zullen (2) – Making Promises" },
        explanation: {
          tr: "Geleceğe yönelik söz veya güvence verirken 'ik zal / wij zullen + ... + mastar (en sonda)' kullanılır ('will' anlamında). Ayrılabilen fiillerde mastar sonda bitişik kalır.",
          en: "Use 'ik zal / wij zullen + ... + infinitive (at the end)' to make a promise ('I will...'). Separable verbs stay combined as an infinitive at the end."
        },
        examples: ["Ik zal de bloemen schuin afsnijden.", "We zullen een cadeau kopen.", "Ik zal even op de computer kijken."]
      },
      {
        rule: { tr: "Havadan Sudan Sohbet & Hava Durumu (Koetjes en kalfjes)", en: "Small Talk & Weather Expressions" },
        explanation: {
          tr: "Ziyarette küçük sohbet kalıpları: 'Welkom, kom verder!', 'Je hoeft je niet te verontschuldigen', 'Doe haar de groeten terug', 'Gelukkig!', 'Zeg dat wel!'. Hava durumu: 'Wat een weer, hè?', 'Het regent / waait / is koud'.",
          en: "Small talk: 'Kom verder', 'Je hoeft je niet te verontschuldigen', 'Doe haar de groeten', 'Zeg dat wel!'. Weather: 'Wat een weer, hè?', 'Het regent', 'de zon schijnt'."
        },
        examples: ["Wat een rotweer vandaag! - Zeg dat wel!", "Kon je het makkelijk vinden?", "Jullie moeten de groeten hebben van Bas."]
      },
      {
        rule: { tr: "Misafirlik ve Hediye Kültürü (Cadeaus)", en: "Visiting Etiquette & Bringing Gifts" },
        explanation: {
          tr: "Hollanda'da ev ziyaretine giderken genellikle çiçek (een bos bloemen — uçları verev kesilir: schuin afsnijden), çikolata (bonbons) veya şarap götürülür. Ev sahibi hediyeyi konuğun yanında açıp teşekkür eder.",
          en: "When visiting Dutch homes, bringing flowers (bloemen), chocolates (bonbons), or wine is customary; hosts open and appreciate gifts immediately."
        },
        examples: ["Alsjeblieft, ik heb iets voor jullie meegenomen.", "O, wat lekker! Dank je wel."]
      }
    ],
    inburgeringTip: {
      tr: "Konuşma sınavında görüş belirtirken 'Volgens mij...' ve 'Ik vind ... leuk/duur/gezellig' kalıplarını, söz verirken ise 'Ik zal...' yapısını doğru yerde kullanmak doğal ve akıcı A2 puanı kazandırır.",
      en: "Using 'Volgens mij...', 'Ik vind...', and promise structures ('Ik zal...') smoothly boosts Speaking exam scores."
    }
  },
  14: {
    title: {
      tr: "14. Ünite: Spor Salonu, Dolaylı Sorular ve Gelecek Zaman (Futurum)",
      en: "Chapter 14: Gym, Indirect Questions, Probability & Future Tense"
    },
    icon: "fa-solid fa-dumbbell",
    summary: {
      tr: "Spor salonu üyeliği ve fitness terimleri, dolaylı sorular (indirecte vragen — fiil EN SONDA!), 'Zullen (3)' ile olasılık ('zal wel') ve Hollandacada gelecek zamanın 3 yolu (presens + tijd, gaan, zullen).",
      en: "Gym memberships and fitness terms, indirect questions (verb at the end!), probability with 'zullen ... wel', and the 3 ways to express the future in Dutch."
    },
    keyPatterns: [
      {
        rule: { tr: "Gelecek Zamanın 3 Yolu (Het Futurum)", en: "Three Ways to Express the Future" },
        explanation: {
          tr: "1) Presens + zaman zarfı (olağan/sabit gelecek planı): 'Ik werk morgen van tien tot twee'. 2) Gaan + mastar (niyet/plan): 'Ik ga volgende week sporten'. 3) Zullen + mastar (duyuru/söz/olasılık): 'De les zal om acht uur beginnen'.",
          en: "1) Present + time phrase (scheduled future): 'Ik werk morgen...'. 2) 'Gaan' + infinitive (plan/intention). 3) 'Zullen' + infinitive (formal announcement, promise, or probability)."
        },
        examples: ["Ik werk morgen van tien tot twee. (presens + tijd)", "Ik ga morgen sporten. (plan -> gaan)", "De les zal om acht uur beginnen. (zullen)"]
      },
      {
        rule: { tr: "Dolaylı Sorular (Indirecte Vragen — Fiil En Sonda!)", en: "Indirect Questions (Verb Goes to the End!)" },
        explanation: {
          tr: "Kibar bilgi isterken: (1) Soru kelimeli sorularda soru kelimesi kalır ('Kunt u me zeggen waar de balie IS?'), (2) Evet/Hayır sorularında 'of' (-ıp -madığını) eklenir ('Weet u of de automaat op muntgeld WERKT?'). İki durumda da FİİL EN SONA GİDER!",
          en: "Polite indirect questions keep WH-words or insert 'of' (whether/if) for yes/no questions. In BOTH cases, the conjugated verb moves to the VERY END!"
        },
        examples: ["Waar is de sportschool? -> Kunt u me zeggen waar de sportschool is?", "Werkt de automaat? -> Weet u of de automaat werkt?"]
      },
      {
        rule: { tr: "Zullen (3) – Olasılık (Waarschijnlijkheid met 'wel')", en: "Zullen (3) – Probability (Often with 'wel')" },
        explanation: {
          tr: "Bir şeyin muhtemelen olacağını tahmin ederken 'zullen + ... + wel + mastar' kullanılır: 'Het zal wel lukken' (Muhtemelen hallolur / başarılır), 'Je zult morgen wel spierpijn hebben'.",
          en: "To express likelihood ('probably will'), combine 'zullen' with 'wel' and the infinitive at the end: 'Het zal wel lukken', 'Ze zullen wel komen'."
        },
        examples: ["Een jaarabonnement zal wel goedkoper zijn.", "Je conditie zal wel snel verbeteren.", "Dat zal ze wel een goed idee vinden."]
      },
      {
        rule: { tr: "Spor ve Üyelik Terimleri", en: "Gym Membership & Fitness Vocabulary" },
        explanation: {
          tr: "het abonnement (üyelik/abonelik), het lid / lid worden (üye olmak), zich inschrijven (kayıt olmak), de korting (indirim), de conditie (kondisyon), de spier / spierpijn (kas / kas ağrısı), afvallen / gewicht verliezen (kilo vermek).",
          en: "abonnement (subscription), lid worden (become a member), zich inschrijven (register), korting (discount), conditie (fitness), spierpijn (sore muscles)."
        },
        examples: ["De sportschool geeft 10 procent korting.", "Ik wil mijn conditie verbeteren en spieren versterken."]
      }
    ],
    inburgeringTip: {
      tr: "'Kunt u me zeggen waar...' ve 'Weet u misschien of...' kalıplarında fiili cümlenin sonuna atmak Inburgering Konuşma ve Yazma sınavlarında kibar iletişim ve yan cümle ustalığını gösterir.",
      en: "Sending the verb to the end in polite indirect questions ('Kunt u me zeggen waar... is?' / 'Weet u of... werkt?') earns top marks in Speaking and Writing."
    }
  },
  15: {
    title: {
      tr: "15. Ünite: Trende Yolculuk, Bağımsız 'Die / Dat' ve 'Dit / Dat is/zijn'",
      en: "Chapter 15: Train Travel, Standalone 'Die / Dat' & Introducing People/Things"
    },
    icon: "fa-solid fa-train",
    summary: {
      tr: "Tren yolculuğu, NS ve OV-chipkaart kuralları, yol manzarasını tasvir etme, bağımsız işaret zamirleri (zelfstandig die / dat) ve kişi/nesne tanıtma kalıpları ('Dit is / zijn', 'Dat is / zijn').",
      en: "Train travel, NS and OV-chipkaart routines, describing landscapes, standalone demonstrative pronouns (die/dat), and presenting people or things with dit/dat is/zijn."
    },
    keyPatterns: [
      {
        rule: { tr: "Bağımsız İşaret Zamirleri: 'Die' vs. 'Dat' (Zelfstandig)", en: "Standalone Demonstratives: 'Die' vs. 'Dat'" },
        explanation: {
          tr: "Önceki bir şeye atıf yaparken isim tekrarlanmaz: 'de'-kelimesi veya kişi -> 'die' ('Wat vind je van de kaas? Die vind ik lekker'); 'het'-kelimesi veya tüm bir cümle/fikir -> 'dat' ('Het Naardermeer? Dat is prachtig!' / 'Natuurlijk heb ik dat gedaan').",
          en: "When referring back without repeating the noun: use 'die' for 'de'-words and people ('De kaas? Die vind ik lekker'), and 'dat' for 'het'-words or an entire idea/sentence ('Natuurlijk heb ik dat gedaan')."
        },
        examples: ["Waar is Ashwini? -> Die is in de les.", "Het is een mooie bril (de bril). Die is van mijn vader.", "Je hebt koffie meegenomen, toch? -> Natuurlijk heb ik dat gedaan."]
      },
      {
        rule: { tr: "Tanıtma Kalıbı: 'Dit is / zijn' & 'Dat is / zijn'", en: "Introducing People & Things: 'Dit is/zijn', 'Dat is/zijn'" },
        explanation: {
          tr: "Birini veya bir şeyi tanıtırken artikel 'de' olsa bile DAİMA 'Dit is / Dat is' (tekil) ve 'Dit zijn / Dat zijn' (çoğul) kullanılır! ('Deze is mijn broer' DENMEZ!)",
          en: "When presenting someone or something, ALWAYS use 'Dit is / Dat is' (singular) and 'Dit zijn / Dat zijn' (plural), regardless of 'de' or 'het'—never 'Deze is'!"
        },
        examples: ["Dit is mijn vader. / Dat is mijn broer.", "Dit zijn mijn ouders. / Dat zijn mijn zussen.", "Welke film? - Dat is een documentaire."]
      },
      {
        rule: { tr: "Tren, NS ve OV-chipkaart İfadeleri", en: "Train, NS & OV-chipkaart Expressions" },
        explanation: {
          tr: "het spoor (peron hattı), overstappen (aktarma yapmak), de vertraging (gecikme), het openbaar vervoer (toplu taşıma), inchecken / uitchecken (kart okutmak / çıkışta okutmak), 'Goede reis!'.",
          en: "het spoor (track), overstappen (transfer), de vertraging (delay), inchecken/uitchecken (tap in/out with OV-chipkaart)."
        },
        examples: ["De trein vertrekt van spoor 5b.", "We moeten in Amersfoort overstappen.", "Vergeet niet uit te checken!"]
      },
      {
        rule: { tr: "Manzara ve Çevre Tasviri (Landschap)", en: "Describing Landscapes & Surroundings" },
        explanation: {
          tr: "het landschap (manzara), het natuurgebied (doğa koruma alanı), de wei (çayır), de molen (yel değirmeni), de boerderij (çiftlik), de kerktoren (kilise kulesi), 'Het ziet er mooi uit'.",
          en: "het landschap (landscape), het natuurgebied (nature reserve), de wei (meadow), de molen (windmill), 'Wat ziet dat er prachtig uit!'."
        },
        examples: ["Rechts zien we een prachtig natuurgebied.", "Vroeger stonden er hier veel molens."]
      }
    ],
    inburgeringTip: {
      tr: "Toplu taşımada inerken/binerken kart okutmak ('inchecken / uitchecken') hem ceza yememek hem de KNM sınavı için şarttır. Dilbilgisinde ise insanları tanıtırken 'Dit/Dat is...' (tekil) ve 'Dit/Dat zijn...' (çoğul) kullanmayı unutmayın.",
      en: "Always tap in and out ('inchecken / uitchecken') on Dutch transit (tested on KNM), and always introduce people with 'Dit/Dat is' or 'Dit/Dat zijn'."
    }
  },
  16: {
    title: {
      tr: "16. Ünite: Sinema, Kijkwijzer ve Sıralı Bağlaçlar (Conjuncties)",
      en: "Chapter 16: Cinema, Kijkwijzer & Coordinating Conjunctions"
    },
    icon: "fa-solid fa-film",
    summary: {
      tr: "Sinema bileti alma, film türleri ve inceleme, sıralı bağlaçlar (en, of, maar, want, dus + 'daarom' inversiyon kuralı), Kijkwijzer yaş/içerik uyarı sistemi ve geçmiş zaman düzensiz fiil tekrarı.",
      en: "Cinema culture and reviews, coordinating conjunctions (en, of, maar, want, dus vs. 'daarom' inversion), the Dutch Kijkwijzer rating system, and irregular past-tense review."
    },
    keyPatterns: [
      {
        rule: { tr: "Sıralı Bağlaçlar: 'En, Of, Maar, Want, Dus' vs. 'Daarom'", en: "Coordinating Conjunctions: En, Of, Maar, Want, Dus vs. Daarom" },
        explanation: {
          tr: "5 bağlaç cümle sırasını DEĞİŞTİRMEZ (Özne + Fiil korunur): en (ve), of (veya), maar (ama), want (çünkü), dus (bu yüzden). DİKKAT: 'Daarom' (bu nedenle) bağlaç değil zarftır, ardından İNVERSİYON (Fiil + Özne) gelir!",
          en: "en (and), of (or), maar (but), want (because), dus (so) keep normal word order (Subject + Verb). WATCH OUT: 'Daarom' triggers INVERSION (Verb + Subject)!"
        },
        examples: ["Ik ga naar huis, want ik ben moe. (normal sıra)", "Ik ben moe, dus ik ga naar huis. (normal sıra)", "Ik ben moe. Daarom ga ik naar huis. (inversiyon!)"]
      },
      {
        rule: { tr: "Kijkwijzer Sistemi (Yaş ve İçerik Uyarıları)", en: "Dutch Kijkwijzer Rating System" },
        explanation: {
          tr: "Hollanda sinema ve TV'de Kijkwijzer yaş (AL = her yaş, 6, 9, 12, 16) ve içerik simgeleri (geweld = şiddet, angst = korku, grof taalgebruik = argo/küfür) ile ebeveynleri bilgilendirir.",
          en: "Kijkwijzer warns viewers about age suitability (AL = all ages, 6, 9, 12, 16) and content warnings (violence, fear, coarse language)."
        },
        examples: ["Deze film heeft Kijkwijzer 12 voor geweld en angst.", "AL betekent: voor alle leeftijden geschikt."]
      },
      {
        rule: { tr: "Sinema, Bilet ve Film İfadeleri", en: "Cinema, Tickets & Reviews" },
        explanation: {
          tr: "ondertiteld (altyazılı), de voorstelling (seans), de rang (koltuk sınıfı), draaien (vizyonda olmak), de recensie (eleştiri), de documentaire (belgesel), 'Wat voor film is het?'.",
          en: "ondertiteld (subtitled), de voorstelling (screening), draaien (showing), de recensie (review), 'Waar gaat die film over?'."
        },
        examples: ["Welke film draait er vanavond?", "De film is Engels gesproken en Nederlands ondertiteld."]
      },
      {
        rule: { tr: "Geçmiş Zaman Tekrarı (Düzensiz Perfectum & Imperfectum)", en: "Past Tense Review: Irregular Perfectum & Imperfectum" },
        explanation: {
          tr: "16. ünite tekrarlarında sık çıkan düzensiz fiiller: kijken -> keek / gekeken, drinken -> dronk / gedronken, kopen -> kocht / gekocht, komen -> kwam / is gekomen, vergeten -> vergat / is vergeten.",
          en: "Key irregulars reviewed here: kijken (keek / gekeken), drinken (dronk / gedronken), kopen (kocht / gekocht), komen (kwam / is gekomen), vergeten (vergat / is vergeten)."
        },
        examples: ["Ik heb de film gezien. / Ik keek gisteren een documentaire.", "Ik kocht een kaartje voor de voorstelling van acht uur."]
      }
    ],
    inburgeringTip: {
      tr: "Hollanda'da yabancı filmler dublaj yapılmaz, altyazılı (ondertiteld) yayınlanır. Yazma sınavında 'want' ve 'dus'tan sonra normal sıra, 'daarom'dan sonra inversiyon yapmaya özen gösterin.",
      en: "Films in the Netherlands are subtitled ('ondertiteld'). In Writing exams, keep normal word order after 'want/dus' and invert after 'daarom'."
    }
  },
  17: {
    title: {
      tr: "17. Ünite: Ev Yaşamı, 'Er / Daar' ve 'Zijn aan het + Infinitief'",
      en: "Chapter 17: Daily Routine, 'Er / Daar' & 'Zijn aan het + Infinitive'"
    },
    icon: "fa-solid fa-couch",
    summary: {
      tr: "Ev yaşamı ve günlük rutinler, telefonda resmi/günlük konuşma kalıpları, 'Er / Daar' yer ve belirsiz özne zamirleri ('Er is...', 'Het is er druk') ve 'zijn – aan het + infinitief' ile şimdiki zaman sürekliliği.",
      en: "Daily routines and chores, telephone etiquette, 'er / daar' for indefinite subjects and locations, and 'zijn aan het + infinitive' for ongoing actions."
    },
    keyPatterns: [
      {
        rule: { tr: "Zijn – aan het + infinitief (Şu Anda Yapılan Eylem)", en: "Zijn – aan het + Infinitive (Present Continuous)" },
        explanation: {
          tr: "Tam şu anda devam etmekte olan bir eylemi vurgulamak için 'zijn + [nesne/yer] + aan het + mastar' kullanılır. Nesne veya yer bilgisi 'aan het'in ÖNÜNDE yer alır!",
          en: "Express an action in progress right now with 'zijn + [object/place] + aan het + infinitive'. Any object or place comes BEFORE 'aan het'."
        },
        examples: ["Ik ben een pizza aan het eten.", "Zij is de afwas aan het doen.", "Ik ben in de sportschool aan het hardlopen."]
      },
      {
        rule: { tr: "Er / Daar (Belirsiz Özne & Yer Zamiri)", en: "Er / Daar (Indefinite Subject & Location Replacement)" },
        explanation: {
          tr: "(1) Özne belirsizse ('bir...' / çoğul / 'geen') cümle 'Er' ile başlar: 'Er is een ongeluk gebeurd', 'Er zijn geen studenten'. (2) Vurgusuz yer zamiri ('orada') olarak 'er', vurgulu başta ise 'daar' kullanılır: 'Het is er druk'.",
          en: "(1) Indefinite subjects trigger 'Er' ('Er is een ongeluk gebeurd', 'Er komt een storm'). (2) Unstressed 'er' (or stressed 'daar') replaces a previously named location ('Ik was er ook')."
        },
        examples: ["Er is een ongeluk gebeurd. (Belirsiz özne)", "Er zijn nog drie kaartjes. / Er zijn geen bananen.", "Ik ben in Rome geweest. Ik was er ook! / Het is er druk."]
      },
      {
        rule: { tr: "Telefonda Konuşma Kuralları (Telefoongesprekken)", en: "Dutch Telephone Etiquette" },
        explanation: {
          tr: "Telefon açarken: 'Goedemorgen, met [İsminiz]'. Arayanı sormak: 'Met wie spreek ik?'. Bağlamak: 'Een ogenblikje, ik verbind u door'. Not bırakmak: 'Kan ik een boodschap achterlaten? / Kan hij mij terugbellen?'.",
          en: "Answer with 'Met [Name]'. Ask with 'Met wie spreek ik?'. 'Ik verbind u door' (putting you through), 'Kan hij mij terugbellen?'."
        },
        examples: ["Goedemorgen, met Selin Yilmaz.", "Spreek ik met meneer De Vries?", "Kunt u een boodschap achterlaten?"]
      },
      {
        rule: { tr: "Günlük Rutin & Ev İşleri (Huishoudelijke taken)", en: "Daily Routine & Household Chores" },
        explanation: {
          tr: "opstaan (kalkmak), douchen (duş almak), ontbijten (kahvaltı yapmak), lunchen (öğle yemeği yemek), het avondeten (akşam yemeği), de afwas doen / koken / schoonmaken / stofzuigen.",
          en: "opstaan, douchen, ontbijten, lunchen, het avondeten, de afwas doen, koken, schoonmaken."
        },
        examples: ["Wie doet vandaag de afwas?", "Sam vertrekt het eerst naar de universiteit."]
      }
    ],
    inburgeringTip: {
      tr: "Konuşma sınavında telefon simülasyonlarına 'Met [Adınız]' diye başlayın. Yazmada ise 'Bir kaza oldu' gibi belirsiz öznelerde mutlaka 'Er is...' yapısını ve süreklilikte 'aan het + infinitief'i kullanın.",
      en: "Always open Speaking-exam phone roleplays with 'Met [Your Name]', and use 'Er is/zijn...' for indefinite subjects."
    }
  },
  18: {
    title: {
      tr: "18. Ünite: Poliste İhbar ve Yan Cümle Bağlaçları ('Kikker' Kuralı)",
      en: "Chapter 18: At the Police, Reporting Theft & Subordinate Clauses ('Kikker')"
    },
    icon: "fa-solid fa-shield-halved",
    summary: {
      tr: "Polis karakolunda çalıntı/kayıp ihbarı (aangifte doen), banka kartı bloke etme, tavsiye isteme/verme ve yan cümle bağlaçları (onderschikkende conjuncties: omdat, zodat, dat, hoewel, terwijl, nadat, als, toen, zodra, wanneer — 'kikker' fiil sona kuralı).",
      en: "Filing a police report (aangifte doen), blocking bank cards, asking/giving advice, and subordinating conjunctions ('kikker' verb-to-end rule + main-clause inversion)."
    },
    keyPatterns: [
      {
        rule: { tr: "Yan Cümle Bağlaçları ('Kikker' Kuralı: Tüm Fiiller En Sona!)", en: "Subordinating Conjunctions ('Kikker' Rule: All Verbs to the End!)" },
        explanation: {
          tr: "omdat (çünkü), zodat (böylece), dat (-dığını/ki), hoewel (-e rağmen), terwijl (-iken), nadat (-dikten sonra), als/wanneer (eğer/-dığında), toen (-dığında, geçmişte tek olay), zodra (-ir -mez) yan cümle kurar: tüm fiiller ('kurbağa/kikker' gibi zıplayıp) yan cümlenin EN SONUNA gider!",
          en: "omdat, zodat, dat, hoewel, terwijl, nadat, als, toen, zodra, wanneer send ALL verbs in the subordinate clause (like a jumping 'kikker'/frog) to the VERY END!"
        },
        examples: ["Ik blijf hier, omdat ik honger heb.", "We wonen met vijf studenten zodat wij niet zo duur wonen.", "Toen ik met iemand praatte, was mijn portemonnee gestolen."]
      },
      {
        rule: { tr: "Yan Cümle Başta Gelirse Ana Cümlede İnversiyon!", en: "Subordinate Clause First -> Main Clause Inversion!" },
        explanation: {
          tr: "Cümle yan cümleyle (als, toen, zodra, wanneer, omdat, hoewel...) başlarsa virgülden sonra ana cümle İNVERSİYON (Fiil + Özne) ile başlar! Not: 'zodat' ile cümle başlatılmaz.",
          en: "When a sentence begins with a subordinate clause (als, toen, zodra, wanneer, omdat, hoewel...), the main clause right after the comma MUST invert (Verb + Subject)! Note: 'zodat' cannot start a sentence."
        },
        examples: ["Als ik geen eten eet, heb ik honger. (trigger + kikker + inversiyon!)", "Zodra ik een nieuwe computer koop, gaat deze kapot."]
      },
      {
        rule: { tr: "Poliste İhbar Yapma (Aangifte Doen)", en: "Filing a Police Report (Aangifte Doen)" },
        explanation: {
          tr: "'Ik wil aangifte doen van diefstal' (Hırsızlık ihbarı yapmak istiyorum), 'Mijn fiets / portemonnee is gestolen', 'het formulier invullen', 'de bankpas blokkeren', 'het identiteitsbewijs / rijbewijs'.",
          en: "'Aangifte doen van diefstal', 'Mijn fiets/portemonnee is gestolen', 'bankpas blokkeren', 'het proces-verbaal'."
        },
        examples: ["Ik wil graag aangifte doen van diefstal.", "Mijn bankpas zat in mijn portemonnee; die heb ik onmiddellijk geblokkeerd."]
      },
      {
        rule: { tr: "Tavsiye İsteme ve Verme (Advies Vragen en Geven)", en: "Asking & Giving Advice" },
        explanation: {
          tr: "Soru: 'Wat raadt u mij aan?', 'Wat kan ik het beste doen?'. Cevap: 'Je kunt het beste...', 'Ik raad je aan om ... te ...', 'In ieder geval...'.",
          en: "Ask: 'Wat raadt u mij aan?', 'Wat kan ik het beste doen?'. Advise: 'Je kunt het beste...', 'Ik raad je aan om ... te ...'."
        },
        examples: ["Wat raadt u mij aan? - Ik raad u aan om meteen aangifte te doen.", "Je kunt het beste direct je bankpas blokkeren."]
      }
    ],
    inburgeringTip: {
      tr: "Yan cümlede tüm fiilleri sona atmak ('omdat ik honger heb') ve yan cümle başta geldiğinde ana cümlede inversiyon yapmak ('Als ik niet studeer, ga ik niet slagen') A2 yazma sınavının en kritik göstergesidir.",
      en: "Sending all verbs to the end of subordinate clauses and inverting the following main clause are the hallmark of solid A2 writing proficiency."
    }
  }
};
