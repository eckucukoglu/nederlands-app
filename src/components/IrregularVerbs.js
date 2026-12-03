// src/components/IrregularVerbs.js
import React, { useState, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { speakDutch } from '../utils/speech';
import { safeParseJsonArray } from '../utils/safeStorage';
import QuizModule from './QuizModule';

// Kitaptaki listeye dayalı, özel örnek cümlelerle zenginleştirilmiş tam düzensiz fiiller veritabanı
export const irregularVerbsData = [
  { inf: "aandoen", imp: "deed aan, deden aan", perf: "aangedaan", aux: "hebben", freq: true, en: "put on", tr: "giymek, takmak",
    ex: { pres: "Ik doe een jas aan.", imp: "Hij deed een jas aan.", perf: "Ik heb een jas aangedaan." },
    exEn: { pres: "I put on a coat.", imp: "He put on a coat.", perf: "I have put on a coat." },
    exTr: { pres: "Bir ceket giyiyorum.", imp: "Bir ceket giydi.", perf: "Bir ceket giydim." } },
  { inf: "aankomen", imp: "kwam aan, kwamen aan", perf: "aangekomen", aux: "zijn", freq: true, en: "arrive", tr: "varmak, ulaşmak",
    ex: { pres: "De trein komt op tijd aan.", imp: "De trein kwam laat aan.", perf: "De trein is op tijd aangekomen." },
    exEn: { pres: "The train arrives on time.", imp: "The train arrived late.", perf: "The train has arrived on time." },
    exTr: { pres: "Tren zamanında varıyor.", imp: "Tren geç vardı.", perf: "Tren zamanında vardı." } },
  { inf: "bakken", imp: "bakte, bakten", perf: "gebakken", aux: "hebben", freq: false, en: "bake, fry", tr: "fırında pişirmek, kızartmak",
    ex: { pres: "Ik bak een taart.", imp: "Hij bakte gisteren vlees.", perf: "Wij hebben een cake gebakken." },
    exEn: { pres: "I am baking a cake.", imp: "He fried meat yesterday.", perf: "We have baked a cake." },
    exTr: { pres: "Bir pasta pişiriyorum.", imp: "Dün et kızarttı.", perf: "Bir kek pişirdik." } },
  { inf: "bederven", imp: "bedierf, bedierven", perf: "bedorven", aux: "hebben/zijn", freq: false, en: "spoil", tr: "bozulmak, mahvetmek",
    ex: { pres: "Het vlees bederft snel.", imp: "Het eten bedierf in de hitte.", perf: "De melk is bedorven." },
    exEn: { pres: "The meat spoils quickly.", imp: "The food spoiled in the heat.", perf: "The milk has spoiled." },
    exTr: { pres: "Et çabuk bozulur.", imp: "Yemek sıcakta bozuldu.", perf: "Süt bozulmuş." } },
  { inf: "beginnen", imp: "begon, begonnen", perf: "begonnen", aux: "zijn", freq: true, dialogueCore: true, en: "begin, start", tr: "başlamak",
    ex: { pres: "De les begint om negen uur.", imp: "De film begon te laat.", perf: "Het is al begonnen." },
    exEn: { pres: "The lesson starts at nine o'clock.", imp: "The movie started too late.", perf: "It has already started." },
    exTr: { pres: "Ders saat dokuzda başlıyor.", imp: "Film çok geç başladı.", perf: "Çoktan başladı." } },
  { inf: "begrijpen", imp: "begreep, begrepen", perf: "begrepen", aux: "hebben", freq: true, dialogueCore: true, en: "understand", tr: "anlamak",
    ex: { pres: "Ik begrijp deze vraag niet.", imp: "Zij begreep de leraar goed.", perf: "Heb je het begrepen?" },
    exEn: { pres: "I do not understand this question.", imp: "She understood the teacher well.", perf: "Did you understand it?" },
    exTr: { pres: "Bu soruyu anlamıyorum.", imp: "Öğretmeni iyi anladı.", perf: "Anladın mı?" } },
  { inf: "bezoeken", imp: "bezocht, bezochten", perf: "bezocht", aux: "hebben", freq: true, en: "visit", tr: "ziyaret etmek",
    ex: { pres: "Ik bezoek mijn ouders.", imp: "Hij bezocht zijn vriend.", perf: "We hebben het museum bezocht." },
    exEn: { pres: "I am visiting my parents.", imp: "He visited his friend.", perf: "We visited the museum." },
    exTr: { pres: "Anne babamı ziyaret ediyorum.", imp: "Arkadaşını ziyaret etti.", perf: "Müzeyi ziyaret ettik." } },
  { inf: "bewegen", imp: "bewoog, bewogen", perf: "bewogen", aux: "hebben", freq: true, en: "move", tr: "hareket etmek",
    ex: { pres: "De hond beweegt niet.", imp: "De takken bewogen in de wind.", perf: "Ik heb vandaag veel bewogen." },
    exEn: { pres: "The dog is not moving.", imp: "The branches moved in the wind.", perf: "I have moved a lot today." },
    exTr: { pres: "Köpek hareket etmiyor.", imp: "Dallar rüzgârda hareket etti.", perf: "Bugün çok hareket ettim." } },
  { inf: "bidden", imp: "bad, baden", perf: "gebeden", aux: "hebben", freq: true, en: "pray", tr: "dua etmek",
    ex: { pres: "Mijn oma bidt elke dag.", imp: "Ze baden voor een goede reis.", perf: "Hij heeft voor haar gebeden." },
    exEn: { pres: "My grandmother prays every day.", imp: "They prayed for a good journey.", perf: "He prayed for her." },
    exTr: { pres: "Büyükannem her gün dua eder.", imp: "İyi bir yolculuk için dua ettiler.", perf: "Onun için dua etti." } },
  { inf: "bieden", imp: "bood, boden", perf: "geboden", aux: "hebben", freq: true, en: "offer", tr: "teklif etmek",
    ex: { pres: "Ik bied honderd euro.", imp: "Hij bood me een drankje aan.", perf: "Ze hebben veel geld geboden." },
    exEn: { pres: "I offer one hundred euros.", imp: "He offered me a drink.", perf: "They offered a lot of money." },
    exTr: { pres: "Yüz avro teklif ediyorum.", imp: "Bana bir içecek ikram etti.", perf: "Çok para teklif ettiler." } },
  { inf: "bijten", imp: "beet, beten", perf: "gebeten", aux: "hebben", freq: true, en: "bite", tr: "ısırmak",
    ex: { pres: "De hond bijt niet.", imp: "De mug beet me.", perf: "De mug heeft me gebeten." },
    exEn: { pres: "The dog does not bite.", imp: "The mosquito bit me.", perf: "The mosquito has bitten me." },
    exTr: { pres: "Köpek ısırmaz.", imp: "Sivrisinek beni ısırdı.", perf: "Sivrisinek beni ısırdı." } },
  { inf: "binden", imp: "bond, bonden", perf: "gebonden", aux: "hebben", freq: true, en: "tie", tr: "bağlamak",
    ex: { pres: "Ik bind de touwen vast.", imp: "Hij bond zijn schoenen.", perf: "Ze hebben het pakket vastgebonden." },
    exEn: { pres: "I tie the ropes tight.", imp: "He tied his shoes.", perf: "They tied the package up." },
    exTr: { pres: "İpleri sıkıca bağlıyorum.", imp: "Ayakkabılarını bağladı.", perf: "Paketi bağladılar." } },
  { inf: "blazen", imp: "blies, bliezen", perf: "geblazen", aux: "hebben", freq: true, en: "blow", tr: "üflemek, esmek",
    ex: { pres: "De wind blaast hard.", imp: "Hij blies de kaarsjes uit.", perf: "De storm heeft hard geblazen." },
    exEn: { pres: "The wind is blowing hard.", imp: "He blew out the candles.", perf: "The storm has blown hard." },
    exTr: { pres: "Rüzgâr sert esiyor.", imp: "Mumları üfleyerek söndürdü.", perf: "Fırtına sert esti." } },
  { inf: "blijken", imp: "bleek, bleken", perf: "gebleken", aux: "zijn", freq: true, en: "appear", tr: "ortaya çıkmak, belli olmak",
    ex: { pres: "Het blijkt een fout te zijn.", imp: "Dat bleek een goed idee.", perf: "Het is gebleken dat hij gelijk had." },
    exEn: { pres: "It turns out to be a mistake.", imp: "That turned out to be a good idea.", perf: "It turned out that he was right." },
    exTr: { pres: "Bunun bir hata olduğu ortaya çıkıyor.", imp: "Bunun iyi bir fikir olduğu ortaya çıktı.", perf: "Haklı olduğu ortaya çıktı." } },
  { inf: "blijven", imp: "bleef, bleven", perf: "gebleven", aux: "zijn", freq: true, dialogueCore: true, en: "stay, remain", tr: "kalmak",
    ex: { pres: "Ik blijf vandaag thuis.", imp: "Hij bleef lang praten.", perf: "Wij zijn in Amsterdam gebleven." },
    exEn: { pres: "I am staying home today.", imp: "He stayed talking for a long time.", perf: "We stayed in Amsterdam." },
    exTr: { pres: "Bugün evde kalıyorum.", imp: "Uzun süre konuşmaya devam etti.", perf: "Amsterdam'da kaldık." } },
  { inf: "braden", imp: "braadde, braadden", perf: "gebraden", aux: "hebben", freq: false, en: "roast", tr: "et kızartmak, fırınlamak",
    ex: { pres: "Hij braadt het vlees in de pan.", imp: "Ze braadde een kip.", perf: "We hebben vlees gebraden." },
    exEn: { pres: "He is roasting the meat in the pan.", imp: "She roasted a chicken.", perf: "We roasted meat." },
    exTr: { pres: "Tavada eti kızartıyor.", imp: "Bir tavuk kızarttı.", perf: "Et kızarttık." } },
  { inf: "breken", imp: "brak, braken", perf: "gebroken", aux: "hebben/zijn", freq: true, en: "break", tr: "kırmak",
    ex: { pres: "Het glas breekt snel.", imp: "Ik brak mijn been.", perf: "Hij heeft het raam gebroken." },
    exEn: { pres: "The glass breaks easily.", imp: "I broke my leg.", perf: "He broke the window." },
    exTr: { pres: "Cam çabuk kırılır.", imp: "Bacağımı kırdım.", perf: "Pencereyi kırdı." } },
  { inf: "brengen", imp: "bracht, brachten", perf: "gebracht", aux: "hebben", freq: true, dialogueCore: true, en: "bring", tr: "getirmek",
    ex: { pres: "Ik breng je naar het station.", imp: "Zij bracht een taart mee.", perf: "Heb je de auto gebracht?" },
    exEn: { pres: "I am taking you to the station.", imp: "She brought a cake along.", perf: "Did you bring the car?" },
    exTr: { pres: "Seni istasyona götürüyorum.", imp: "Yanında bir pasta getirdi.", perf: "Arabayı getirdin mi?" } },
  { inf: "buigen", imp: "boog, bogen", perf: "gebogen", aux: "hebben", freq: true, en: "bend", tr: "eğilmek, bükmek",
    ex: { pres: "Hij buigt voor de koning.", imp: "De tak boog door.", perf: "Ze hebben de stang gebogen." },
    exEn: { pres: "He bows before the king.", imp: "The branch bent down.", perf: "They bent the rod." },
    exTr: { pres: "Kralın önünde eğiliyor.", imp: "Dal aşağı doğru eğildi.", perf: "Çubuğu büktüler." } },
  { inf: "denken", imp: "dacht, dachten", perf: "gedacht", aux: "hebben", freq: true, dialogueCore: true, en: "think", tr: "düşünmek",
    ex: { pres: "Ik denk aan jou.", imp: "Zij dacht dat het zondag was.", perf: "Ik heb er niet aan gedacht." },
    exEn: { pres: "I am thinking of you.", imp: "She thought it was Sunday.", perf: "I did not think of it." },
    exTr: { pres: "Seni düşünüyorum.", imp: "Pazar günü olduğunu sandı.", perf: "Bunu hiç düşünmedim." } },
  { inf: "doen", imp: "deed, deden", perf: "gedaan", aux: "hebben", freq: true, dialogueCore: true, en: "do", tr: "yapmak",
    ex: { pres: "Wat doe je morgen?", imp: "Ik deed gisteren boodschappen.", perf: "Dat heb je heel goed gedaan." },
    exEn: { pres: "What are you doing tomorrow?", imp: "I did the grocery shopping yesterday.", perf: "You did that very well." },
    exTr: { pres: "Yarın ne yapıyorsun?", imp: "Dün market alışverişi yaptım.", perf: "Bunu çok iyi yaptın." } },
  { inf: "dragen", imp: "droeg, droegen", perf: "gedragen", aux: "hebben", freq: true, dialogueCore: true, en: "carry, wear", tr: "giymek, taşımak",
    ex: { pres: "Zij draagt een mooie jas.", imp: "Hij droeg de zware doos.", perf: "Ik heb dit shirt nooit gedragen." },
    exEn: { pres: "She is wearing a nice coat.", imp: "He carried the heavy box.", perf: "I have never worn this shirt." },
    exTr: { pres: "Güzel bir ceket giyiyor.", imp: "Ağır kutuyu taşıdı.", perf: "Bu tişörtü hiç giymedim." } },
  { inf: "drijven", imp: "dreef, dreven", perf: "gedreven", aux: "hebben/zijn", freq: true, en: "float", tr: "yüzmek, suda durmak",
    ex: { pres: "Het hout drijft op het water.", imp: "De boot dreef weg.", perf: "De bal heeft op het water gedreven." },
    exEn: { pres: "The wood floats on the water.", imp: "The boat drifted away.", perf: "The ball floated on the water." },
    exTr: { pres: "Odun suyun üstünde yüzüyor.", imp: "Tekne sürüklenip gitti.", perf: "Top suyun üzerinde yüzdü." } },
  { inf: "drinken", imp: "dronk, dronken", perf: "gedronken", aux: "hebben", freq: true, dialogueCore: true, en: "drink", tr: "içmek",
    ex: { pres: "Ik drink graag koffie.", imp: "We dronken bier in het café.", perf: "Heb je genoeg water gedronken?" },
    exEn: { pres: "I like to drink coffee.", imp: "We drank beer at the café.", perf: "Have you drunk enough water?" },
    exTr: { pres: "Kahve içmeyi severim.", imp: "Kafede bira içtik.", perf: "Yeterince su içtin mi?" } },
  { inf: "druipen", imp: "droop, dropen", perf: "gedropen", aux: "hebben/zijn", freq: false, en: "drip", tr: "damlamak",
    ex: { pres: "De kraan druipt.", imp: "Het water droop van zijn haar.", perf: "De verf is gedropen." },
    exEn: { pres: "The tap is dripping.", imp: "The water dripped from his hair.", perf: "The paint has dripped." },
    exTr: { pres: "Musluk damlıyor.", imp: "Su saçlarından damlıyordu.", perf: "Boya damlamış." } },
  { inf: "eten", imp: "at, aten", perf: "gegeten", aux: "hebben", freq: true, dialogueCore: true, en: "eat", tr: "yemek",
    ex: { pres: "Wij eten vanavond pizza.", imp: "Ik at een lekkere appel.", perf: "Heb je al gegeten?" },
    exEn: { pres: "We are eating pizza tonight.", imp: "I ate a tasty apple.", perf: "Have you eaten already?" },
    exTr: { pres: "Bu akşam pizza yiyoruz.", imp: "Lezzetli bir elma yedim.", perf: "Yemek yedin mi?" } },
  { inf: "fluiten", imp: "floot, floten", perf: "gefloten", aux: "hebben", freq: false, en: "whistle", tr: "çalmak, ıslık çalmak",
    ex: { pres: "De scheidsrechter fluit.", imp: "Hij floot een liedje.", perf: "De arbiter heeft gefloten." },
    exEn: { pres: "The referee blows the whistle.", imp: "He whistled a tune.", perf: "The referee has blown the whistle." },
    exTr: { pres: "Hakem düdük çalıyor.", imp: "Bir şarkı ıslıkla çaldı.", perf: "Hakem düdüğü çaldı." } },
  { inf: "gaan", imp: "ging, gingen", perf: "gegaan", aux: "zijn", freq: true, dialogueCore: true, en: "go", tr: "gitmek",
    ex: { pres: "Ik ga naar de stad.", imp: "We gingen gisteren sporten.", perf: "Zij is naar huis gegaan." },
    exEn: { pres: "I am going to the city.", imp: "We went to work out yesterday.", perf: "She has gone home." },
    exTr: { pres: "Şehir merkezine gidiyorum.", imp: "Dün spor yapmaya gittik.", perf: "Eve gitti." } },
  { inf: "gelden", imp: "gold, golden", perf: "gegolden", aux: "hebben", freq: true, en: "apply, be valid", tr: "geçerli olmak",
    ex: { pres: "Deze regel geldt voor iedereen.", imp: "Dit ticket gold gisteren.", perf: "De wet heeft jaren gegolden." },
    exEn: { pres: "This rule applies to everyone.", imp: "This ticket was valid yesterday.", perf: "The law was in effect for years." },
    exTr: { pres: "Bu kural herkes için geçerlidir.", imp: "Bu bilet dün geçerliydi.", perf: "Yasa yıllarca geçerli oldu." } },
  { inf: "genezen", imp: "genas, genazen", perf: "genezen", aux: "hebben/zijn", freq: false, en: "cure, heal", tr: "iyileşmek, iyileştirmek",
    ex: { pres: "De arts geneest de patiënt.", imp: "De wond genas snel.", perf: "Hij is volledig genezen." },
    exEn: { pres: "The doctor heals the patient.", imp: "The wound healed quickly.", perf: "He has completely recovered." },
    exTr: { pres: "Doktor hastayı iyileştiriyor.", imp: "Yara çabuk iyileşti.", perf: "Tamamen iyileşti." } },
  { inf: "geven", imp: "gaf, gaven", perf: "gegeven", aux: "hebben", freq: true, dialogueCore: true, en: "give", tr: "vermek",
    ex: { pres: "Ik geef hem een cadeau.", imp: "Hij gaf me zijn telefoonnummer.", perf: "Wat heb je haar gegeven?" },
    exEn: { pres: "I am giving him a gift.", imp: "He gave me his phone number.", perf: "What did you give her?" },
    exTr: { pres: "Ona bir hediye veriyorum.", imp: "Bana telefon numarasını verdi.", perf: "Ona ne verdin?" } },
  { inf: "gieten", imp: "goot, goten", perf: "gegoten", aux: "hebben", freq: true, en: "pour", tr: "dökmek",
    ex: { pres: "Hij giet water in het glas.", imp: "Het goot van de regen.", perf: "Ze hebben beton gegoten." },
    exEn: { pres: "He pours water into the glass.", imp: "It was pouring with rain.", perf: "They have poured concrete." },
    exTr: { pres: "Bardağa su döküyor.", imp: "Yağmur bardaktan boşanırcasına yağıyordu.", perf: "Beton döktüler." } },
  { inf: "glijden", imp: "gleed, gleden", perf: "gegleden", aux: "zijn", freq: true, en: "slip, slide", tr: "kaymak",
    ex: { pres: "De jongen glijdt over het ijs.", imp: "Hij gleed uit op de trap.", perf: "De auto is gegleden." },
    exEn: { pres: "The boy is sliding on the ice.", imp: "He slipped on the stairs.", perf: "The car skidded." },
    exTr: { pres: "Çocuk buzun üzerinde kayıyor.", imp: "Merdivende ayağı kaydı.", perf: "Araba kaydı." } },
  { inf: "graven", imp: "groef, groeven", perf: "gegraven", aux: "hebben", freq: false, en: "dig", tr: "kazmak",
    ex: { pres: "De hond graaft een gat.", imp: "Ze groeven een diepe kuil.", perf: "We hebben een gat gegraven." },
    exEn: { pres: "The dog is digging a hole.", imp: "They dug a deep pit.", perf: "We have dug a hole." },
    exTr: { pres: "Köpek bir çukur kazıyor.", imp: "Derin bir çukur kazdılar.", perf: "Bir çukur kazdık." } },
  { inf: "grijpen", imp: "greep, grepen", perf: "gegrepen", aux: "hebben", freq: true, en: "grab", tr: "kapmak, yakalamak",
    ex: { pres: "Hij grijpt zijn kans.", imp: "De kat greep de muis.", perf: "De politie heeft de dief gegrepen." },
    exEn: { pres: "He seizes his chance.", imp: "The cat caught the mouse.", perf: "The police have caught the thief." },
    exTr: { pres: "Fırsatını yakalıyor.", imp: "Kedi fareyi yakaladı.", perf: "Polis hırsızı yakaladı." } },
  { inf: "hangen", imp: "hing, hingen", perf: "gehangen", aux: "hebben", freq: true, en: "hang", tr: "asmak, asılı durmak",
    ex: { pres: "De jas hangt in de hal.", imp: "Het schilderij hing scheef.", perf: "Ik heb de lamp opgehangen." },
    exEn: { pres: "The coat is hanging in the hallway.", imp: "The painting hung crookedly.", perf: "I hung up the lamp." },
    exTr: { pres: "Ceket koridorda asılı duruyor.", imp: "Tablo eğri asılıydı.", perf: "Lambayı astım." } },
  { inf: "hebben", imp: "had, hadden", perf: "gehad", aux: "hebben", freq: true, dialogueCore: true, en: "have", tr: "sahip olmak",
    ex: { pres: "Ik heb een vraag.", imp: "Wij hadden gisteren geen tijd.", perf: "Ik heb een drukke dag gehad." },
    exEn: { pres: "I have a question.", imp: "We had no time yesterday.", perf: "I have had a busy day." },
    exTr: { pres: "Bir sorum var.", imp: "Dün hiç vaktimiz yoktu.", perf: "Yoğun bir gün geçirdim." } },
  { inf: "helpen", imp: "hielp, hielpen", perf: "geholpen", aux: "hebben", freq: true, dialogueCore: true, en: "help", tr: "yardım etmek",
    ex: { pres: "Kan je me even helpen?", imp: "Zij hielp mij met de oefening.", perf: "Bedankt dat je me hebt geholpen." },
    exEn: { pres: "Can you help me for a moment?", imp: "She helped me with the exercise.", perf: "Thank you for helping me." },
    exTr: { pres: "Bana biraz yardım edebilir misin?", imp: "Alıştırmada bana yardım etti.", perf: "Bana yardım ettiğin için teşekkürler." } },
  { inf: "heten", imp: "heette, heetten", perf: "geheten", aux: "hebben", freq: true, en: "be called", tr: "adı olmak, adlandırılmak",
    ex: { pres: "Hoe heet je?", imp: "Mijn vader heette Jan.", perf: "Hij heeft altijd zo geheten." },
    exEn: { pres: "What is your name?", imp: "My father was called Jan.", perf: "He has always been called that." },
    exTr: { pres: "Adın ne?", imp: "Babamın adı Jan'dı.", perf: "Her zaman bu adla anıldı." } },
  { inf: "houden", imp: "hield, hielden", perf: "gehouden", aux: "hebben", freq: true, dialogueCore: true, en: "hold, like (van)", tr: "tutmak, sevmek (van)",
    ex: { pres: "Ik hou van chocolade.", imp: "Hij hield de deur open.", perf: "Ik heb altijd van katten gehouden." },
    exEn: { pres: "I love chocolate.", imp: "He held the door open.", perf: "I have always loved cats." },
    exTr: { pres: "Çikolatayı severim.", imp: "Kapıyı açık tuttu.", perf: "Kedileri her zaman sevmişimdir." } },
  { inf: "jagen", imp: "jaagde, jaagden / joeg, joegen", perf: "gejaagd", aux: "hebben", freq: true, en: "hunt", tr: "avlamak, kovalamak",
    ex: { pres: "De kat jaagt op muizen.", imp: "De hond joeg de kat weg.", perf: "Ze hebben op herten gejaagd." },
    exEn: { pres: "The cat hunts mice.", imp: "The dog chased the cat away.", perf: "They hunted deer." },
    exTr: { pres: "Kedi fareleri avlar.", imp: "Köpek kediyi kovaladı.", perf: "Geyik avladılar." } },
  { inf: "kiezen", imp: "koos, kozen", perf: "gekozen", aux: "hebben", freq: true, dialogueCore: true, en: "choose", tr: "seçmek",
    ex: { pres: "Ik kies de rode auto.", imp: "Ze kozen een leuk restaurant.", perf: "Welke film heb je gekozen?" },
    exEn: { pres: "I choose the red car.", imp: "They chose a nice restaurant.", perf: "Which movie did you choose?" },
    exTr: { pres: "Kırmızı arabayı seçiyorum.", imp: "Güzel bir restoran seçtiler.", perf: "Hangi filmi seçtin?" } },
  { inf: "kijken", imp: "keek, keken", perf: "gekeken", aux: "hebben", freq: true, dialogueCore: true, en: "look", tr: "bakmak, izlemek",
    ex: { pres: "Ik kijk naar een serie.", imp: "We keken gisteren tv.", perf: "Ik heb die documentaire al gekeken." },
    exEn: { pres: "I am watching a series.", imp: "We watched TV yesterday.", perf: "I have already watched that documentary." },
    exTr: { pres: "Bir dizi izliyorum.", imp: "Dün televizyon izledik.", perf: "O belgeseli çoktan izledim." } },
  { inf: "klimmen", imp: "klom, klommen", perf: "geklommen", aux: "hebben/zijn", freq: true, en: "climb", tr: "tırmanmak",
    ex: { pres: "De kat klimt in de boom.", imp: "De jongen klom over het hek.", perf: "Hij is naar de top geklommen." },
    exEn: { pres: "The cat climbs the tree.", imp: "The boy climbed over the fence.", perf: "He has climbed to the top." },
    exTr: { pres: "Kedi ağaca tırmanıyor.", imp: "Çocuk çitin üzerinden tırmandı.", perf: "Zirveye tırmandı." } },
  { inf: "klinken", imp: "klonk, klonken", perf: "geklonken", aux: "hebben", freq: true, en: "sound", tr: "ses çıkarmak, kulağa gelmek",
    ex: { pres: "Dat klinkt erg goed.", imp: "De bel klonk luid.", perf: "Het heeft vreemd geklonken." },
    exEn: { pres: "That sounds very good.", imp: "The bell sounded loud.", perf: "It sounded strange." },
    exTr: { pres: "Kulağa çok iyi geliyor.", imp: "Zil yüksek sesle çaldı.", perf: "Kulağa tuhaf geldi." } },
  { inf: "komen", imp: "kwam, kwamen", perf: "gekomen", aux: "zijn", freq: true, dialogueCore: true, en: "come", tr: "gelmek",
    ex: { pres: "Hij komt morgen op bezoek.", imp: "Ik kwam gisteren te laat.", perf: "Ze is niet naar school gekomen." },
    exEn: { pres: "He is coming to visit tomorrow.", imp: "I arrived too late yesterday.", perf: "She did not come to school." },
    exTr: { pres: "Yarın ziyarete geliyor.", imp: "Dün geç kaldım.", perf: "Okula gelmedi." } },
  { inf: "kopen", imp: "kocht, kochten", perf: "gekocht", aux: "hebben", freq: true, dialogueCore: true, en: "buy", tr: "satın almak",
    ex: { pres: "Ik koop verse groenten.", imp: "Hij kocht een nieuw huis.", perf: "Wat heb je in de stad gekocht?" },
    exEn: { pres: "I am buying fresh vegetables.", imp: "He bought a new house.", perf: "What did you buy in the city?" },
    exTr: { pres: "Taze sebze satın alıyorum.", imp: "Yeni bir ev satın aldı.", perf: "Şehirde ne satın aldın?" } },
  { inf: "krijgen", imp: "kreeg, kregen", perf: "gekregen", aux: "hebben", freq: true, dialogueCore: true, en: "get, receive", tr: "almak, edinmek",
    ex: { pres: "Ik krijg een mooi cadeau.", imp: "We kregen veel korting.", perf: "Ik heb je e-mail gekregen." },
    exEn: { pres: "I am getting a nice gift.", imp: "We got a big discount.", perf: "I have received your email." },
    exTr: { pres: "Güzel bir hediye alıyorum.", imp: "Çok indirim aldık.", perf: "E-postanı aldım." } },
  { inf: "krimpen", imp: "kromp, krompen", perf: "gekrompen", aux: "zijn", freq: false, en: "shrink", tr: "küçülmek, çekmek",
    ex: { pres: "Dit shirt krimpt in de was.", imp: "Mijn trui kromp in de hete was.", perf: "De broek is gekrompen." },
    exEn: { pres: "This shirt shrinks in the wash.", imp: "My sweater shrank in the hot wash.", perf: "The trousers have shrunk." },
    exTr: { pres: "Bu tişört yıkamada çeker.", imp: "Kazağım sıcak yıkamada çekti.", perf: "Pantolon çekmiş." } },
  { inf: "kruipen", imp: "kroop, kropen", perf: "gekropen", aux: "hebben/zijn", freq: true, en: "crawl", tr: "emeklemek",
    ex: { pres: "De baby kruipt over de vloer.", imp: "Een spin kroop over de muur.", perf: "De kat is onder het bed gekropen." },
    exEn: { pres: "The baby crawls across the floor.", imp: "A spider crawled across the wall.", perf: "The cat crawled under the bed." },
    exTr: { pres: "Bebek yerde emekliyor.", imp: "Bir örümcek duvarda süründü.", perf: "Kedi yatağın altına girdi." } },
  { inf: "kunnen", imp: "kon, konden", perf: "gekund", aux: "hebben", freq: true, dialogueCore: true, en: "be able", tr: "-ebilmek",
    ex: { pres: "Ik kan niet komen.", imp: "Hij kon het adres niet vinden.", perf: "Ik heb dat vroeger wel gekund." },
    exEn: { pres: "I cannot come.", imp: "He could not find the address.", perf: "I used to be able to do that." },
    exTr: { pres: "Gelemem.", imp: "Adresi bulamadı.", perf: "Eskiden bunu yapabiliyordum." } },
  { inf: "lachen", imp: "lachte, lachten", perf: "gelachen", aux: "hebben", freq: true, dialogueCore: true, en: "laugh", tr: "gülmek",
    ex: { pres: "Zij lacht heel hard.", imp: "We lachten om zijn grapje.", perf: "Ik heb gisteren veel gelachen." },
    exEn: { pres: "She laughs very loudly.", imp: "We laughed at his joke.", perf: "I laughed a lot yesterday." },
    exTr: { pres: "Çok yüksek sesle gülüyor.", imp: "Şakasına güldük.", perf: "Dün çok güldüm." } },
  { inf: "laten", imp: "liet, lieten", perf: "gelaten", aux: "hebben", freq: true, dialogueCore: true, en: "let", tr: "bırakmak, izin vermek",
    ex: { pres: "Ik laat de hond buiten.", imp: "Zij liet de deur open.", perf: "Hij heeft zijn tas in de auto gelaten." },
    exEn: { pres: "I let the dog outside.", imp: "She left the door open.", perf: "He left his bag in the car." },
    exTr: { pres: "Köpeği dışarı bırakıyorum.", imp: "Kapıyı açık bıraktı.", perf: "Çantasını arabada bıraktı." } },
  { inf: "lezen", imp: "las, lazen", perf: "gelezen", aux: "hebben", freq: true, dialogueCore: true, en: "read", tr: "okumak",
    ex: { pres: "Ik lees de krant.", imp: "Zij las een goed boek.", perf: "Heb je dit bericht al gelezen?" },
    exEn: { pres: "I am reading the newspaper.", imp: "She read a good book.", perf: "Have you read this message yet?" },
    exTr: { pres: "Gazeteyi okuyorum.", imp: "İyi bir kitap okudu.", perf: "Bu mesajı okudun mu?" } },
  { inf: "liegen", imp: "loog, logen", perf: "gelogen", aux: "hebben", freq: false, en: "lie", tr: "yalan söylemek",
    ex: { pres: "Je liegt tegen me.", imp: "Hij loog over zijn leeftijd.", perf: "Hij heeft nooit gelogen." },
    exEn: { pres: "You are lying to me.", imp: "He lied about his age.", perf: "He has never lied." },
    exTr: { pres: "Bana yalan söylüyorsun.", imp: "Yaşı hakkında yalan söyledi.", perf: "Hiç yalan söylemedi." } },
  { inf: "liggen", imp: "lag, lagen", perf: "gelegen", aux: "hebben", freq: true, dialogueCore: true, en: "lie", tr: "yatmak, bulunmak",
    ex: { pres: "De kat ligt op de bank.", imp: "Ik lag gisteren vroeg in bed.", perf: "Het boek heeft hier de hele dag gelegen." },
    exEn: { pres: "The cat is lying on the sofa.", imp: "I was in bed early yesterday.", perf: "The book has been lying here all day." },
    exTr: { pres: "Kedi kanepede yatıyor.", imp: "Dün erken yataktaydım.", perf: "Kitap bütün gün burada durdu." } },
  { inf: "lijden", imp: "leed, leden", perf: "geleden", aux: "hebben", freq: true, en: "suffer", tr: "acı çekmek",
    ex: { pres: "Hij lijdt veel pijn.", imp: "De bevolking leed honger.", perf: "Ze hebben veel geleden." },
    exEn: { pres: "He suffers a lot of pain.", imp: "The population suffered hunger.", perf: "They have suffered a lot." },
    exTr: { pres: "Çok acı çekiyor.", imp: "Halk açlık çekti.", perf: "Çok acı çektiler." } },
  { inf: "lijken", imp: "leek, leken", perf: "geleken", aux: "hebben", freq: true, dialogueCore: true, en: "appear, seem", tr: "benzemek, görünmek",
    ex: { pres: "Je lijkt op je vader.", imp: "Het leek wel zomer gisteren.", perf: "Het heeft erop geleken." },
    exEn: { pres: "You look like your father.", imp: "It felt like summer yesterday.", perf: "It seemed like it." },
    exTr: { pres: "Babana benziyorsun.", imp: "Dün yaz gibiydi.", perf: "Öyle görünüyordu." } },
  { inf: "lopen", imp: "liep, liepen", perf: "gelopen", aux: "hebben/zijn", freq: true, dialogueCore: true, en: "walk", tr: "yürümek",
    ex: { pres: "Wij lopen naar het station.", imp: "Hij liep heel snel.", perf: "Ik heb tien kilometer gelopen." },
    exEn: { pres: "We are walking to the station.", imp: "He walked very fast.", perf: "I walked ten kilometers." },
    exTr: { pres: "İstasyona yürüyoruz.", imp: "Çok hızlı yürüdü.", perf: "On kilometre yürüdüm." } },
  { inf: "moeten", imp: "moest, moesten", perf: "gemoeten", aux: "hebben", freq: true, dialogueCore: true, en: "must, should", tr: "zorunda olmak",
    ex: { pres: "Ik moet nu weg.", imp: "We moesten lang wachten.", perf: "Dat heeft gemoeten." },
    exEn: { pres: "I have to leave now.", imp: "We had to wait a long time.", perf: "That had to be done." },
    exTr: { pres: "Şimdi gitmem gerekiyor.", imp: "Uzun süre beklemek zorunda kaldık.", perf: "Bunun yapılması gerekti." } },
  { inf: "mogen", imp: "mocht, mochten", perf: "gemogen", aux: "hebben", freq: true, dialogueCore: true, en: "be allowed to", tr: "izinli olmak",
    ex: { pres: "Mag ik hier parkeren?", imp: "Hij mocht niet naar het feest.", perf: "Ik heb dat nooit gemogen." },
    exEn: { pres: "May I park here?", imp: "He was not allowed to go to the party.", perf: "I was never allowed to do that." },
    exTr: { pres: "Buraya park edebilir miyim?", imp: "Partiye gitmesine izin verilmedi.", perf: "Buna hiç iznim olmadı." } },
  { inf: "nemen", imp: "nam, namen", perf: "genomen", aux: "hebben", freq: true, dialogueCore: true, en: "take", tr: "almak",
    ex: { pres: "Ik neem een kopje thee.", imp: "Ze nam de bus naar huis.", perf: "Wie heeft de laatste koek genomen?" },
    exEn: { pres: "I will take a cup of tea.", imp: "She took the bus home.", perf: "Who took the last cookie?" },
    exTr: { pres: "Bir fincan çay alıyorum.", imp: "Eve otobüsle gitti.", perf: "Son kurabiyeyi kim aldı?" } },
  { inf: "ontbijten", imp: "ontbeet, ontbeten", perf: "ontbeten", aux: "hebben", freq: false, en: "have breakfast", tr: "kahvaltı etmek",
    ex: { pres: "Ik ontbijt om acht uur.", imp: "Hij ontbeet snel.", perf: "We hebben al ontbeten." },
    exEn: { pres: "I have breakfast at eight o'clock.", imp: "He had breakfast quickly.", perf: "We have already had breakfast." },
    exTr: { pres: "Saat sekizde kahvaltı yapıyorum.", imp: "Hızlıca kahvaltı yaptı.", perf: "Çoktan kahvaltı yaptık." } },
  { inf: "overlijden", imp: "overleed, overleden", perf: "overleden", aux: "zijn", freq: false, en: "pass away", tr: "vefat etmek",
    ex: { pres: "Zijn opa overlijdt op hoge leeftijd.", imp: "Haar kat overleed vorig jaar.", perf: "Zijn vader is vorig jaar overleden." },
    exEn: { pres: "His grandfather passes away at an old age.", imp: "Her cat passed away last year.", perf: "His father passed away last year." },
    exTr: { pres: "Büyükbabası ileri yaşta vefat ediyor.", imp: "Kedisi geçen yıl öldü.", perf: "Babası geçen yıl vefat etti." } },
  { inf: "plegen", imp: "placht, plachten", perf: "---", aux: "hebben", freq: true, en: "be in the habit of", tr: "adet edinmek, alışkanlığı olmak",
    ex: { pres: "Hij pleegt vroeg op te staan.", imp: "Hij placht vaak te wandelen.", perf: "---" },
    exEn: { pres: "He is in the habit of getting up early.", imp: "He used to walk often.", perf: "---" },
    exTr: { pres: "Erken kalkmayı adet edinmiştir.", imp: "Sık sık yürüyüş yapardı.", perf: "---" } },
  { inf: "rijden", imp: "reed, reden", perf: "gereden", aux: "hebben/zijn", freq: true, dialogueCore: true, en: "ride, drive", tr: "sürmek",
    ex: { pres: "Ik rijd in een snelle auto.", imp: "Wij reden gisteren naar zee.", perf: "Heb je weleens in een vrachtwagen gereden?" },
    exEn: { pres: "I am driving a fast car.", imp: "We drove to the sea yesterday.", perf: "Have you ever driven a truck?" },
    exTr: { pres: "Hızlı bir araba sürüyorum.", imp: "Dün denize doğru araba sürdük.", perf: "Hiç kamyon sürdün mü?" } },
  { inf: "rijzen", imp: "rees, rezen", perf: "gerezen", aux: "zijn", freq: false, en: "rise", tr: "yükselmek",
    ex: { pres: "De mist rijst op.", imp: "Het deeg rees omhoog.", perf: "De spanning is gerezen." },
    exEn: { pres: "The mist is rising.", imp: "The dough rose up.", perf: "The tension has risen." },
    exTr: { pres: "Sis yükseliyor.", imp: "Hamur kabardı.", perf: "Gerginlik yükseldi." } },
  { inf: "roepen", imp: "riep, riepen", perf: "geroepen", aux: "hebben", freq: true, dialogueCore: true, en: "call", tr: "bağırmak, seslenmek",
    ex: { pres: "De leraar roept mijn naam.", imp: "Ik riep je gisteren nog.", perf: "Heeft iemand de politie geroepen?" },
    exEn: { pres: "The teacher calls my name.", imp: "I called out to you just yesterday.", perf: "Has someone called the police?" },
    exTr: { pres: "Öğretmen adımı sesleniyor.", imp: "Dün sana seslenmiştim.", perf: "Biri polisi çağırdı mı?" } },
  { inf: "ruiken", imp: "rook, roken", perf: "geroken", aux: "hebben", freq: true, en: "smell", tr: "koklamak, kokmak",
    ex: { pres: "De bloem ruikt lekker.", imp: "Hij rook gas in de keuken.", perf: "Heb je de soep geroken?" },
    exEn: { pres: "The flower smells nice.", imp: "He smelled gas in the kitchen.", perf: "Did you smell the soup?" },
    exTr: { pres: "Çiçek güzel kokuyor.", imp: "Mutfakta gaz kokusu aldı.", perf: "Çorbayı kokladın mı?" } },
  { inf: "scheiden", imp: "scheidde, scheidden", perf: "gescheiden", aux: "hebben/zijn", freq: true, en: "separate", tr: "ayırmak, boşanmak",
    ex: { pres: "Ze scheiden het afval.", imp: "Ze scheidden vorig jaar.", perf: "Ze zijn van elkaar gescheiden." },
    exEn: { pres: "They separate the waste.", imp: "They divorced last year.", perf: "They have separated from each other." },
    exTr: { pres: "Çöpleri ayırıyorlar.", imp: "Geçen yıl boşandılar.", perf: "Birbirlerinden boşandılar." } },
  { inf: "schenken", imp: "schonk, schonken", perf: "geschonken", aux: "hebben", freq: true, en: "pour, give", tr: "ikram etmek, dökmek",
    ex: { pres: "Ik schenk wat thee in.", imp: "Hij schonk haar een glas wijn.", perf: "Ze hebben geld geschonken." },
    exEn: { pres: "I am pouring some tea.", imp: "He poured her a glass of wine.", perf: "They donated money." },
    exTr: { pres: "Biraz çay koyuyorum.", imp: "Ona bir kadeh şarap ikram etti.", perf: "Para bağışladılar." } },
  { inf: "scheppen", imp: "schiep, schiepen", perf: "geschapen", aux: "hebben", freq: true, en: "create", tr: "yaratmak, oluşturmak",
    ex: { pres: "God schiep de hemel.", imp: "De kunstenaar schiep een meesterwerk.", perf: "Dit heeft nieuwe kansen geschapen." },
    exEn: { pres: "God created heaven.", imp: "The artist created a masterpiece.", perf: "This has created new opportunities." },
    exTr: { pres: "Tanrı gökyüzünü yarattı.", imp: "Sanatçı bir başyapıt yarattı.", perf: "Bu yeni fırsatlar yarattı." } },
  { inf: "scheren", imp: "schoor, schoren", perf: "geschoren", aux: "hebben", freq: false, en: "shave", tr: "tıraş olmak",
    ex: { pres: "Hij scheert zijn baard.", imp: "Hij schoor zich elke ochtend.", perf: "Hij heeft zich geschoren." },
    exEn: { pres: "He shaves his beard.", imp: "He shaved every morning.", perf: "He has shaved." },
    exTr: { pres: "Sakalını tıraş ediyor.", imp: "Her sabah tıraş olurdu.", perf: "Tıraş oldu." } },
  { inf: "schieten", imp: "schoot, schoten", perf: "geschoten", aux: "hebben/zijn", freq: true, en: "shoot", tr: "ateş etmek, vurmak",
    ex: { pres: "De spits schiet op doel.", imp: "De soldaat schoot in de lucht.", perf: "Hij heeft een doelpunt geschoten." },
    exEn: { pres: "The striker shoots at the goal.", imp: "The soldier shot into the air.", perf: "He scored a goal." },
    exTr: { pres: "Forvet kaleye şut çekiyor.", imp: "Asker havaya ateş etti.", perf: "Bir gol attı." } },
  { inf: "schijnen", imp: "scheen, schenen", perf: "geschenen", aux: "hebben", freq: true, dialogueCore: true, en: "shine, appear", tr: "parlamak, görünmek",
    ex: { pres: "De zon schijnt vandaag.", imp: "De maan scheen fel.", perf: "Het heeft de hele dag geschenen." },
    exEn: { pres: "The sun is shining today.", imp: "The moon shone brightly.", perf: "It has shone all day." },
    exTr: { pres: "Bugün güneş parlıyor.", imp: "Ay parlak bir şekilde parlıyordu.", perf: "Bütün gün parladı." } },
  { inf: "schrijven", imp: "schreef, schreven", perf: "geschreven", aux: "hebben", freq: true, dialogueCore: true, en: "write", tr: "yazmak",
    ex: { pres: "Ik schrijf een brief.", imp: "Hij schreef een mooi boek.", perf: "Heb je het adres opgeschreven?" },
    exEn: { pres: "I am writing a letter.", imp: "He wrote a nice book.", perf: "Did you write down the address?" },
    exTr: { pres: "Bir mektup yazıyorum.", imp: "Güzel bir kitap yazdı.", perf: "Adresi yazdın mı?" } },
  { inf: "schrikken", imp: "schrok, schrokken", perf: "geschrokken", aux: "zijn", freq: true, en: "be shocked", tr: "korkmak, ürkmek",
    ex: { pres: "Ik schrik van dat harde geluid.", imp: "Het kind schrok van de hond.", perf: "Ik ben erg geschrokken." },
    exEn: { pres: "I am startled by that loud noise.", imp: "The child was frightened by the dog.", perf: "I got very scared." },
    exTr: { pres: "O yüksek sesten irkiliyorum.", imp: "Çocuk köpekten korktu.", perf: "Çok korktum." } },
  { inf: "schuiven", imp: "schoof, schoven", perf: "geschoven", aux: "hebben/zijn", freq: true, en: "push, shove", tr: "itmek, kaydırmak",
    ex: { pres: "Hij schuift de stoel aan tafel.", imp: "Ze schoof het gordijn open.", perf: "De kast is naar voren geschoven." },
    exEn: { pres: "He pushes the chair up to the table.", imp: "She slid the curtain open.", perf: "The cabinet has been pushed forward." },
    exTr: { pres: "Sandalyeyi masaya yaklaştırıyor.", imp: "Perdeyi kaydırıp açtı.", perf: "Dolap öne doğru itilmiş." } },
  { inf: "slaan", imp: "sloeg, sloegen", perf: "geslagen", aux: "hebben", freq: true, en: "hit", tr: "vurmak, dövmek",
    ex: { pres: "De klok slaat twaalf uur.", imp: "Hij sloeg de bal weg.", perf: "Hij heeft op de bal geslagen." },
    exEn: { pres: "The clock strikes twelve.", imp: "He hit the ball away.", perf: "He hit the ball." },
    exTr: { pres: "Saat on ikiyi vuruyor.", imp: "Topa vurup uzaklaştırdı.", perf: "Topa vurdu." } },
  { inf: "slapen", imp: "sliep, sliepen", perf: "geslapen", aux: "hebben", freq: true, dialogueCore: true, en: "sleep", tr: "uyumak",
    ex: { pres: "Ik slaap altijd acht uur.", imp: "Zij sliep heel slecht.", perf: "Heb je lekker geslapen?" },
    exEn: { pres: "I always sleep eight hours.", imp: "She slept very poorly.", perf: "Did you sleep well?" },
    exTr: { pres: "Her zaman sekiz saat uyurum.", imp: "Çok kötü uyudu.", perf: "İyi uyudun mu?" } },
  { inf: "sluiten", imp: "sloot, sloten", perf: "gesloten", aux: "hebben", freq: true, dialogueCore: true, en: "close", tr: "kapatmak",
    ex: { pres: "De winkel sluit om zes uur.", imp: "Hij sloot de deur.", perf: "Hij heeft de deur gesloten." },
    exEn: { pres: "The shop closes at six o'clock.", imp: "He closed the door.", perf: "He has closed the door." },
    exTr: { pres: "Dükkân saat altıda kapanıyor.", imp: "Kapıyı kapattı.", perf: "Kapıyı kapattı." } },
  { inf: "smelten", imp: "smolt, smolten", perf: "gesmolten", aux: "hebben/zijn", freq: false, en: "melt", tr: "erimek",
    ex: { pres: "Het ijs smelt in de zon.", imp: "De sneeuw smolt snel.", perf: "Het ijs is gesmolten." },
    exEn: { pres: "The ice melts in the sun.", imp: "The snow melted quickly.", perf: "The ice has melted." },
    exTr: { pres: "Buz güneşte eriyor.", imp: "Kar çabuk eridi.", perf: "Buz erimiş." } },
  { inf: "snijden", imp: "sneed, sneden", perf: "gesneden", aux: "hebben", freq: true, dialogueCore: true, en: "cut", tr: "kesmek",
    ex: { pres: "Ik snijd de groenten.", imp: "Ze sneed het brood.", perf: "Ik heb mijn vinger gesneden." },
    exEn: { pres: "I am cutting the vegetables.", imp: "She sliced the bread.", perf: "I cut my finger." },
    exTr: { pres: "Sebzeleri kesiyorum.", imp: "Ekmeği kesti.", perf: "Parmağımı kestim." } },
  { inf: "spreken", imp: "sprak, spraken", perf: "gesproken", aux: "hebben", freq: true, dialogueCore: true, en: "speak", tr: "konuşmak",
    ex: { pres: "Ik spreek Nederlands.", imp: "We spraken over de vakantie.", perf: "Heb je met hem gesproken?" },
    exEn: { pres: "I speak Dutch.", imp: "We talked about the vacation.", perf: "Have you spoken with him?" },
    exTr: { pres: "Hollandaca konuşuyorum.", imp: "Tatil hakkında konuştuk.", perf: "Onunla konuştun mu?" } },
  { inf: "springen", imp: "sprong, sprongen", perf: "gesprongen", aux: "hebben/zijn", freq: true, en: "jump", tr: "zıplamak",
    ex: { pres: "De kat springt op tafel.", imp: "Hij sprong in het water.", perf: "Het glas is gesprongen." },
    exEn: { pres: "The cat jumps onto the table.", imp: "He jumped into the water.", perf: "The glass has cracked." },
    exTr: { pres: "Kedi masanın üstüne zıplıyor.", imp: "Suya atladı.", perf: "Cam çatladı." } },
  { inf: "staan", imp: "stond, stonden", perf: "gestaan", aux: "hebben", freq: true, dialogueCore: true, en: "stand", tr: "ayakta durmak",
    ex: { pres: "Ik sta in de rij.", imp: "Het bed stond in de hoek.", perf: "We hebben een uur gestaan." },
    exEn: { pres: "I am standing in line.", imp: "The bed stood in the corner.", perf: "We stood for an hour." },
    exTr: { pres: "Sırada bekliyorum.", imp: "Yatak köşede duruyordu.", perf: "Bir saat ayakta durduk." } },
  { inf: "steken", imp: "stak, staken", perf: "gestoken", aux: "hebben", freq: true, en: "sting, poke, put", tr: "sokmak, batırmak, koymak",
    ex: { pres: "De bij steekt.", imp: "Hij stak zijn hand op.", perf: "Een wesp heeft me gestoken." },
    exEn: { pres: "The bee stings.", imp: "He raised his hand.", perf: "A wasp stung me." },
    exTr: { pres: "Arı sokar.", imp: "Elini kaldırdı.", perf: "Beni bir yaban arısı soktu." } },
  { inf: "stelen", imp: "stal, stalen", perf: "gestolen", aux: "hebben", freq: true, dialogueCore: true, en: "steal", tr: "çalmak",
    ex: { pres: "Wie steelt mijn fiets?", imp: "De dief stal de auto.", perf: "Iemand heeft mijn portemonnee gestolen." },
    exEn: { pres: "Who is stealing my bicycle?", imp: "The thief stole the car.", perf: "Someone stole my wallet." },
    exTr: { pres: "Bisikletimi kim çalıyor?", imp: "Hırsız arabayı çaldı.", perf: "Biri cüzdanımı çaldı." } },
  { inf: "sterven", imp: "stierf, stierven", perf: "gestorven", aux: "zijn", freq: true, en: "die", tr: "ölmek",
    ex: { pres: "Bloemen sterven zonder water.", imp: "De oude man stierf rustig.", perf: "Zijn hond is vorig jaar gestorven." },
    exEn: { pres: "Flowers die without water.", imp: "The old man died peacefully.", perf: "His dog died last year." },
    exTr: { pres: "Çiçekler susuz ölür.", imp: "Yaşlı adam huzur içinde öldü.", perf: "Köpeği geçen yıl öldü." } },
  { inf: "stijgen", imp: "steeg, stegen", perf: "gestegen", aux: "zijn", freq: true, en: "rise, increase", tr: "yükselmek, artmak",
    ex: { pres: "De prijzen stijgen snel.", imp: "De temperatuur steeg gisteren.", perf: "De inflatie is gestegen." },
    exEn: { pres: "Prices are rising fast.", imp: "The temperature rose yesterday.", perf: "Inflation has risen." },
    exTr: { pres: "Fiyatlar hızla yükseliyor.", imp: "Sıcaklık dün yükseldi.", perf: "Enflasyon yükseldi." } },
  { inf: "treden", imp: "trad, traden", perf: "getreden", aux: "zijn", freq: true, en: "step", tr: "adım atmak",
    ex: { pres: "Hij treedt naar voren.", imp: "Ze traden binnen.", perf: "Hij is in het huwelijk getreden." },
    exEn: { pres: "He steps forward.", imp: "They stepped inside.", perf: "He has entered into marriage." },
    exTr: { pres: "Öne doğru adım atıyor.", imp: "İçeri girdiler.", perf: "Evlilik hayatına adım attı." } },
  { inf: "treffen", imp: "trof, troffen", perf: "getroffen", aux: "hebben", freq: true, en: "hit, meet", tr: "rastlamak, vurmak, etkilemek",
    ex: { pres: "Ik tref een goede vriend.", imp: "De storm trof de kust.", perf: "We hebben elkaar daar getroffen." },
    exEn: { pres: "I am meeting a good friend.", imp: "The storm hit the coast.", perf: "We met each other there." },
    exTr: { pres: "İyi bir arkadaşımla buluşuyorum.", imp: "Fırtına kıyıyı vurdu.", perf: "Orada karşılaştık." } },
  { inf: "trekken", imp: "trok, trokken", perf: "getrokken", aux: "hebben/zijn", freq: true, en: "pull", tr: "çekmek",
    ex: { pres: "Hij trekt aan de deur.", imp: "Ze trokken naar het zuiden.", perf: "Heb je aan het touw getrokken?" },
    exEn: { pres: "He pulls on the door.", imp: "They headed south.", perf: "Did you pull on the rope?" },
    exTr: { pres: "Kapıyı çekiyor.", imp: "Güneye doğru gittiler.", perf: "İpi çektin mi?" } },
  { inf: "vallen", imp: "viel, vielen", perf: "gevallen", aux: "zijn", freq: true, dialogueCore: true, en: "fall", tr: "düşmek",
    ex: { pres: "Pas op dat je niet valt.", imp: "De boom viel om.", perf: "Hij is van de trap gevallen." },
    exEn: { pres: "Be careful not to fall.", imp: "The tree fell over.", perf: "He fell down the stairs." },
    exTr: { pres: "Düşmemeye dikkat et.", imp: "Ağaç devrildi.", perf: "Merdivenden düştü." } },
  { inf: "vangen", imp: "ving, vingen", perf: "gevangen", aux: "hebben", freq: true, en: "catch", tr: "yakalamak",
    ex: { pres: "De kat vangt een muis.", imp: "Hij ving de bal.", perf: "De politie heeft de dief gevangen." },
    exEn: { pres: "The cat catches a mouse.", imp: "He caught the ball.", perf: "The police caught the thief." },
    exTr: { pres: "Kedi bir fare yakalıyor.", imp: "Topu yakaladı.", perf: "Polis hırsızı yakaladı." } },
  { inf: "varen", imp: "voer, voeren", perf: "gevaren", aux: "hebben/zijn", freq: false, en: "sail", tr: "yelken açmak, gemiyle gitmek",
    ex: { pres: "De boot vaart naar Texel.", imp: "Wij voeren over de rivier.", perf: "Ze hebben op zee gevaren." },
    exEn: { pres: "The boat sails to Texel.", imp: "We sailed across the river.", perf: "They have sailed at sea." },
    exTr: { pres: "Tekne Texel'e gidiyor.", imp: "Nehirde tekneyle yol aldık.", perf: "Denizde yol aldılar." } },
  { inf: "vechten", imp: "vocht, vochten", perf: "gevochten", aux: "hebben", freq: false, en: "fight", tr: "dövüşmek, savaşmak",
    ex: { pres: "De honden vechten om een bot.", imp: "Ze vochten voor hun rechten.", perf: "Ze hebben lang gevochten." },
    exEn: { pres: "The dogs are fighting over a bone.", imp: "They fought for their rights.", perf: "They fought for a long time." },
    exTr: { pres: "Köpekler bir kemik için kavga ediyor.", imp: "Hakları için savaştılar.", perf: "Uzun süre savaştılar." } },
  { inf: "verbieden", imp: "verbood, verboden", perf: "verboden", aux: "hebben", freq: true, en: "forbid", tr: "yasaklamak",
    ex: { pres: "De directie verbiedt roken.", imp: "Het bord verbood toegang.", perf: "De directie heeft roken verboden." },
    exEn: { pres: "Management forbids smoking.", imp: "The sign prohibited entry.", perf: "Management has banned smoking." },
    exTr: { pres: "Yönetim sigara içmeyi yasaklıyor.", imp: "Tabela girişi yasaklıyordu.", perf: "Yönetim sigara içmeyi yasakladı." } },
  { inf: "verdwijnen", imp: "verdween, verdwenen", perf: "verdwenen", aux: "zijn", freq: true, en: "disappear", tr: "kaybolmak",
    ex: { pres: "De zon verdwijnt achter de wolken.", imp: "De auto verdween in de verte.", perf: "Mijn portemonnee is verdwenen." },
    exEn: { pres: "The sun disappears behind the clouds.", imp: "The car disappeared in the distance.", perf: "My wallet has disappeared." },
    exTr: { pres: "Güneş bulutların arkasında kayboluyor.", imp: "Araba uzaklarda gözden kayboldu.", perf: "Cüzdanım kaybolmuş." } },
  { inf: "vergeten", imp: "vergat, vergaten", perf: "vergeten", aux: "hebben/zijn", freq: true, dialogueCore: true, en: "forget", tr: "unutmak",
    ex: { pres: "Ik vergeet soms namen.", imp: "Ze vergat haar jas.", perf: "Oeps, ik ben het helemaal vergeten!" },
    exEn: { pres: "I sometimes forget names.", imp: "She forgot her coat.", perf: "Oops, I completely forgot!" },
    exTr: { pres: "Bazen isimleri unutuyorum.", imp: "Ceketini unuttu.", perf: "Eyvah, tamamen unutmuşum!" } },
  { inf: "vermijden", imp: "vermeed, vermeden", perf: "vermeden", aux: "hebben", freq: true, en: "avoid", tr: "kaçınmak",
    ex: { pres: "Ik vermijd drukke plaatsen.", imp: "Hij vermeed elk contact.", perf: "We hebben dat risico vermeden." },
    exEn: { pres: "I avoid crowded places.", imp: "He avoided all contact.", perf: "We have avoided that risk." },
    exTr: { pres: "Kalabalık yerlerden kaçınıyorum.", imp: "Her türlü temastan kaçındı.", perf: "O riskten kaçındık." } },
  { inf: "verliezen", imp: "verloor, verloren", perf: "verloren", aux: "hebben", freq: true, dialogueCore: true, en: "lose", tr: "kaybetmek",
    ex: { pres: "We verliezen de wedstrijd.", imp: "Hij verloor zijn sleutels.", perf: "Ik heb mijn telefoon verloren." },
    exEn: { pres: "We are losing the match.", imp: "He lost his keys.", perf: "I have lost my phone." },
    exTr: { pres: "Maçı kaybediyoruz.", imp: "Anahtarlarını kaybetti.", perf: "Telefonumu kaybettim." } },
  { inf: "vertrekken", imp: "vertrok, vertrokken", perf: "vertrokken", aux: "zijn", freq: true, dialogueCore: true, en: "leave", tr: "ayrılmak, hareket etmek",
    ex: { pres: "De trein vertrekt nu.", imp: "Ze vertrokken gisteren vroeg.", perf: "Is hij al vertrokken?" },
    exEn: { pres: "The train is departing now.", imp: "They left early yesterday.", perf: "Has he already left?" },
    exTr: { pres: "Tren şimdi hareket ediyor.", imp: "Dün erken ayrıldılar.", perf: "Çoktan ayrıldı mı?" } },
  { inf: "vinden", imp: "vond, vonden", perf: "gevonden", aux: "hebben", freq: true, dialogueCore: true, en: "find", tr: "bulmak",
    ex: { pres: "Ik vind dit een mooi huis.", imp: "Ze vonden het niet leuk.", perf: "Ik heb mijn sleutels weer gevonden." },
    exEn: { pres: "I think this is a nice house.", imp: "They did not like it.", perf: "I found my keys again." },
    exTr: { pres: "Bunun güzel bir ev olduğunu düşünüyorum.", imp: "Bundan hoşlanmadılar.", perf: "Anahtarlarımı tekrar buldum." } },
  { inf: "vliegen", imp: "vloog, vlogen", perf: "gevlogen", aux: "hebben/zijn", freq: true, en: "fly", tr: "uçmak",
    ex: { pres: "De vogel vliegt hoog.", imp: "We vlogen naar Spanje.", perf: "Heb je wel eens in een helikopter gevlogen?" },
    exEn: { pres: "The bird flies high.", imp: "We flew to Spain.", perf: "Have you ever flown in a helicopter?" },
    exTr: { pres: "Kuş yüksekten uçuyor.", imp: "İspanya'ya uçtuk.", perf: "Hiç helikopterle uçtun mu?" } },
  { inf: "vouwen", imp: "vouwde, vouwden", perf: "gevouwen", aux: "hebben", freq: false, en: "fold", tr: "katlamak",
    ex: { pres: "Ik vouw de schone kleren op.", imp: "Zij vouwde het papier.", perf: "Hij heeft de brief gevouwen." },
    exEn: { pres: "I am folding the clean clothes.", imp: "She folded the paper.", perf: "He folded the letter." },
    exTr: { pres: "Temiz kıyafetleri katlıyorum.", imp: "Kâğıdı katladı.", perf: "Mektubu katladı." } },
  { inf: "vragen", imp: "vroeg, vroegen", perf: "gevraagd", aux: "hebben", freq: true, dialogueCore: true, en: "ask", tr: "sormak",
    ex: { pres: "Ik vraag de weg.", imp: "Hij vroeg naar jou.", perf: "Ik heb het aan de leraar gevraagd." },
    exEn: { pres: "I am asking for directions.", imp: "He asked about you.", perf: "I asked the teacher about it." },
    exTr: { pres: "Yol soruyorum.", imp: "Seni sordu.", perf: "Bunu öğretmene sordum." } },
  { inf: "vriezen", imp: "vroor, vroren", perf: "gevroren", aux: "hebben", freq: false, en: "freeze", tr: "donmak",
    ex: { pres: "Het vriest buiten.", imp: "Het vroor vannacht flink.", perf: "Het heeft flink gevroren." },
    exEn: { pres: "It is freezing outside.", imp: "It froze hard last night.", perf: "It has frozen hard." },
    exTr: { pres: "Dışarısı donuyor.", imp: "Dün gece iyice don yaptı.", perf: "İyice donmuş." } },
  { inf: "waaien", imp: "waaide, waaiden / woei, woeien", perf: "gewaaid", aux: "hebben/zijn", freq: false, en: "blow", tr: "esmek",
    ex: { pres: "Het waait erg hard.", imp: "De wind woei door de bomen.", perf: "De hoed is weggewaaid." },
    exEn: { pres: "It is very windy.", imp: "The wind blew through the trees.", perf: "The hat blew away." },
    exTr: { pres: "Rüzgâr çok sert esiyor.", imp: "Rüzgâr ağaçların arasından esti.", perf: "Şapka rüzgârdan uçtu." } },
  { inf: "wassen", imp: "waste, wasten", perf: "gewassen", aux: "hebben", freq: true, dialogueCore: true, en: "wash", tr: "yıkamak",
    ex: { pres: "Ik was mijn handen.", imp: "Ze waste de auto.", perf: "Heb je de kleren al gewassen?" },
    exEn: { pres: "I am washing my hands.", imp: "She washed the car.", perf: "Have you washed the clothes yet?" },
    exTr: { pres: "Ellerimi yıkıyorum.", imp: "Arabayı yıkadı.", perf: "Kıyafetleri yıkadın mı?" } },
  { inf: "wegen", imp: "woog, wogen", perf: "gewogen", aux: "hebben", freq: false, en: "weigh", tr: "tartmak, ağırlığında olmak",
    ex: { pres: "Hoeveel weeg je?", imp: "De koffer woog twintig kilo.", perf: "Ik heb me vanmorgen gewogen." },
    exEn: { pres: "How much do you weigh?", imp: "The suitcase weighed twenty kilos.", perf: "I weighed myself this morning." },
    exTr: { pres: "Kaç kilosun?", imp: "Bavul yirmi kilo geliyordu.", perf: "Bu sabah tartıldım." } },
  { inf: "werpen", imp: "wierp, wierpen", perf: "geworpen", aux: "hebben", freq: true, en: "throw", tr: "atmak, fırlatmak",
    ex: { pres: "Hij werpt de bal naar zijn hond.", imp: "De jongen wierp een steen in het water.", perf: "Ze hebben een blikje weggeworpen." },
    exEn: { pres: "He throws the ball to his dog.", imp: "The boy threw a stone into the water.", perf: "They threw away a can." },
    exTr: { pres: "Topu köpeğine atıyor.", imp: "Çocuk suya bir taş attı.", perf: "Bir kutu içecek fırlatıp attılar." } },
  { inf: "weten", imp: "wist, wisten", perf: "geweten", aux: "hebben", freq: true, dialogueCore: true, en: "know", tr: "bilmek",
    ex: { pres: "Ik weet het antwoord niet.", imp: "Wist jij dat al?", perf: "Dat heb ik nooit geweten." },
    exEn: { pres: "I do not know the answer.", imp: "Did you already know that?", perf: "I never knew that." },
    exTr: { pres: "Cevabı bilmiyorum.", imp: "Bunu zaten biliyor muydun?", perf: "Bunu hiç bilmiyordum." } },
  { inf: "wijzen", imp: "wees, wezen", perf: "gewezen", aux: "hebben", freq: true, en: "show, point", tr: "göstermek, işaret etmek",
    ex: { pres: "Hij wijst naar de kaart.", imp: "De leraar wees het bord aan.", perf: "Ze hebben de weg gewezen." },
    exEn: { pres: "He points at the map.", imp: "The teacher pointed to the board.", perf: "They showed the way." },
    exTr: { pres: "Haritayı işaret ediyor.", imp: "Öğretmen tahtayı işaret etti.", perf: "Yolu gösterdiler." } },
  { inf: "willen", imp: "wilde/wou, wilden", perf: "gewild", aux: "hebben", freq: true, dialogueCore: true, en: "want", tr: "istemek",
    ex: { pres: "Ik wil graag een biertje.", imp: "Ik wilde gisteren gaan sporten.", perf: "Ze heeft altijd een hond gewild." },
    exEn: { pres: "I would like a beer.", imp: "I wanted to go work out yesterday.", perf: "She has always wanted a dog." },
    exTr: { pres: "Bir bira istiyorum.", imp: "Dün spor yapmaya gitmek istedim.", perf: "Her zaman bir köpek istemiştir." } },
  { inf: "winnen", imp: "won, wonnen", perf: "gewonnen", aux: "hebben", freq: true, en: "win", tr: "kazanmak",
    ex: { pres: "Ons team wint de wedstrijd.", imp: "Wij wonnen de eerste prijs.", perf: "Ze hebben de hoofdprijs gewonnen." },
    exEn: { pres: "Our team wins the match.", imp: "We won first prize.", perf: "They won the grand prize." },
    exTr: { pres: "Takımımız maçı kazanıyor.", imp: "Birincilik ödülünü kazandık.", perf: "Büyük ödülü kazandılar." } },
  { inf: "worden", imp: "werd, werden", perf: "geworden", aux: "zijn", freq: true, dialogueCore: true, en: "become", tr: "olmak",
    ex: { pres: "Ik word morgen dertig.", imp: "Het weer werd snel slechter.", perf: "Mijn broer is dokter geworden." },
    exEn: { pres: "I am turning thirty tomorrow.", imp: "The weather quickly got worse.", perf: "My brother has become a doctor." },
    exTr: { pres: "Yarın otuz yaşına giriyorum.", imp: "Hava hızla kötüleşti.", perf: "Erkek kardeşim doktor oldu." } },
  { inf: "wrijven", imp: "wreef, wreven", perf: "gewreven", aux: "hebben", freq: true, en: "rub", tr: "ovuşturmak, ovalamak",
    ex: { pres: "Hij wrijft in zijn ogen.", imp: "Ze wreef haar koude handen warm.", perf: "Hij heeft zalf gewreven." },
    exEn: { pres: "He rubs his eyes.", imp: "She rubbed her cold hands warm.", perf: "He rubbed in some ointment." },
    exTr: { pres: "Gözlerini ovuşturuyor.", imp: "Soğuk ellerini ovuşturarak ısıttı.", perf: "Merhem sürdü." } },
  { inf: "zeggen", imp: "zei, zeiden", perf: "gezegd", aux: "hebben", freq: true, dialogueCore: true, en: "say", tr: "söylemek",
    ex: { pres: "Wat zeg je?", imp: "Zij zei dat ze ziek was.", perf: "Dat heb ik niet gezegd." },
    exEn: { pres: "What are you saying?", imp: "She said that she was sick.", perf: "I did not say that." },
    exTr: { pres: "Ne diyorsun?", imp: "Hasta olduğunu söyledi.", perf: "Bunu söylemedim." } },
  { inf: "zenden", imp: "zond, zonden", perf: "gezonden", aux: "hebben", freq: true, en: "send", tr: "göndermek",
    ex: { pres: "Ik zend een pakketje.", imp: "Hij zond een brief.", perf: "Ze hebben een e-mail gezonden." },
    exEn: { pres: "I am sending a parcel.", imp: "He sent a letter.", perf: "They have sent an email." },
    exTr: { pres: "Bir paket gönderiyorum.", imp: "Bir mektup gönderdi.", perf: "Bir e-posta gönderdiler." } },
  { inf: "zien", imp: "zag, zagen", perf: "gezien", aux: "hebben", freq: true, dialogueCore: true, en: "see", tr: "görmek",
    ex: { pres: "Ik zie een vogel.", imp: "Ik zag je gisteren op straat.", perf: "Heb je die nieuwe film al gezien?" },
    exEn: { pres: "I see a bird.", imp: "I saw you on the street yesterday.", perf: "Have you seen that new movie yet?" },
    exTr: { pres: "Bir kuş görüyorum.", imp: "Dün seni sokakta gördüm.", perf: "O yeni filmi izledin mi?" } },
  { inf: "zijn", imp: "was, waren", perf: "geweest", aux: "zijn", freq: true, dialogueCore: true, en: "be", tr: "olmak",
    ex: { pres: "Ik ben ziek.", imp: "Waar was jij gisteren?", perf: "Ik ben in Parijs geweest." },
    exEn: { pres: "I am sick.", imp: "Where were you yesterday?", perf: "I have been to Paris." },
    exTr: { pres: "Hastayım.", imp: "Dün neredeydin?", perf: "Paris'te bulundum." } },
  { inf: "zingen", imp: "zong, zongen", perf: "gezongen", aux: "hebben", freq: true, en: "sing", tr: "şarkı söylemek",
    ex: { pres: "De vogels zingen in de boom.", imp: "Zij zong een mooi lied.", perf: "We hebben samen gezongen." },
    exEn: { pres: "The birds are singing in the tree.", imp: "She sang a beautiful song.", perf: "We sang together." },
    exTr: { pres: "Kuşlar ağaçta şarkı söylüyor.", imp: "Güzel bir şarkı söyledi.", perf: "Birlikte şarkı söyledik." } },
  { inf: "zinken", imp: "zonk, zonken", perf: "gezonken", aux: "zijn", freq: false, en: "sink", tr: "batmak",
    ex: { pres: "Het schip zinkt langzaam.", imp: "De steen zonk naar de bodem.", perf: "De boot is gezonken." },
    exEn: { pres: "The ship is sinking slowly.", imp: "The stone sank to the bottom.", perf: "The boat has sunk." },
    exTr: { pres: "Gemi yavaşça batıyor.", imp: "Taş dibe battı.", perf: "Tekne battı." } },
  { inf: "zitten", imp: "zat, zaten", perf: "gezeten", aux: "hebben", freq: true, dialogueCore: true, en: "sit", tr: "oturmak",
    ex: { pres: "We zitten in de tuin.", imp: "Hij zat de hele dag binnen.", perf: "We hebben lang in de auto gezeten." },
    exEn: { pres: "We are sitting in the garden.", imp: "He sat inside all day.", perf: "We sat in the car for a long time." },
    exTr: { pres: "Bahçede oturuyoruz.", imp: "Bütün gün içeride oturdu.", perf: "Uzun süre arabada oturduk." } },
  { inf: "zoeken", imp: "zocht, zochten", perf: "gezocht", aux: "hebben", freq: true, dialogueCore: true, en: "search, look", tr: "aramak",
    ex: { pres: "Ik zoek mijn boek.", imp: "Ik zocht je overal.", perf: "Heb je in de kast gezocht?" },
    exEn: { pres: "I am looking for my book.", imp: "I looked for you everywhere.", perf: "Did you look in the cupboard?" },
    exTr: { pres: "Kitabımı arıyorum.", imp: "Seni her yerde aradım.", perf: "Dolaba baktın mı?" } },
  { inf: "zullen", imp: "zou, zouden", perf: "---", aux: "-", freq: true, dialogueCore: true, en: "will, would", tr: "olacak, yapacak",
    ex: { pres: "Ik zal je morgen bellen.", imp: "Ik zou het niet weten.", perf: "Geen perfectum vorm." },
    exEn: { pres: "I will call you tomorrow.", imp: "I would not know.", perf: "No perfect tense form." },
    exTr: { pres: "Seni yarın arayacağım.", imp: "Hiç bilemem.", perf: "Perfectum çekimi yoktur." } },
  { inf: "zwemmen", imp: "zwom, zwommen", perf: "gezwommen", aux: "hebben/zijn", freq: false, en: "swim", tr: "yüzmek",
    ex: { pres: "Ik zwem in de zomer in zee.", imp: "Hij zwom naar de overkant.", perf: "We hebben in het zwembad gezwommen." },
    exEn: { pres: "I swim in the sea in summer.", imp: "He swam to the other side.", perf: "We swam in the swimming pool." },
    exTr: { pres: "Yazın denizde yüzerim.", imp: "Karşı tarafa yüzdü.", perf: "Yüzme havuzunda yüzdük." } },
  { inf: "zweren", imp: "zwoer, zwoeren", perf: "gezworen", aux: "hebben", freq: false, en: "swear", tr: "yemin etmek",
    ex: { pres: "Ik zweer dat het waar is.", imp: "Hij zwoer op zijn moeder.", perf: "Ze hebben trouw gezworen." },
    exEn: { pres: "I swear that it is true.", imp: "He swore on his mother.", perf: "They swore loyalty." },
    exTr: { pres: "Bunun doğru olduğuna yemin ederim.", imp: "Annesinin üzerine yemin etti.", perf: "Sadakat yemini ettiler." } },
  { inf: "zwijgen", imp: "zweeg, zwegen", perf: "gezwegen", aux: "hebben", freq: true, en: "be silent", tr: "susmak",
    ex: { pres: "Hij zwijgt tijdens de les.", imp: "De getuige zweeg in alle talen.", perf: "Ze heeft altijd gezwegen." },
    exEn: { pres: "He stays silent during class.", imp: "The witness remained completely silent.", perf: "She has always remained silent." },
    exTr: { pres: "Ders sırasında susar.", imp: "Tanık tamamen sessiz kaldı.", perf: "Her zaman sustu." } }
];

export default function IrregularVerbs() {
  const { lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'dialogue' | 'freq' | 'starred'
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  
  const [starredVerbs, setStarredVerbs] = useState(() =>
    safeParseJsonArray('starredIrregularVerbs', [])
  );

  const isTr = lang === 'tr';

  const counts = useMemo(() => ({
    all: irregularVerbsData.length,
    dialogue: irregularVerbsData.filter(v => Boolean(v.dialogueCore)).length,
    freq: irregularVerbsData.filter(v => Boolean(v.freq)).length,
    starred: starredVerbs.length
  }), [starredVerbs]);

  const filteredVerbs = useMemo(() => {
    let list = irregularVerbsData;

    if (filterMode === 'dialogue') {
      list = list.filter(v => Boolean(v.dialogueCore));
    } else if (filterMode === 'freq') {
      list = list.filter(v => Boolean(v.freq));
    } else if (filterMode === 'starred') {
      list = list.filter(v => starredVerbs.includes(v.inf));
    }
    
    if (searchTerm.trim()) {
      const lower = searchTerm.trim().toLowerCase();
      list = list.filter(v => 
        v.inf?.toLowerCase().includes(lower) || 
        v.en.toLowerCase().includes(lower) || 
        v.tr.toLowerCase().includes(lower) ||
        v.imp.toLowerCase().includes(lower) ||
        v.perf.toLowerCase().includes(lower)
      );
    }

    return [...list].sort((a, b) => {
      const aStarred = starredVerbs.includes(a.inf);
      const bStarred = starredVerbs.includes(b.inf);
      
      if (aStarred && !bStarred) return -1;
      if (!aStarred && bStarred) return 1;
      return 0; 
    });
  }, [searchTerm, filterMode, starredVerbs]);

  const toggleStar = (verbInf) => {
    setStarredVerbs(prev => {
      const newStarred = prev.includes(verbInf) 
        ? prev.filter(v => v !== verbInf)
        : [...prev, verbInf];
      
      localStorage.setItem('starredIrregularVerbs', JSON.stringify(newStarred));
      window.dispatchEvent(new Event('progressUpdated'));
      return newStarred;
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Header & Search */}
      <div className="bg-slate-800 border border-slate-700 rounded-3xl p-4 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
           <i className="fa-solid fa-list-check text-9xl text-sky-400"></i>
        </div>
        
        {/* BAŞLIK VE QUIZ BUTONU */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2 relative z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-400 flex items-center gap-3">
            <i className="fa-solid fa-bolt"></i> 
            {isTr ? 'Onregelmatige Werkwoorden' : 'Irregular Verbs'}
          </h2>
          
          <button 
             onClick={() => setIsQuizOpen(true)}
             className="flex-shrink-0 flex items-center justify-center gap-2 bg-sky-600/20 text-sky-400 hover:bg-sky-600 hover:text-white border border-sky-500/50 hover:border-sky-500 px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm group"
           >
             <i className="fa-solid fa-dumbbell group-hover:animate-bounce"></i> 
             {isTr ? 'Çalış & Test Et' : 'Practice'}
           </button>
        </div>

        {/* AÇIKLAMA METNİ */}
        <p className="text-sm text-slate-300 mb-5 relative z-10 max-w-2xl leading-relaxed">
          {isTr ? (
            <>
              Bu listedeki fiiller geçmiş zamanda kuralsız (güçlü) olarak değişir. Zorlandığınız fiilleri sarı yıldızla (<i className="fa-solid fa-star text-amber-400"></i>) en üste sabitleyebilirsiniz. Mavi yıldız (<i className="fa-solid fa-star text-sky-400"></i>) kitapta çok sık geçen fiilleri, turkuaz <span className="text-teal-300 font-semibold">Diyalog</span> etiketi ise diyaloglarda en sık kullanılan 55 çekirdek fiili gösterir.
            </>
          ) : (
            <>
              These verbs change irregularly (strong verbs) in the past tense. Pin difficult verbs to the top with the yellow star (<i className="fa-solid fa-star text-amber-400"></i>). The blue star (<i className="fa-solid fa-star text-sky-400"></i>) marks very frequent verbs, and the teal <span className="text-teal-300 font-semibold">Dialogue</span> badge marks the 55 core dialogue verbs.
            </>
          )}
        </p>

        <div className="relative max-w-xl z-10">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isTr ? 'Hollandaca, İngilizce veya Türkçe ara...' : 'Search by Dutch, English, or Turkish...'}
            className="w-full bg-slate-900/50 border border-slate-600 rounded-xl pl-11 pr-10 py-3 text-slate-200 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 shadow-inner"
          />
          {searchTerm && (
            <button type="button" onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-400">
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>

        {/* 4-Pill Filter Bar */}
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2">
          {[
            {
              id: 'all',
              label: isTr ? `Tümü (${counts.all})` : `All (${counts.all})`,
              icon: 'fa-layer-group',
              activeClass: 'bg-slate-600 text-white border-slate-400',
              inactiveClass: 'bg-slate-900/60 text-slate-300 border-slate-700 hover:border-slate-500'
            },
            {
              id: 'dialogue',
              label: isTr ? `Diyalog Çekirdek (${counts.dialogue})` : `Dialogue Core (${counts.dialogue})`,
              icon: 'fa-comments',
              activeClass: 'bg-teal-600 text-white border-teal-500',
              inactiveClass: 'bg-slate-900/60 text-teal-300/90 border-slate-700 hover:border-teal-600/70'
            },
            {
              id: 'freq',
              label: isTr ? `Çok Sık (${counts.freq})` : `Very Frequent (${counts.freq})`,
              icon: 'fa-star',
              activeClass: 'bg-sky-600 text-white border-sky-500',
              inactiveClass: 'bg-slate-900/60 text-sky-300/90 border-slate-700 hover:border-sky-600/70'
            },
            {
              id: 'starred',
              label: isTr ? `Yıldızlı (${counts.starred})` : `Starred (${counts.starred})`,
              icon: 'fa-star',
              activeClass: 'bg-amber-600 text-white border-amber-500',
              inactiveClass: 'bg-slate-900/60 text-amber-300/90 border-slate-700 hover:border-amber-600/70'
            }
          ].map(pill => {
            const isActive = filterMode === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilterMode(pill.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive ? pill.activeClass : pill.inactiveClass
                }`}
              >
                <i className={`fa-solid ${pill.icon} text-[11px]`}></i>
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredVerbs.length > 0 ? filteredVerbs.map((verb, idx) => {
          
          const isUserStarred = starredVerbs.includes(verb.inf);
          
          // AYIRICI ÇİZGİ KONTROLÜ
          // Eğer bu öğe yıldızlanmamışsa VE ondan önceki öğe yıldızlanmışsa, çizgi gösterilir.
          const prevVerb = idx > 0 ? filteredVerbs[idx - 1] : null;
          const prevWasStarred = prevVerb ? starredVerbs.includes(prevVerb.inf) : false;
          const showDivider = !isUserStarred && prevWasStarred;

          let borderClass = 'border-slate-700/60';
          if (isUserStarred) {
             borderClass = 'border-amber-500/50 shadow-[0_0_15px_rgba(251,191,36,0.15)]';
          } else if (verb.freq) {
             borderClass = 'border-sky-500/50 shadow-[0_0_15px_rgba(14,165,233,0.1)]';
          }

          const hasPerfectum = verb.perf !== '-' && verb.perf !== '---' && verb.aux !== '-';
          const verbAudioText = hasPerfectum ? `${verb.inf}, ${verb.imp}, ${verb.perf}` : verb.inf;
          const isSpeakableExample = (text) =>
            Boolean(text && text !== '-' && text !== '---' && text !== 'Geen perfectum vorm.');

          return (
            <React.Fragment key={verb.inf}>
              {/* ZARİF AYIRICI ÇİZGİ (DIVIDER) */}
              {showDivider && (
                <div className="col-span-full flex items-center justify-center pt-4 pb-2 opacity-60">
                  <div className="w-1/4 h-[1px] bg-gradient-to-r from-transparent to-slate-500"></div>
                  <div className="px-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <i className="fa-solid fa-list"></i> {isTr ? 'Diğer Fiiller' : 'Other Verbs'}
                  </div>
                  <div className="w-1/4 h-[1px] bg-gradient-to-l from-transparent to-slate-500"></div>
                </div>
              )}

              <div className={`bg-slate-800 rounded-2xl border transition-all shadow-md overflow-hidden flex flex-col ${borderClass}`}>
                
                {/* Card Header */}
                <div className={`p-4 border-b flex justify-between items-start gap-2 ${verb.freq && !isUserStarred ? 'bg-sky-900/20 border-sky-800/50' : 'bg-slate-800/80 border-slate-700'}`}>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                        {verb.inf || verb.nl}
                        {verb.freq && <i className="fa-solid fa-star text-sky-400 text-[10px]" title={isTr ? 'Çok Sık Kullanılan' : 'Highly Frequent'}></i>}
                      </h3>
                      <button
                        type="button"
                        onClick={() => speakDutch(verbAudioText)}
                        className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-700/70 hover:bg-sky-600/30 text-sky-300 hover:text-sky-200 border border-slate-600/60 hover:border-sky-500/50 flex items-center justify-center transition-colors"
                        title={isTr ? 'Fiil çekimlerini dinle' : 'Listen to verb forms'}
                        aria-label={isTr ? `${verb.inf} fiil çekimlerini dinle` : `Listen to ${verb.inf} forms`}
                      >
                        <i className="fa-solid fa-volume-high text-xs"></i>
                      </button>
                      {verb.dialogueCore && (
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-950/80 text-teal-300 border border-teal-700/60"
                          title={isTr ? 'Diyaloglarda en sık geçen 55 fiilden biri' : 'One of the 55 frequent dialogue verbs'}
                        >
                          <i className="fa-solid fa-comments text-[9px]"></i>
                          {isTr ? 'Diyalog' : 'Dialogue'}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-xs font-medium mt-1.5">
                      <span className="text-slate-400 tracking-wide bg-slate-900/50 px-2 py-0.5 rounded-md border border-slate-700">{isTr ? verb.tr : verb.en}</span>
                      {!isTr && verb.tr && <span className="text-slate-500 tracking-wide bg-slate-900/50 px-2 py-0.5 rounded-md border border-slate-700">{verb.tr}</span>}
                    </div>
                  </div>

                  {/* YILDIZLAMA BUTONU */}
                  <button 
                    type="button"
                    onClick={() => toggleStar(verb.inf)}
                    className="flex-shrink-0 text-xl p-1.5 transition-transform hover:scale-110 focus:outline-none"
                    title={isTr ? (isUserStarred ? "Sabitlemeyi kaldır" : "En üste sabitle") : (isUserStarred ? "Unpin" : "Pin to top")}
                  >
                    {isUserStarred ? (
                      <i className="fa-solid fa-star text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"></i>
                    ) : (
                      <i className="fa-regular fa-star text-slate-500 hover:text-amber-400 transition-colors"></i>
                    )}
                  </button>
                </div>

                {/* Verb Forms */}
                <div className="p-4 grid grid-cols-2 gap-3 bg-slate-900/30 text-sm border-b border-slate-700/50">
                   <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-0.5">Imperfectum</span>
                      <span className="text-slate-300 font-medium break-words">{verb.imp}</span>
                   </div>
                   <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-0.5">Perfectum</span>
                      <div className="flex items-center gap-1 flex-wrap">
                         {hasPerfectum && (
                           <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${verb.aux?.includes('zijn') ? 'bg-rose-900/40 text-rose-300 border border-rose-800' : 'bg-emerald-900/40 text-emerald-300 border border-emerald-800'}`}>
                             {verb.aux === 'zijn' ? 'is' : (verb.aux === 'hebben/zijn' || verb.aux === 'zijn/hebben') ? 'is/heeft' : 'heeft'}
                           </span>
                         )}
                         <span className="text-slate-200 font-bold break-words">{verb.perf}</span>
                      </div>
                   </div>
                </div>

                {/* Example Sentences */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-center bg-slate-800/40">
                   {[
                     {
                       key: 'pres',
                       badge: 'Pr',
                       badgeTitle: 'Present',
                       badgeClass: 'bg-slate-700 text-slate-400',
                       textClass: 'text-slate-300',
                       subTextClass: 'text-slate-400',
                       dutch: verb.ex?.pres,
                       translation: isTr ? verb.exTr?.pres : verb.exEn?.pres,
                     },
                     {
                       key: 'imp',
                       badge: 'Im',
                       badgeTitle: 'Imperfectum',
                       badgeClass: 'bg-indigo-900/50 text-indigo-300 border border-indigo-800/50',
                       textClass: 'text-indigo-200/90',
                       subTextClass: 'text-indigo-300/75',
                       dutch: verb.ex?.imp,
                       translation: isTr ? verb.exTr?.imp : verb.exEn?.imp,
                     },
                     {
                       key: 'perf',
                       badge: 'Pf',
                       badgeTitle: 'Perfectum',
                       badgeClass: 'bg-emerald-900/50 text-emerald-300 border border-emerald-800/50',
                       textClass: 'text-emerald-200/90',
                       subTextClass: 'text-emerald-300/75',
                       dutch: verb.ex?.perf,
                       translation: isTr ? verb.exTr?.perf : verb.exEn?.perf,
                     },
                   ].map((row) => {
                     const canSpeak = isSpeakableExample(row.dutch);
                     const showTranslation = Boolean(row.translation && row.translation !== '---');
                     return (
                       <div key={row.key} className="flex gap-2 items-start min-w-0">
                         <div
                           className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 ${row.badgeClass}`}
                           title={row.badgeTitle}
                         >
                           {row.badge}
                         </div>
                         <div className="flex-1 min-w-0">
                           <div className="flex items-start justify-between gap-2 min-w-0">
                             <p className={`text-[13px] leading-snug italic break-words min-w-0 ${row.textClass}`}>
                               {row.dutch || '-'}
                             </p>
                             {canSpeak && (
                               <button
                                 type="button"
                                 onClick={() => speakDutch(row.dutch)}
                                 className="flex-shrink-0 w-6 h-6 rounded-md bg-slate-700/60 hover:bg-sky-600/30 text-slate-400 hover:text-sky-300 flex items-center justify-center transition-colors"
                                 title={isTr ? 'Cümleyi dinle' : 'Listen to sentence'}
                                 aria-label={isTr ? `Dinle: ${row.dutch}` : `Listen: ${row.dutch}`}
                               >
                                 <i className="fa-solid fa-volume-high text-[10px]"></i>
                               </button>
                             )}
                           </div>
                           {showTranslation && (
                             <p className={`text-[11px] leading-snug mt-0.5 break-words ${row.subTextClass}`}>
                               {row.translation}
                             </p>
                           )}
                         </div>
                       </div>
                     );
                   })}
                </div>

              </div>
            </React.Fragment>
          );
        }) : (
          <div className="col-span-full py-12 text-center text-slate-500">
             <i className="fa-regular fa-face-frown text-4xl mb-3"></i>
             <p>{isTr ? "Aradığınız fiil bulunamadı." : "No verbs found matching your search."}</p>
          </div>
        )}
      </div>

      {/* QUIZ MODÜLÜ BAĞLANTISI */}
      {isQuizOpen && (
        <QuizModule 
          tags={["irregular_verbs"]} 
          onClose={() => setIsQuizOpen(false)} 
          title={isTr ? "Düzensiz Fiiller Testi" : "Irregular Verbs Quiz"}
        />
      )}
    </div>
  );
}