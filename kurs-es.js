// Hiszpański od zera (A1): 50 lekcji po 10 słów, odmiana europejska.
// Wiersz: słowo | tłumaczenie | zdanie z [formą do luki] | tłumaczenie zdania. Rzeczowniki z rodzajnikiem.
// Numer lekcji i kolejność tworzą id, więc nowe lekcje dopisuj na końcu.
import { glosser } from './nauka.js';
const TXT = `
# Powitania
hola|cześć|¡[Hola], Ana!|Cześć, Ana!
buenos días|dzień dobry (rano)|[Buenos días], señora López.|Dzień dobry, pani López.
buenas tardes|dzień dobry (po południu)|[Buenas tardes], señor García.|Dzień dobry, panie García.
buenas noches|dobry wieczór, dobranoc|[Buenas noches], mamá.|Dobranoc, mamo.
adiós|do widzenia|[Adiós], hasta mañana.|Do widzenia, do jutra.
hasta luego|do zobaczenia|¡[Hasta luego], Pedro!|Do zobaczenia, Pedro!
me llamo|nazywam się, mam na imię|Hola, [me llamo] Marta.|Cześć, mam na imię Marta.
cómo te llamas|jak masz na imię|Hola, ¿[cómo te llamas]?|Cześć, jak masz na imię?
cómo estás|jak się masz|Hola, Ana, ¿[cómo estás]?|Cześć, Ana, jak się masz?
mucho gusto|miło mi (przy poznaniu)|Me llamo Juan, [mucho gusto].|Mam na imię Juan, miło mi.
# Grzecznie
por favor|proszę (gdy o coś prosisz)|Un café, [por favor].|Poproszę kawę.
gracias|dziękuję|Muchas [gracias], Ana.|Bardzo dziękuję, Ana.
de nada|nie ma za co|Gracias. – [De nada].|Dziękuję. – Nie ma za co.
perdón|przepraszam|[Perdón], ¿dónde está el baño?|Przepraszam, gdzie jest łazienka?
sí|tak|[Sí], quiero un café.|Tak, chcę kawę.
no|nie|[No], gracias.|Nie, dziękuję.
lo siento|przykro mi|[Lo siento], no hay pan.|Przykro mi, nie ma chleba.
bien|dobrze|Estoy muy [bien], gracias.|Mam się bardzo dobrze, dziękuję.
mal|źle|Hoy estoy [mal].|Dzisiaj czuję się źle.
claro|jasne, oczywiście|Sí, [claro].|Tak, oczywiście.
# Ja, ty, my
yo|ja|[Yo] soy de Polonia.|Ja jestem z Polski.
tú|ty|¿[Tú] eres Ana?|Ty jesteś Ana?
él|on|[Él] es mi hermano.|On jest moim bratem.
ella|ona|[Ella] es mi amiga.|Ona jest moją przyjaciółką.
nosotros|my|[Nosotros] somos de Polonia.|My jesteśmy z Polski.
ellos|oni|[Ellos] son mis padres.|Oni są moimi rodzicami.
usted|pan, pani (grzecznie)|¿[Usted] es de aquí?|Czy pan jest stąd?
mi|mój, moja|Es [mi] casa.|To jest mój dom.
tu|twój, twoja|¿Es [tu] coche?|Czy to twój samochód?
su|jego, jej|Es [su] perro.|To jest jej pies.
# Być: kim, skąd (ser)
soy|jestem (kimś, skądś)|[Soy] de Polonia.|Jestem z Polski.
eres|jesteś (kimś, skądś)|¿De dónde [eres]?|Skąd jesteś?
es|jest (kimś, jakiś)|Mi casa [es] grande.|Mój dom jest duży.
somos|jesteśmy (kimś, skądś)|[Somos] amigos.|Jesteśmy przyjaciółmi.
son|są (kimś, jacyś)|Mis hijos [son] altos.|Moje dzieci są wysokie.
de|z, od|Soy [de] Madrid.|Jestem z Madrytu.
el amigo|przyjaciel|Pedro es mi [amigo].|Pedro jest moim przyjacielem.
la amiga|przyjaciółka|Mi [amiga] es de España.|Moja przyjaciółka jest z Hiszpanii.
Polonia|Polska|Vivo en [Polonia].|Mieszkam w Polsce.
España|Hiszpania|[España] es bonita.|Hiszpania jest ładna.
# Być: gdzie, jak się czuję (estar)
estoy|jestem (gdzieś), czuję się|[Estoy] en casa.|Jestem w domu.
estás|jesteś (gdzieś), czujesz się|¿Dónde [estás]?|Gdzie jesteś?
está|jest (gdzieś), czuje się|El café [está] en la mesa.|Kawa jest na stole.
estamos|jesteśmy (gdzieś)|[Estamos] en el hotel.|Jesteśmy w hotelu.
están|są (gdzieś)|Los niños [están] en el parque.|Dzieci są w parku.
en|w, na|El libro está [en] la mesa.|Książka jest na stole.
aquí|tutaj|Estoy [aquí].|Jestem tutaj.
allí|tam|El banco está [allí].|Bank jest tam.
cansado|zmęczony|Mi padre está [cansado].|Mój tata jest zmęczony.
contento|zadowolony|Pedro está muy [contento].|Pedro jest bardzo zadowolony.
# Rodzina
la familia|rodzina|Mi [familia] es grande.|Moja rodzina jest duża.
la madre|matka|Mi [madre] está en casa.|Moja matka jest w domu.
el padre|ojciec|Su [padre] es médico.|Jego ojciec jest lekarzem.
el hermano|brat|Mi [hermano] vive en Madrid.|Mój brat mieszka w Madrycie.
la hermana|siostra|Mi [hermana] es muy simpática.|Moja siostra jest bardzo miła.
el hijo|syn|Su [hijo] tiene diez años.|Jej syn ma dziesięć lat.
la hija|córka|Mi [hija] come una manzana.|Moja córka je jabłko.
el marido|mąż|Mi [marido] está en el trabajo.|Mój mąż jest w pracy.
la mujer|żona, kobieta|Su [mujer] es de España.|Jego żona jest z Hiszpanii.
los padres|rodzice|Mis [padres] viven aquí.|Moi rodzice tu mieszkają.
# Liczby 1–10
uno|jeden|Tengo [uno] en casa.|Mam jeden w domu.
dos|dwa|[Dos] cafés, por favor.|Poproszę dwie kawy.
tres|trzy|Tengo [tres] hijos.|Mam troje dzieci.
cuatro|cztery|Hay [cuatro] sillas.|Są cztery krzesła.
cinco|pięć|Son las [cinco].|Jest godzina piąta.
seis|sześć|Quiero [seis] huevos.|Chcę sześć jajek.
siete|siedem|La semana tiene [siete] días.|Tydzień ma siedem dni.
ocho|osiem|Son las [ocho].|Jest godzina ósma.
nueve|dziewięć|El tren sale a las [nueve].|Pociąg odjeżdża o dziewiątej.
diez|dziesięć|Cuesta [diez] euros.|To kosztuje dziesięć euro.
# Mam i chcę
tengo|mam|[Tengo] un perro.|Mam psa.
tienes|masz|¿[Tienes] hermanos?|Masz rodzeństwo?
tiene|ma|Ana [tiene] un gato.|Ana ma kota.
quiero|chcę|[Quiero] agua, por favor.|Chcę wody, proszę.
quieres|chcesz|¿[Quieres] un café?|Chcesz kawę?
hay|jest, są (znajduje się)|[Hay] un banco aquí.|Tutaj jest bank.
un poco|trochę|Quiero [un poco] de pan.|Chcę trochę chleba.
mucho|dużo|Mi hijo come [mucho].|Mój syn dużo je.
muy|bardzo|El hotel es [muy] bonito.|Hotel jest bardzo ładny.
también|też|Yo [también] quiero té.|Ja też chcę herbatę.
# Jedzenie
el pan|chleb|El [pan] está en la mesa.|Chleb jest na stole.
el queso|ser|Quiero pan con [queso].|Chcę chleb z serem.
el huevo|jajko|Quiero un [huevo].|Chcę jajko.
la carne|mięso|Mi amiga no come [carne].|Moja przyjaciółka nie je mięsa.
el pescado|ryba (na talerzu)|El [pescado] está muy bueno.|Ryba jest bardzo dobra.
el arroz|ryż|Quiero [arroz] con pollo.|Chcę ryż z kurczakiem.
el pollo|kurczak|El [pollo] está en la cocina.|Kurczak jest w kuchni.
la sopa|zupa|La [sopa] está caliente.|Zupa jest gorąca.
la sal|sól|La [sal], por favor.|Poproszę sól.
el azúcar|cukier|Un café sin [azúcar], por favor.|Poproszę kawę bez cukru.
# Napoje
el agua|woda|El [agua] está fría.|Woda jest zimna.
el café|kawa|Un [café] con leche, por favor.|Poproszę kawę z mlekiem.
el té|herbata|El [té] está caliente.|Herbata jest gorąca.
la leche|mleko|No hay [leche] en casa.|Nie ma mleka w domu.
el zumo|sok|Quiero un [zumo] de naranja.|Chcę sok pomarańczowy.
la cerveza|piwo|Una [cerveza], por favor.|Poproszę piwo.
el vino|wino|El [vino] es de España.|Wino jest z Hiszpanii.
con|z (kimś, czymś)|Té [con] limón, por favor.|Poproszę herbatę z cytryną.
sin|bez|Agua [sin] gas, por favor.|Poproszę wodę niegazowaną.
el vaso|szklanka|Un [vaso] de agua, por favor.|Poproszę szklankę wody.
# Dom
la casa|dom|Mi [casa] es pequeña.|Mój dom jest mały.
el piso|mieszkanie, piętro|Vivo en un [piso] grande.|Mieszkam w dużym mieszkaniu.
la habitación|pokój|La [habitación] es bonita.|Pokój jest ładny.
la cocina|kuchnia|Mi madre está en la [cocina].|Moja mama jest w kuchni.
el baño|łazienka|¿Dónde está el [baño]?|Gdzie jest łazienka?
la puerta|drzwi|La [puerta] está abierta.|Drzwi są otwarte.
la ventana|okno|La [ventana] es grande.|Okno jest duże.
la mesa|stół|El pan está en la [mesa].|Chleb jest na stole.
la silla|krzesło|La [silla] es nueva.|Krzesło jest nowe.
la cama|łóżko|El gato está en la [cama].|Kot jest na łóżku.
# Kolory
rojo|czerwony|El coche es [rojo].|Samochód jest czerwony.
azul|niebieski|El cielo es [azul].|Niebo jest niebieskie.
verde|zielony|Quiero un té [verde].|Chcę zieloną herbatę.
amarillo|żółty|El limón es [amarillo].|Cytryna jest żółta.
negro|czarny|Mi gato es [negro].|Mój kot jest czarny.
blanco|biały|El vino [blanco] está frío.|Białe wino jest zimne.
gris|szary|Hoy el cielo está [gris].|Dzisiaj niebo jest szare.
marrón|brązowy|El perro es [marrón].|Pies jest brązowy.
rosa|różowy|El vestido es [rosa].|Sukienka jest różowa.
el color|kolor|¿De qué [color] es?|Jakiego to jest koloru?
# Jaki? Przeciwieństwa
grande|duży|Madrid es muy [grande].|Madryt jest bardzo duży.
pequeño|mały|El piso es [pequeño].|Mieszkanie jest małe.
bueno|dobry|El vino es [bueno].|Wino jest dobre.
malo|zły|El tiempo es [malo].|Pogoda jest zła.
nuevo|nowy|Tengo un teléfono [nuevo].|Mam nowy telefon.
viejo|stary|El coche es [viejo].|Samochód jest stary.
bonito|ładny|El parque es [bonito].|Park jest ładny.
feo|brzydki|El perro es [feo], pero simpático.|Pies jest brzydki, ale miły.
fácil|łatwy|El español es [fácil].|Hiszpański jest łatwy.
difícil|trudny|El libro es [difícil].|Książka jest trudna.
# Dni tygodnia
el lunes|poniedziałek|Hoy es [lunes].|Dzisiaj jest poniedziałek.
el martes|wtorek|Mañana es [martes].|Jutro jest wtorek.
el miércoles|środa|Trabajo el [miércoles].|Pracuję w środę.
el jueves|czwartek|El museo abre el [jueves].|Muzeum otwiera się w czwartek.
el viernes|piątek|¡Hoy es [viernes]!|Dzisiaj jest piątek!
el sábado|sobota|El [sábado] voy a la playa.|W sobotę jadę na plażę.
el domingo|niedziela|El [domingo] no trabajo.|W niedzielę nie pracuję.
hoy|dzisiaj|[Hoy] hace sol.|Dzisiaj świeci słońce.
mañana|jutro|[Mañana] voy a Madrid.|Jutro jadę do Madrytu.
ayer|wczoraj|[Ayer] fue domingo.|Wczoraj była niedziela.
# Pytania
qué|co|¿[Qué] es esto?|Co to jest?
quién|kto|¿[Quién] es ella?|Kim ona jest?
dónde|gdzie|¿[Dónde] está mi teléfono?|Gdzie jest mój telefon?
cuándo|kiedy|¿[Cuándo] sale el tren?|Kiedy odjeżdża pociąg?
por qué|dlaczego|¿[Por qué] estás triste?|Dlaczego ci smutno?
cómo|jak|¿[Cómo] se dice en español?|Jak to się mówi po hiszpańsku?
cuánto|ile|¿[Cuánto] cuesta el libro?|Ile kosztuje książka?
cuál|który|¿[Cuál] es tu coche?|Który samochód jest twój?
porque|ponieważ, bo|No voy [porque] estoy cansado.|Nie idę, bo jestem zmęczony.
la pregunta|pytanie|Tengo una [pregunta].|Mam pytanie.
# Pierwsze czasowniki
ser|być (kimś, jakimś)|Quiero [ser] médico.|Chcę być lekarzem.
estar|być (gdzieś)|Quiero [estar] en casa.|Chcę być w domu.
tener|mieć|Quiero [tener] un perro.|Chcę mieć psa.
ir|iść, jechać|Quiero [ir] a la playa.|Chcę iść na plażę.
comer|jeść|Quiero [comer] algo.|Chcę coś zjeść.
beber|pić|¿Qué quieres [beber]?|Czego chcesz się napić?
hacer|robić|¿Qué quieres [hacer] hoy?|Co chcesz dziś robić?
ver|widzieć, oglądać|Quiero [ver] el mar.|Chcę zobaczyć morze.
hablar|mówić, rozmawiać|Quiero [hablar] español.|Chcę mówić po hiszpańsku.
poder|móc|Quiero [poder] ir a España.|Chcę móc pojechać do Hiszpanii.
# Lubię
me gusta|lubię, podoba mi się|[Me gusta] el café.|Lubię kawę.
te gusta|lubisz, podoba ci się|¿[Te gusta] España?|Podoba ci się Hiszpania?
la música|muzyka|Me gusta la [música].|Lubię muzykę.
leer|czytać|Me gusta [leer] en la cama.|Lubię czytać w łóżku.
bailar|tańczyć|¿Te gusta [bailar]?|Lubisz tańczyć?
cantar|śpiewać|A Marta le gusta [cantar].|Marta lubi śpiewać.
cocinar|gotować|Me gusta [cocinar] los domingos.|Lubię gotować w niedziele.
nadar|pływać|Me gusta [nadar] en el mar.|Lubię pływać w morzu.
viajar|podróżować|Me gusta [viajar] en tren.|Lubię podróżować pociągiem.
nada|nic|No quiero [nada], gracias.|Nic nie chcę, dziękuję.
# Liczby 11–20
once|jedenaście|Son las [once].|Jest godzina jedenasta.
doce|dwanaście|El año tiene [doce] meses.|Rok ma dwanaście miesięcy.
trece|trzynaście|Mi hija tiene [trece] años.|Moja córka ma trzynaście lat.
catorce|czternaście|Tengo [catorce] días.|Mam czternaście dni.
quince|piętnaście|El autobús sale en [quince] minutos.|Autobus odjeżdża za piętnaście minut.
dieciséis|szesnaście|Mi habitación es la [dieciséis].|Mój pokój to szesnastka.
diecisiete|siedemnaście|Ana tiene [diecisiete] años.|Ana ma siedemnaście lat.
dieciocho|osiemnaście|Cuesta [dieciocho] euros.|To kosztuje osiemnaście euro.
diecinueve|dziewiętnaście|Es el autobús [diecinueve].|To jest autobus dziewiętnaście.
veinte|dwadzieścia|Hay [veinte] personas.|Jest dwadzieścia osób.
# Duże liczby
treinta|trzydzieści|El mes tiene [treinta] días.|Miesiąc ma trzydzieści dni.
cuarenta|czterdzieści|Pedro tiene [cuarenta] años.|Pedro ma czterdzieści lat.
cincuenta|pięćdziesiąt|Cuesta [cincuenta] euros.|To kosztuje pięćdziesiąt euro.
sesenta|sześćdziesiąt|Una hora tiene [sesenta] minutos.|Godzina ma sześćdziesiąt minut.
setenta|siedemdziesiąt|Mi padre tiene [setenta] años.|Mój tata ma siedemdziesiąt lat.
ochenta|osiemdziesiąt|El hotel cuesta [ochenta] euros.|Hotel kosztuje osiemdziesiąt euro.
noventa|dziewięćdziesiąt|Tengo [noventa] fotos.|Mam dziewięćdziesiąt zdjęć.
cien|sto|Tengo [cien] libros.|Mam sto książek.
mil|tysiąc|El viaje cuesta [mil] euros.|Podróż kosztuje tysiąc euro.
el número|numer|¿Cuál es tu [número] de teléfono?|Jaki jest twój numer telefonu?
# Czas
la hora|godzina|¿Qué [hora] es?|Która jest godzina?
el minuto|minuta|Un [minuto], por favor.|Minutę, proszę.
el día|dzień|Hoy es un buen [día].|Dzisiaj jest dobry dzień.
la noche|noc|Hace frío por la [noche].|W nocy jest zimno.
la tarde|popołudnie|Trabajo por la [tarde].|Pracuję po południu.
la semana|tydzień|Estoy aquí una [semana].|Jestem tu tydzień.
el mes|miesiąc|Voy a España un [mes].|Jadę do Hiszpanii na miesiąc.
el año|rok|Este [año] es bueno.|Ten rok jest dobry.
ahora|teraz|[Ahora] estoy en casa.|Teraz jestem w domu.
el tiempo|czas, pogoda|No tengo [tiempo].|Nie mam czasu.
# Mój dzień
me levanto|wstaję|[Me levanto] a las siete.|Wstaję o siódmej.
el desayuno|śniadanie|El [desayuno] es a las ocho.|Śniadanie jest o ósmej.
la comida|jedzenie, obiad|La [comida] está en la mesa.|Jedzenie jest na stole.
la cena|kolacja|La [cena] es a las nueve.|Kolacja jest o dziewiątej.
trabajo|pracuję|[Trabajo] en un banco.|Pracuję w banku.
dormir|spać|Quiero [dormir] ocho horas.|Chcę spać osiem godzin.
la ducha|prysznic|La [ducha] está en el baño.|Prysznic jest w łazience.
limpiar|sprzątać|Hoy tengo que [limpiar] la casa.|Dzisiaj muszę posprzątać dom.
tengo que|muszę|[Tengo que] ir a casa.|Muszę iść do domu.
temprano|wcześnie|Me levanto [temprano].|Wstaję wcześnie.
# Owoce
la fruta|owoce|La [fruta] está en la cocina.|Owoce są w kuchni.
la manzana|jabłko|La [manzana] es roja.|Jabłko jest czerwone.
el plátano|banan|El [plátano] es amarillo.|Banan jest żółty.
la naranja|pomarańcza|Quiero una [naranja].|Chcę pomarańczę.
el limón|cytryna|Un té con [limón], por favor.|Poproszę herbatę z cytryną.
la fresa|truskawka|La [fresa] es roja.|Truskawka jest czerwona.
la pera|gruszka|La [pera] es verde.|Gruszka jest zielona.
la uva|winogrono|Me gusta la [uva] blanca.|Lubię białe winogrona.
el melón|melon|El [melón] es grande.|Melon jest duży.
dulce|słodki|El melón está muy [dulce].|Melon jest bardzo słodki.
# Warzywa
la verdura|warzywa|Mi hija no come [verdura].|Moja córka nie je warzyw.
la patata|ziemniak|Quiero una [patata] grande.|Chcę dużego ziemniaka.
el tomate|pomidor|El [tomate] es rojo.|Pomidor jest czerwony.
la cebolla|cebula|No me gusta la [cebolla].|Nie lubię cebuli.
la zanahoria|marchewka|La [zanahoria] es dulce.|Marchewka jest słodka.
el pepino|ogórek|Quiero un [pepino] para la ensalada.|Chcę ogórka do sałatki.
el ajo|czosnek|Cocino con [ajo].|Gotuję z czosnkiem.
la ensalada|sałatka|La [ensalada] está buena.|Sałatka jest dobra.
el aceite|oliwa, olej|El [aceite] de España es muy bueno.|Oliwa z Hiszpanii jest bardzo dobra.
fresco|świeży|El pescado está [fresco].|Ryba jest świeża.
# W kuchni
el plato|talerz, danie|El [plato] está caliente.|Talerz jest gorący.
el tenedor|widelec|No tengo [tenedor].|Nie mam widelca.
el cuchillo|nóż|El [cuchillo] está en la mesa.|Nóż jest na stole.
la cuchara|łyżka|Una [cuchara], por favor.|Poproszę łyżkę.
la taza|filiżanka, kubek|La [taza] es blanca.|Kubek jest biały.
la nevera|lodówka|La leche está en la [nevera].|Mleko jest w lodówce.
la botella|butelka|Una [botella] de vino, por favor.|Poproszę butelkę wina.
caliente|gorący|El café está [caliente].|Kawa jest gorąca.
el hambre|głód|Tengo [hambre].|Jestem głodny.
la sed|pragnienie|Tengo mucha [sed].|Bardzo chce mi się pić.
# Ubrania
la ropa|ubrania|La [ropa] está en la maleta.|Ubrania są w walizce.
los zapatos|buty|Los [zapatos] son nuevos.|Buty są nowe.
el vestido|sukienka|El [vestido] es muy bonito.|Sukienka jest bardzo ładna.
la camisa|koszula|La [camisa] es blanca.|Koszula jest biała.
la camiseta|koszulka|Quiero una [camiseta] negra.|Chcę czarną koszulkę.
los pantalones|spodnie|Los [pantalones] son grises.|Spodnie są szare.
la falda|spódnica|La [falda] es larga.|Spódnica jest długa.
la chaqueta|kurtka|Mi [chaqueta] está aquí.|Moja kurtka jest tutaj.
el sombrero|kapelusz|El [sombrero] es para el sol.|Kapelusz jest na słońce.
llevar|nosić, zabrać|Tienes que [llevar] una chaqueta.|Musisz zabrać kurtkę.
# W sklepie
la tienda|sklep|La [tienda] está cerrada.|Sklep jest zamknięty.
comprar|kupować|Quiero [comprar] pan.|Chcę kupić chleb.
vender|sprzedawać|Quiero [vender] mi coche.|Chcę sprzedać mój samochód.
abierto|otwarty|El banco está [abierto].|Bank jest otwarty.
cerrado|zamknięty|El museo está [cerrado].|Muzeum jest zamknięte.
la bolsa|torba|No necesito [bolsa].|Nie potrzebuję torby.
el mercado|targ, rynek|El [mercado] es el sábado.|Targ jest w sobotę.
caro|drogi (dużo kosztuje)|El hotel es muy [caro].|Hotel jest bardzo drogi.
barato|tani|El vino es [barato] aquí.|Wino jest tu tanie.
necesito|potrzebuję|[Necesito] zapatos nuevos.|Potrzebuję nowych butów.
# Pieniądze
el dinero|pieniądze|No tengo [dinero].|Nie mam pieniędzy.
pagar|płacić|¿Puedo [pagar] con tarjeta?|Czy mogę zapłacić kartą?
la tarjeta|karta|Aquí está mi [tarjeta].|Oto moja karta.
el efectivo|gotówka|Tengo que pagar en [efectivo].|Muszę zapłacić gotówką.
el precio|cena|El [precio] es bueno.|Cena jest dobra.
cuesta|kosztuje|¿Cuánto [cuesta] la entrada?|Ile kosztuje bilet wstępu?
el euro|euro|Cuesta un [euro].|To kosztuje jedno euro.
el banco|bank, ławka|El [banco] está cerca.|Bank jest blisko.
gratis|za darmo|El museo es [gratis] hoy.|Muzeum jest dziś za darmo.
demasiado|za bardzo, zbyt|Es [demasiado] caro.|To jest za drogie.
# Ciało
la cabeza|głowa|Me duele la [cabeza].|Boli mnie głowa.
la cara|twarz|Tiene una [cara] bonita.|Ona ma ładną twarz.
el ojo|oko|Tengo el [ojo] rojo.|Mam czerwone oko.
la nariz|nos|Mi [nariz] está fría.|Mój nos jest zimny.
la boca|usta|El niño abre la [boca].|Chłopiec otwiera usta.
el pelo|włosy|Ana tiene el [pelo] largo.|Ana ma długie włosy.
la mano|ręka, dłoń|Tengo el teléfono en la [mano].|Mam telefon w ręce.
la pierna|noga|Me duele la [pierna].|Boli mnie noga.
el pie|stopa|Me duele el [pie].|Boli mnie stopa.
la espalda|plecy|Me duele mucho la [espalda].|Bardzo bolą mnie plecy.
# U lekarza
el médico|lekarz|Necesito un [médico].|Potrzebuję lekarza.
el hospital|szpital|¿Dónde está el [hospital]?|Gdzie jest szpital?
la farmacia|apteka|La [farmacia] está abierta.|Apteka jest otwarta.
me duele|boli mnie|[Me duele] el pie.|Boli mnie stopa.
enfermo|chory|Mi hijo está [enfermo].|Mój syn jest chory.
la fiebre|gorączka|El niño tiene [fiebre].|Dziecko ma gorączkę.
la medicina|lekarstwo|Necesito esta [medicina].|Potrzebuję tego lekarstwa.
el diente|ząb|Me duele un [diente].|Boli mnie ząb.
mejor|lepiej, lepszy|Hoy estoy [mejor].|Dzisiaj czuję się lepiej.
la ayuda|pomoc|Necesito [ayuda].|Potrzebuję pomocy.
# Uczucia
feliz|szczęśliwy|Mi madre es [feliz].|Moja mama jest szczęśliwa.
triste|smutny|¿Por qué está [triste] Ana?|Dlaczego Ana jest smutna?
enfadado|zły (zdenerwowany)|Mi padre está [enfadado].|Mój tata jest zły.
nervioso|zdenerwowany (zestresowany)|Pedro está [nervioso] hoy.|Pedro jest dziś zdenerwowany.
el miedo|strach|Tengo [miedo].|Boję się.
el amor|miłość|Es una canción de [amor].|To piosenka o miłości.
te quiero|kocham cię|[Te quiero], mamá.|Kocham cię, mamo.
el frío|zimno|Tengo [frío].|Zimno mi.
el calor|gorąco, upał|Tengo mucho [calor].|Bardzo mi gorąco.
el sueño|senność, sen|Tengo [sueño].|Chce mi się spać.
# Pogoda
hace sol|świeci słońce|Hoy [hace sol].|Dzisiaj świeci słońce.
hace frío|jest zimno|[Hace frío] en enero.|W styczniu jest zimno.
hace calor|jest gorąco|[Hace calor] en agosto.|W sierpniu jest gorąco.
el sol|słońce|Me gusta el [sol].|Lubię słońce.
la lluvia|deszcz|No me gusta la [lluvia].|Nie lubię deszczu.
llueve|pada deszcz|Hoy [llueve] mucho.|Dzisiaj mocno pada.
la nieve|śnieg|La [nieve] es blanca.|Śnieg jest biały.
el viento|wiatr|Hoy hay mucho [viento].|Dzisiaj mocno wieje.
el cielo|niebo|El [cielo] está gris.|Niebo jest szare.
el paraguas|parasol|Necesito un [paraguas].|Potrzebuję parasola.
# Pory roku
la primavera|wiosna|Me gusta la [primavera].|Lubię wiosnę.
el verano|lato|En [verano] voy a la playa.|Latem jeżdżę na plażę.
el otoño|jesień|En [otoño] llueve mucho.|Jesienią dużo pada.
el invierno|zima|En [invierno] hace frío.|Zimą jest zimno.
enero|styczeń|En [enero] hay nieve.|W styczniu jest śnieg.
febrero|luty|[Febrero] es un mes corto.|Luty to krótki miesiąc.
marzo|marzec|Voy a Madrid en [marzo].|Jadę do Madrytu w marcu.
abril|kwiecień|En [abril] llueve.|W kwietniu pada.
mayo|maj|Mi cumpleaños es en [mayo].|Mam urodziny w maju.
junio|czerwiec|En [junio] hace sol.|W czerwcu świeci słońce.
# Miesiące i święta
julio|lipiec|En [julio] estoy en España.|W lipcu jestem w Hiszpanii.
agosto|sierpień|En [agosto] no trabajo.|W sierpniu nie pracuję.
septiembre|wrzesień|La escuela empieza en [septiembre].|Szkoła zaczyna się we wrześniu.
octubre|październik|En [octubre] hace viento.|W październiku wieje.
noviembre|listopad|[Noviembre] es gris.|Listopad jest szary.
diciembre|grudzień|En [diciembre] hay nieve.|W grudniu jest śnieg.
el cumpleaños|urodziny|¡Feliz [cumpleaños], Ana!|Wszystkiego najlepszego, Ana!
la Navidad|Boże Narodzenie|¡Feliz [Navidad]!|Wesołych Świąt!
el regalo|prezent|El [regalo] es para ti.|Prezent jest dla ciebie.
la fiesta|impreza, święto|La [fiesta] es el sábado.|Impreza jest w sobotę.
# Zwierzęta
el animal|zwierzę|¿Qué [animal] es?|Co to za zwierzę?
el perro|pies|Mi [perro] es muy viejo.|Mój pies jest bardzo stary.
el gato|kot|El [gato] está en la silla.|Kot jest na krześle.
el pájaro|ptak|El [pájaro] es azul.|Ptak jest niebieski.
el caballo|koń|El [caballo] es negro.|Koń jest czarny.
la vaca|krowa|La [vaca] come hierba.|Krowa je trawę.
el cerdo|świnia, wieprzowina|El [cerdo] es rosa.|Świnia jest różowa.
el pez|ryba (żywa)|El [pez] está en el agua.|Ryba jest w wodzie.
el ratón|mysz|El gato ve un [ratón].|Kot widzi mysz.
la oveja|owca|La [oveja] es blanca.|Owca jest biała.
# W mieście
la ciudad|miasto|Madrid es una [ciudad] grande.|Madryt to duże miasto.
la calle|ulica|Vivo en esta [calle].|Mieszkam na tej ulicy.
la plaza|plac|La [plaza] es bonita.|Plac jest ładny.
el parque|park|Los niños están en el [parque].|Dzieci są w parku.
la escuela|szkoła|La [escuela] está cerca.|Szkoła jest blisko.
la iglesia|kościół|La [iglesia] es muy vieja.|Kościół jest bardzo stary.
el museo|muzeum|El [museo] abre a las diez.|Muzeum otwiera się o dziesiątej.
el edificio|budynek|El [edificio] es alto.|Budynek jest wysoki.
el supermercado|supermarket|Compro pan en el [supermercado].|Kupuję chleb w supermarkecie.
correos|poczta|¿Dónde está [correos]?|Gdzie jest poczta?
# Którędy?
a la izquierda|w lewo, po lewej|El baño está [a la izquierda].|Łazienka jest po lewej.
a la derecha|w prawo, po prawej|El banco está [a la derecha].|Bank jest po prawej.
todo recto|prosto (iść)|Tienes que ir [todo recto].|Musisz iść prosto.
cerca|blisko|El hotel está [cerca].|Hotel jest blisko.
lejos|daleko|¿Está [lejos] la playa?|Czy plaża jest daleko?
el mapa|mapa|Tengo un [mapa] en el teléfono.|Mam mapę w telefonie.
la parada|przystanek|La [parada] está en esta calle.|Przystanek jest na tej ulicy.
voy|idę, jadę|[Voy] al mercado.|Idę na targ.
vamos|idziemy, chodźmy|¡[Vamos] a la playa!|Chodźmy na plażę!
buscar|szukać|Tengo que [buscar] mi maleta.|Muszę poszukać mojej walizki.
# Transport
el coche|samochód|Mi [coche] es viejo.|Mój samochód jest stary.
el autobús|autobus|El [autobús] sale ahora.|Autobus teraz odjeżdża.
el tren|pociąg|El [tren] es rápido.|Pociąg jest szybki.
el avión|samolot|El [avión] sale a las seis.|Samolot odlatuje o szóstej.
la bicicleta|rower|Voy al trabajo en [bicicleta].|Jeżdżę do pracy rowerem.
el taxi|taksówka|Necesito un [taxi].|Potrzebuję taksówki.
el metro|metro|El [metro] de Madrid es grande.|Metro w Madrycie jest duże.
el billete|bilet, banknot|Un [billete] a Madrid, por favor.|Poproszę bilet do Madrytu.
la estación|dworzec, stacja|La [estación] está lejos.|Dworzec jest daleko.
rápido|szybki, szybko|El coche es muy [rápido].|Samochód jest bardzo szybki.
# Podróż
el viaje|podróż|El [viaje] es largo.|Podróż jest długa.
el aeropuerto|lotnisko|El taxi va al [aeropuerto].|Taksówka jedzie na lotnisko.
el pasaporte|paszport|Aquí está mi [pasaporte].|Oto mój paszport.
la maleta|walizka|Mi [maleta] es negra.|Moja walizka jest czarna.
las vacaciones|wakacje|Estamos de [vacaciones].|Jesteśmy na wakacjach.
el mar|morze|El [mar] es azul.|Morze jest niebieskie.
la playa|plaża|La [playa] es muy bonita.|Plaża jest bardzo ładna.
la montaña|góra|La [montaña] es alta.|Góra jest wysoka.
la foto|zdjęcie|Es una [foto] de mi familia.|To zdjęcie mojej rodziny.
la entrada|wejście, bilet wstępu|La [entrada] cuesta diez euros.|Bilet wstępu kosztuje dziesięć euro.
# W hotelu
el hotel|hotel|El [hotel] está en la playa.|Hotel jest przy plaży.
la llave|klucz|No tengo la [llave].|Nie mam klucza.
la reserva|rezerwacja|Tengo una [reserva].|Mam rezerwację.
la toalla|ręcznik|Necesito una [toalla].|Potrzebuję ręcznika.
el ascensor|winda|El [ascensor] está a la derecha.|Winda jest po prawej.
tranquilo|spokojny|El hotel es muy [tranquilo].|Hotel jest bardzo spokojny.
limpio|czysty|El baño está [limpio].|Łazienka jest czysta.
sucio|brudny|El vaso está [sucio].|Szklanka jest brudna.
el problema|problem|Tengo un [problema].|Mam problem.
el ruido|hałas|Hay mucho [ruido] aquí.|Jest tu dużo hałasu.
# W restauracji
el restaurante|restauracja|El [restaurante] está abierto.|Restauracja jest otwarta.
la carta|menu, list|La [carta], por favor.|Poproszę menu.
el camarero|kelner|El [camarero] es simpático.|Kelner jest miły.
la cuenta|rachunek|La [cuenta], por favor.|Poproszę rachunek.
quisiera|chciałbym, chciałabym|[Quisiera] una sopa, por favor.|Chciałabym zupę.
para mí|dla mnie|[Para mí] un té, por favor.|Dla mnie herbata, proszę.
el helado|lody|El [helado] está muy bueno.|Lody są bardzo dobre.
el chocolate|czekolada|Me gusta el [chocolate].|Lubię czekoladę.
el bocadillo|kanapka|Quiero un [bocadillo] de queso.|Chcę kanapkę z serem.
otro|inny, jeszcze jeden|[Otro] café, por favor.|Poproszę jeszcze jedną kawę.
# Praca i zawody
el trabajo|praca|Tengo un [trabajo] nuevo.|Mam nową pracę.
el profesor|nauczyciel|El [profesor] es de España.|Nauczyciel jest z Hiszpanii.
la enfermera|pielęgniarka|La [enfermera] es simpática.|Pielęgniarka jest miła.
el conductor|kierowca|El [conductor] está cansado.|Kierowca jest zmęczony.
la oficina|biuro|Trabajo en una [oficina].|Pracuję w biurze.
el jefe|szef|Mi [jefe] está enfadado.|Mój szef jest zły.
el cocinero|kucharz|El [cocinero] es muy bueno.|Kucharz jest bardzo dobry.
ocupado|zajęty|Hoy Pedro está [ocupado].|Pedro jest dziś zajęty.
el ordenador|komputer|Trabajo con el [ordenador].|Pracuję przy komputerze.
la reunión|spotkanie, zebranie|La [reunión] es a las diez.|Zebranie jest o dziesiątej.
# Ludzie
el hombre|mężczyzna|El [hombre] lleva sombrero.|Mężczyzna nosi kapelusz.
el niño|chłopiec, dziecko|El [niño] tiene seis años.|Chłopiec ma sześć lat.
la niña|dziewczynka|La [niña] tiene un gato.|Dziewczynka ma kota.
la gente|ludzie|La [gente] aquí es simpática.|Ludzie są tu mili.
la persona|osoba|Es una buena [persona].|To dobra osoba.
joven|młody|El médico es muy [joven].|Lekarz jest bardzo młody.
alto|wysoki|Mi hermano es [alto].|Mój brat jest wysoki.
bajo|niski|El hombre es [bajo].|Mężczyzna jest niski.
simpático|miły|Tu hijo es muy [simpático].|Twój syn jest bardzo miły.
guapo|przystojny|Su marido es [guapo].|Jej mąż jest przystojny.
# Co robię?
escribir|pisać|Tengo que [escribir] una carta.|Muszę napisać list.
escuchar|słuchać|Me gusta [escuchar] música.|Lubię słuchać muzyki.
aprender|uczyć się|Quiero [aprender] español.|Chcę się uczyć hiszpańskiego.
trabajar|pracować|Hoy tengo que [trabajar].|Dzisiaj muszę pracować.
caminar|chodzić, spacerować|Me gusta [caminar] por la playa.|Lubię spacerować po plaży.
jugar|grać, bawić się|Los niños quieren [jugar].|Dzieci chcą się bawić.
esperar|czekać|Tienes que [esperar] aquí.|Musisz tu poczekać.
abrir|otwierać|¿Puedo [abrir] la ventana?|Czy mogę otworzyć okno?
cerrar|zamykać|¿Puedes [cerrar] la puerta?|Możesz zamknąć drzwi?
ayudar|pomagać|¿Me puedes [ayudar]?|Możesz mi pomóc?
# Jeszcze więcej czasowników
puedo|mogę|¿[Puedo] ver la habitación?|Czy mogę zobaczyć pokój?
puedes|możesz|¿[Puedes] hablar más despacio?|Możesz mówić wolniej?
sé|wiem|No lo [sé].|Nie wiem.
entiendo|rozumiem|No [entiendo], lo siento.|Nie rozumiem, przykro mi.
hablo|mówię|[Hablo] un poco de español.|Mówię trochę po hiszpańsku.
vivo|mieszkam, żyję|[Vivo] en Polonia.|Mieszkam w Polsce.
como|jem|[Como] pan todos los días.|Jem chleb codziennie.
bebo|piję|[Bebo] café por la mañana.|Rano piję kawę.
llamar|dzwonić, wołać|Tengo que [llamar] a mi madre.|Muszę zadzwonić do mamy.
decir|powiedzieć|Quiero [decir] algo.|Chcę coś powiedzieć.
# Gdzie to jest?
encima de|na (na wierzchu)|El gato está [encima de] la mesa.|Kot jest na stole.
debajo de|pod|El perro está [debajo de] la cama.|Pies jest pod łóżkiem.
al lado de|obok|El banco está [al lado de] la iglesia.|Bank jest obok kościoła.
detrás de|za (z tyłu)|El parque está [detrás de] la casa.|Park jest za domem.
delante de|przed (miejsce)|El coche está [delante de] la puerta.|Samochód jest przed drzwiami.
entre|między|La farmacia está [entre] el banco y la plaza.|Apteka jest między bankiem a placem.
dentro|w środku|El gato está [dentro].|Kot jest w środku.
fuera|na zewnątrz|Los niños están [fuera].|Dzieci są na zewnątrz.
a|do|Voy [a] la escuela.|Idę do szkoły.
en casa|w domu|Hoy estoy [en casa].|Dzisiaj jestem w domu.
# Małe ważne słowa
y|i, a|Pan [y] queso, por favor.|Poproszę chleb i ser.
o|lub, albo|¿Té [o] café?|Herbata czy kawa?
pero|ale|Es bonito, [pero] caro.|To ładne, ale drogie.
este|ten|[Este] vino es bueno.|To wino jest dobre.
esta|ta|[Esta] casa es nueva.|Ten dom jest nowy.
esto|to (ta rzecz)|¿Cuánto cuesta [esto]?|Ile to kosztuje?
más|więcej, bardziej|Quiero [más] agua.|Chcę więcej wody.
menos|mniej|Tengo [menos] tiempo hoy.|Mam dziś mniej czasu.
para|dla, żeby|El café es [para] Ana.|Kawa jest dla Any.
todo|wszystko|¿Está [todo] bien?|Czy wszystko w porządku?
# Jak często?
siempre|zawsze|[Siempre] bebo té.|Zawsze piję herbatę.
a menudo|często|Como pescado [a menudo].|Często jem rybę.
a veces|czasami|[A veces] voy en bicicleta.|Czasami jeżdżę rowerem.
nunca|nigdy|[Nunca] bebo cerveza.|Nigdy nie piję piwa.
todos los días|codziennie|Trabajo [todos los días].|Pracuję codziennie.
otra vez|jeszcze raz, znowu|¿Puedes decir eso [otra vez]?|Możesz to powiedzieć jeszcze raz?
tarde|późno|Es muy [tarde].|Jest bardzo późno.
antes|wcześniej, przedtem|Mi hijo come [antes].|Mój syn je wcześniej.
después|potem|[Después] voy a casa.|Potem idę do domu.
ya|już|[Ya] son las diez.|Jest już dziesiąta.
# Telefon i internet
el teléfono|telefon|Mi [teléfono] es nuevo.|Mój telefon jest nowy.
el mensaje|wiadomość|Tengo un [mensaje] de Ana.|Mam wiadomość od Any.
el correo|poczta, e-mail|Tengo un [correo] de mi jefe.|Mam e-mail od szefa.
la contraseña|hasło|¿Cuál es la [contraseña]?|Jakie jest hasło?
la dirección|adres, kierunek|Es mi nueva [dirección].|To mój nowy adres.
el wifi|wi-fi|¿Hay [wifi] en el hotel?|Czy w hotelu jest wi-fi?
enviar|wysyłać|Tengo que [enviar] un mensaje.|Muszę wysłać wiadomość.
la batería|bateria|No tengo [batería].|Bateria mi padła.
la pantalla|ekran|La [pantalla] está sucia.|Ekran jest brudny.
la llamada|rozmowa telefoniczna, połączenie|Es una [llamada] importante.|To ważny telefon.
# Czas wolny
la canción|piosenka|Me gusta esta [canción].|Lubię tę piosenkę.
la película|film|La [película] es muy buena.|Film jest bardzo dobry.
el libro|książka|El [libro] es para mi hermana.|Książka jest dla mojej siostry.
el juego|gra|El [juego] es fácil.|Gra jest łatwa.
el fútbol|piłka nożna|A mi hijo le gusta el [fútbol].|Mój syn lubi piłkę nożną.
el partido|mecz|El [partido] es a las ocho.|Mecz jest o ósmej.
la guitarra|gitara|Pedro tiene una [guitarra].|Pedro ma gitarę.
la televisión|telewizja, telewizor|Mi padre ve la [televisión].|Mój tata ogląda telewizję.
el fin de semana|weekend|El [fin de semana] no trabajo.|W weekend nie pracuję.
juntos|razem|Vamos [juntos] al parque.|Idziemy razem do parku.
# Ogród i przyroda
el jardín|ogród|El [jardín] es verde.|Ogród jest zielony.
la flor|kwiat|La [flor] es blanca.|Kwiat jest biały.
el árbol|drzewo|El [árbol] es muy alto.|Drzewo jest bardzo wysokie.
la hierba|trawa|La [hierba] es verde.|Trawa jest zielona.
el río|rzeka|El [río] es largo.|Rzeka jest długa.
el lago|jezioro|Me gusta nadar en el [lago].|Lubię pływać w jeziorze.
el bosque|las|El [bosque] está cerca.|Las jest blisko.
el pueblo|wieś, miasteczko|Mi abuela vive en un [pueblo].|Moja babcia mieszka na wsi.
largo|długi|El viaje es muy [largo].|Podróż jest bardzo długa.
corto|krótki|El libro es [corto].|Książka jest krótka.
# Kraje i języki
el país|kraj|España es un [país] bonito.|Hiszpania to ładny kraj.
el español|hiszpański|El [español] es bonito.|Hiszpański jest ładny.
el inglés|angielski|¿Hablas [inglés]?|Mówisz po angielsku?
el polaco|polski (język), Polak|En casa hablo [polaco].|W domu mówię po polsku.
la lengua|język|El español es una [lengua] fácil.|Hiszpański to łatwy język.
la palabra|słowo|¿Qué es esta [palabra]?|Co to za słowo?
despacio|powoli|Más [despacio], por favor.|Wolniej, proszę.
el mundo|świat|El [mundo] es pequeño.|Świat jest mały.
Alemania|Niemcy|Mi hermano vive en [Alemania].|Mój brat mieszka w Niemczech.
Inglaterra|Anglia|Mi hija vive en [Inglaterra].|Moja córka mieszka w Anglii.
# Kiedy potrzebujesz pomocy
la policía|policja|Hay que llamar a la [policía].|Trzeba zadzwonić na policję.
el fuego|ogień|¡Hay [fuego] en la cocina!|W kuchni jest ogień!
cuidado|uwaga, ostrożnie|¡[Cuidado], está caliente!|Uwaga, to jest gorące!
socorro|ratunku|¡[Socorro], necesito ayuda!|Ratunku, potrzebuję pomocy!
perdido|zgubiony|Mi hijo está [perdido].|Mój syn się zgubił.
encontrar|znaleźć|No puedo [encontrar] mi pasaporte.|Nie mogę znaleźć paszportu.
las gafas|okulary|¿Dónde están mis [gafas]?|Gdzie są moje okulary?
la cartera|portfel|Mi [cartera] está en el coche.|Mój portfel jest w samochodzie.
roto|zepsuty, złamany|El teléfono está [roto].|Telefon jest zepsuty.
importante|ważny|Es muy [importante].|To bardzo ważne.
# Krótkie rozmowy
hasta mañana|do jutra|Buenas noches, [hasta mañana].|Dobranoc, do jutra.
qué tal|co słychać|Hola, ¿[qué tal]?|Cześć, co słychać?
no pasa nada|nic się nie stało|Lo siento. – [No pasa nada].|Przykro mi. – Nic się nie stało.
no lo sé|nie wiem|Lo siento, [no lo sé].|Przykro mi, nie wiem.
vale|okej, dobra|[Vale], vamos.|Okej, chodźmy.
quizás|może|[Quizás] mañana.|Może jutro.
de acuerdo|zgoda|Sí, estoy [de acuerdo].|Tak, zgadzam się.
qué bien|jak fajnie|¡[Qué bien], hace sol!|Jak fajnie, świeci słońce!
bienvenido|witaj|¡[Bienvenido] a España!|Witaj w Hiszpanii!
buen viaje|miłej podróży|Adiós, ¡[buen viaje]!|Do widzenia, miłej podróży!
`;

export const ES_ID = 'es1', ES_VER = 1;
const L = TXT.trim().split(/^# /m).filter(Boolean).map(b => b.trim().split('\n'));
export const ES_LESSONS = L.map(b => b[0]);
export const courseEs = () => ({
  lessons: ES_LESSONS,
  cards: L.flatMap(([, ...rows], k) => rows.map((row, i) => {
    const [w, t, e, tr] = row.split('|');
    return { id: `${ES_ID}-${k + 1}-${i}`, d: ES_ID, l: k + 1, w, t, x: '', e, tr, s: null };
  })),
});
// Odmiany i drobne słówka spoza listy; mają pierwszeństwo przed listą, gdy słowo ma dwa znaczenia.
const EXTRA = `
el=rodzajnik męski (zwykle go nie tłumaczymy)|la=rodzajnik żeński (zwykle go nie tłumaczymy)|los=rodzajnik męski, liczba mnoga|las=rodzajnik żeński, liczba mnoga|un=jakiś, jeden|una=jakaś, jedna
trabajo=praca; pracuję|tarde=późno; popołudnie|mañana=jutro; rano|a=do; przed nazwą osoby zwykle nie tłumaczymy|al=do (a + el)|me=mnie, mi|le=jemu, jej|se=się|ti=ciebie|que=że, który|eso=to, tamto|lo=to, go|por=przez, po
señor=pan|señora=pani|mamá=mama|abuela=babcia|ana=Ana (imię)|pedro=Pedro (imię)|marta=Marta (imię)|juan=Juan (imię)|lópez=López (nazwisko)|garcía=García (nazwisko)|madrid=Madryt
muchas=dużo, wiele|mucha=dużo|mis=moi, moje|algo=coś|buen=dobry|buena=dobra|gas=gaz; sin gas: niegazowana|bonita=ładna|simpática=miła|fría=zimna|pequeña=mała|abierta=otwarta|cerrada=zamknięta|nueva=nowa|nuevos=nowi, nowe|roja=czerwona|blanca=biała|negra=czarna|grises=szare|larga=długa|vieja=stara|alta=wysoka|altos=wysocy|sucia=brudna
amigos=przyjaciele|hijos=dzieci, synowie|niños=dzieci|hermanos=bracia, rodzeństwo|años=lata|días=dni|meses=miesiące|minutos=minuty|horas=godziny|personas=osoby|domingos=niedziele|cafés=kawy|sillas=krzesła|huevos=jajka|euros=euro|fotos=zdjęcia|libros=książki
vive=mieszka|viven=mieszkają|come=je|sale=odjeżdża, wychodzi|abre=otwiera, otwiera się|fue=był, była, było|dice=mówi|gusta=podoba się|cocino=gotuję|empieza=zaczyna się|hace=robi; o pogodzie: jest|ve=widzi, ogląda|compro=kupuję|va=idzie, jedzie|lleva=nosi, ma na sobie|quieren=chcą|hablas=mówisz
a las=o (godzinie)|son las=jest godzina|a mi=mojemu, mojej|le gusta=lubi|se dice=mówi się|hay que=trzeba|tienes que=musisz|por la noche=w nocy|por la tarde=po południu|por la mañana=rano|hace viento=wieje wiatr|zumo de naranja=sok pomarańczowy|en tren=pociągiem|en bicicleta=rowerem|en autobús=autobusem|un poco de=trochę|vaso de agua=szklanka wody|está de acuerdo=zgadza się
`;
export const glossEs = glosser(EXTRA, L, 'es');
