// Kurs od zera (A1): 50 lekcji po 10 słów.
// Wiersz: słowo | tłumaczenie | zdanie z [formą do luki] | tłumaczenie zdania.
// Numer lekcji i kolejność tworzą id, więc nowe lekcje dopisuj na końcu.
const TXT = `
# Powitania
hello|dzień dobry, cześć|[Hello], I am Anna.|Dzień dobry, jestem Anna.
hi|hej|[Hi], Tom!|Hej, Tom!
good morning|dzień dobry (rano)|[Good morning], Mum!|Dzień dobry, mamo!
good evening|dobry wieczór|[Good evening], Mr Smith.|Dobry wieczór, panie Smith.
good night|dobranoc|[Good night], Anna.|Dobranoc, Anno.
goodbye|do widzenia|[Goodbye], see you tomorrow.|Do widzenia, do zobaczenia jutro.
name|imię|My [name] is Maria.|Mam na imię Maria.
how are you|jak się masz|Hello, [how are you]?|Dzień dobry, jak się masz?
fine|w porządku, dobrze|I am [fine], thank you.|U mnie w porządku, dziękuję.
nice to meet you|miło cię poznać|Hello, [nice to meet you].|Dzień dobry, miło cię poznać.
# Grzecznie
please|proszę (gdy o coś prosisz)|A coffee, [please].|Poproszę kawę.
thank you|dziękuję|[Thank you] for the tea.|Dziękuję za herbatę.
sorry|przepraszam|I am [sorry].|Przepraszam.
excuse me|przepraszam (zaczepiając kogoś)|[Excuse me], where is the bank?|Przepraszam, gdzie jest bank?
yes|tak|[Yes], I like it.|Tak, podoba mi się.
no|nie|[No], thank you.|Nie, dziękuję.
you are welcome|nie ma za co|"Thank you!" "[You are welcome]."|„Dziękuję!” „Nie ma za co”.
of course|oczywiście|Yes, [of course].|Tak, oczywiście.
help|pomagać, pomoc|Can you [help] me?|Czy możesz mi pomóc?
understand|rozumieć|I don't [understand].|Nie rozumiem.
# Ja, ty, my
I|ja|[I] am from Poland.|Jestem z Polski.
you|ty, wy|Are [you] tired?|Jesteś zmęczona?
he|on|[He] is my son.|On jest moim synem.
she|ona|[She] is my friend.|Ona jest moją przyjaciółką.
we|my|[We] live in Poland.|Mieszkamy w Polsce.
they|oni, one|[They] are at home.|Oni są w domu.
my|mój, moja, moje|This is [my] house.|To jest mój dom.
your|twój, twoja, twoje|What is [your] name?|Jak masz na imię?
his|jego|This is [his] car.|To jest jego samochód.
her|jej|This is [her] bag.|To jest jej torba.
# Rodzina
family|rodzina|I have a big [family].|Mam dużą rodzinę.
mother|matka|My [mother] is at home.|Moja matka jest w domu.
father|ojciec|His [father] is old.|Jego ojciec jest stary.
son|syn|My [son] lives in London.|Mój syn mieszka w Londynie.
daughter|córka|Her [daughter] is ten.|Jej córka ma dziesięć lat.
brother|brat|I have one [brother].|Mam jednego brata.
sister|siostra|My [sister] is a teacher.|Moja siostra jest nauczycielką.
husband|mąż|This is my [husband].|To jest mój mąż.
wife|żona|His [wife] is very nice.|Jego żona jest bardzo miła.
child|dziecko|The [child] is happy.|Dziecko jest szczęśliwe.
# Liczby 1–10
one|jeden|I have [one] cat.|Mam jednego kota.
two|dwa|[Two] coffees, please.|Poproszę dwie kawy.
three|trzy|I have [three] books.|Mam trzy książki.
four|cztery|We have [four] chairs.|Mamy cztery krzesła.
five|pięć|It is [five] o'clock.|Jest godzina piąta.
six|sześć|I need [six] eggs.|Potrzebuję sześciu jajek.
seven|siedem|A week has [seven] days.|Tydzień ma siedem dni.
eight|osiem|The shop opens at [eight].|Sklep otwiera się o ósmej.
nine|dziewięć|The bus is at [nine].|Autobus jest o dziewiątej.
ten|dziesięć|I have [ten] minutes.|Mam dziesięć minut.
# Jedzenie
food|jedzenie|The [food] is very good.|Jedzenie jest bardzo dobre.
bread|chleb|I eat [bread] every day.|Jem chleb codziennie.
butter|masło|Bread and [butter], please.|Poproszę chleb z masłem.
cheese|ser|I like [cheese].|Lubię ser.
egg|jajko|I eat an [egg] in the morning.|Rano jem jajko.
meat|mięso|He doesn't eat [meat].|On nie je mięsa.
fish|ryba|We eat [fish] on Friday.|W piątek jemy rybę.
rice|ryż|Do you want [rice]?|Chcesz ryżu?
soup|zupa|The [soup] is hot.|Zupa jest gorąca.
cake|ciasto|This [cake] is very good.|To ciasto jest bardzo dobre.
# Napoje
water|woda|Can I have some [water], please?|Czy mogę prosić o wodę?
coffee|kawa|I drink [coffee] in the morning.|Rano piję kawę.
tea|herbata|Do you want [tea]?|Chcesz herbaty?
milk|mleko|Coffee with [milk], please.|Poproszę kawę z mlekiem.
juice|sok|The child wants [juice].|Dziecko chce soku.
beer|piwo|He drinks [beer].|On pije piwo.
wine|wino|A glass of [wine], please.|Poproszę kieliszek wina.
sugar|cukier|I don't want [sugar].|Nie chcę cukru.
cup|filiżanka, kubek|I need a [cup] of tea.|Potrzebuję filiżanki herbaty.
glass|szklanka|This is my [glass].|To jest moja szklanka.
# Dom
house|dom (budynek)|They have a small [house].|Oni mają mały dom.
flat|mieszkanie|My [flat] is small.|Moje mieszkanie jest małe.
room|pokój|This [room] is nice.|Ten pokój jest ładny.
kitchen|kuchnia|Mum is in the [kitchen].|Mama jest w kuchni.
bathroom|łazienka|Where is the [bathroom]?|Gdzie jest łazienka?
bedroom|sypialnia|My [bedroom] is warm.|Moja sypialnia jest ciepła.
door|drzwi|Open the [door], please.|Otwórz drzwi, proszę.
window|okno|Close the [window], please.|Zamknij okno, proszę.
table|stół|The book is on the [table].|Książka jest na stole.
chair|krzesło|This [chair] is new.|To krzesło jest nowe.
# Pierwsze czasowniki
be|być|I want to [be] happy.|Chcę być szczęśliwa.
have|mieć|I [have] a dog.|Mam psa.
want|chcieć|I [want] a coffee.|Chcę kawę.
like|lubić|I [like] this song.|Lubię tę piosenkę.
need|potrzebować|I [need] help.|Potrzebuję pomocy.
go|iść, jechać|I [go] to work by bus.|Jeżdżę do pracy autobusem.
come|przychodzić|[Come] here, please.|Chodź tutaj, proszę.
see|widzieć|I can [see] the sea.|Widzę morze.
know|wiedzieć, znać|I don't [know].|Nie wiem.
can|móc, umieć|I [can] swim.|Umiem pływać.
# Kolory
red|czerwony|She has a [red] car.|Ona ma czerwony samochód.
blue|niebieski|The sky is [blue].|Niebo jest niebieskie.
green|zielony|I like [green] tea.|Lubię zieloną herbatę.
yellow|żółty|The [yellow] flower is for you.|Żółty kwiat jest dla ciebie.
black|czarny|I have a [black] cat.|Mam czarnego kota.
white|biały|The house is [white].|Dom jest biały.
brown|brązowy|He has [brown] eyes.|On ma brązowe oczy.
pink|różowy|Her dress is [pink].|Jej sukienka jest różowa.
grey|szary|The sky is [grey] today.|Niebo jest dziś szare.
colour|kolor|What [colour] is it?|Jakiego to jest koloru?
# Jaki? Przeciwieństwa
big|duży|They have a [big] garden.|Oni mają duży ogród.
small|mały|The bag is too [small].|Torba jest za mała.
good|dobry|This is a [good] book.|To jest dobra książka.
bad|zły|The weather is [bad].|Pogoda jest zła.
new|nowy|I have a [new] phone.|Mam nowy telefon.
old|stary|This is an [old] photo.|To jest stare zdjęcie.
hot|gorący|The tea is [hot].|Herbata jest gorąca.
cold|zimny|The water is [cold].|Woda jest zimna.
easy|łatwy|English is [easy].|Angielski jest łatwy.
difficult|trudny|This word is [difficult].|To słowo jest trudne.
# Dni tygodnia
Monday|poniedziałek|I work on [Monday].|Pracuję w poniedziałek.
Tuesday|wtorek|See you on [Tuesday].|Do zobaczenia we wtorek.
Wednesday|środa|Today is [Wednesday].|Dzisiaj jest środa.
Thursday|czwartek|I am free on [Thursday].|Mam wolne w czwartek.
Friday|piątek|We go out on [Friday].|W piątek wychodzimy.
Saturday|sobota|The shop is open on [Saturday].|Sklep jest otwarty w sobotę.
Sunday|niedziela|On [Sunday] I sleep a lot.|W niedzielę dużo śpię.
today|dzisiaj|It is cold [today].|Dzisiaj jest zimno.
tomorrow|jutro|I have time [tomorrow].|Mam czas jutro.
yesterday|wczoraj|I was at home [yesterday].|Wczoraj byłam w domu.
# Pytania
what|co, jaki|[What] is this?|Co to jest?
who|kto|[Who] is that man?|Kim jest ten mężczyzna?
where|gdzie|[Where] is my phone?|Gdzie jest mój telefon?
when|kiedy|[When] is the train?|Kiedy jest pociąg?
why|dlaczego|[Why] are you sad?|Dlaczego jesteś smutna?
how|jak|[How] do you say it in English?|Jak to się mówi po angielsku?
how much|ile (kosztuje)|[How much] is this bag?|Ile kosztuje ta torba?
how many|ile (sztuk)|[How many] children do you have?|Ile masz dzieci?
which|który|[Which] bus goes to the city?|Który autobus jedzie do miasta?
because|ponieważ, bo|I am happy [because] you are here.|Cieszę się, bo tu jesteś.
# Liczby 11–20
eleven|jedenaście|It is [eleven] o'clock.|Jest godzina jedenasta.
twelve|dwanaście|A year has [twelve] months.|Rok ma dwanaście miesięcy.
thirteen|trzynaście|Her son is [thirteen].|Jej syn ma trzynaście lat.
fourteen|czternaście|I have [fourteen] days.|Mam czternaście dni.
fifteen|piętnaście|Wait [fifteen] minutes.|Poczekaj piętnaście minut.
sixteen|szesnaście|My room is number [sixteen].|Mój pokój ma numer szesnaście.
seventeen|siedemnaście|She is [seventeen].|Ona ma siedemnaście lat.
eighteen|osiemnaście|He is [eighteen] today.|On kończy dziś osiemnaście lat.
nineteen|dziewiętnaście|It is bus number [nineteen].|To jest autobus numer dziewiętnaście.
twenty|dwadzieścia|It costs [twenty] pounds.|To kosztuje dwadzieścia funtów.
# Duże liczby
thirty|trzydzieści|I am [thirty] minutes late.|Spóźnię się trzydzieści minut.
forty|czterdzieści|My son is [forty].|Mój syn ma czterdzieści lat.
fifty|pięćdziesiąt|It costs [fifty] pounds.|To kosztuje pięćdziesiąt funtów.
sixty|sześćdziesiąt|An hour has [sixty] minutes.|Godzina ma sześćdziesiąt minut.
seventy|siedemdziesiąt|My father is [seventy].|Mój ojciec ma siedemdziesiąt lat.
eighty|osiemdziesiąt|My mother is [eighty].|Moja matka ma osiemdziesiąt lat.
ninety|dziewięćdziesiąt|I have [ninety] photos.|Mam dziewięćdziesiąt zdjęć.
hundred|sto|I have one [hundred] books.|Mam sto książek.
thousand|tysiąc|It costs one [thousand] pounds.|To kosztuje tysiąc funtów.
number|numer, liczba|What is your phone [number]?|Jaki jest twój numer telefonu?
# Czas
time|czas, godzina|What [time] is it?|Która jest godzina?
day|dzień|Have a nice [day]!|Miłego dnia!
night|noc|It is cold at [night].|W nocy jest zimno.
morning|poranek, rano|I drink tea in the [morning].|Rano piję herbatę.
afternoon|popołudnie|We walk in the [afternoon].|Po południu spacerujemy.
evening|wieczór|I read in the [evening].|Wieczorem czytam.
week|tydzień|See you next [week].|Do zobaczenia w przyszłym tygodniu.
month|miesiąc|I am here for a [month].|Jestem tu na miesiąc.
year|rok|This [year] is good.|Ten rok jest dobry.
hour|godzina (60 minut)|I have one [hour].|Mam jedną godzinę.
# Mój dzień
get up|wstawać|I [get up] at seven.|Wstaję o siódmej.
wash|myć|[Wash] your hands, please.|Umyj ręce, proszę.
breakfast|śniadanie|We eat [breakfast] at eight.|Jemy śniadanie o ósmej.
lunch|obiad, lunch|[Lunch] is at one.|Obiad jest o pierwszej.
dinner|kolacja, obiadokolacja|What is for [dinner]?|Co jest na kolację?
work|pracować, praca|I [work] in a shop.|Pracuję w sklepie.
cook|gotować|I [cook] every day.|Gotuję codziennie.
clean|sprzątać, czysty|I [clean] the house on Saturday.|W sobotę sprzątam dom.
sleep|spać|I [sleep] eight hours.|Śpię osiem godzin.
home|dom (miejsce, gdzie mieszkasz)|I go [home] at five.|Wracam do domu o piątej.
# Owoce
fruit|owoc, owoce|I eat [fruit] every day.|Codziennie jem owoce.
apple|jabłko|This [apple] is red.|To jabłko jest czerwone.
banana|banan|The [banana] is yellow.|Banan jest żółty.
orange|pomarańcza|I want an [orange].|Chcę pomarańczę.
lemon|cytryna|Tea with [lemon], please.|Poproszę herbatę z cytryną.
strawberry|truskawka|This [strawberry] is very good.|Ta truskawka jest bardzo dobra.
pear|gruszka|The [pear] is green.|Gruszka jest zielona.
plum|śliwka|I like [plum] cake.|Lubię ciasto ze śliwkami.
grapes|winogrona|I want some [grapes].|Chcę trochę winogron.
sweet|słodki|The cake is [sweet].|Ciasto jest słodkie.
# Warzywa
vegetables|warzywa|I buy [vegetables] at the market.|Kupuję warzywa na targu.
potato|ziemniak|I need one big [potato].|Potrzebuję jednego dużego ziemniaka.
tomato|pomidor|The [tomato] is red.|Pomidor jest czerwony.
onion|cebula|I don't like [onion].|Nie lubię cebuli.
carrot|marchewka|The horse eats a [carrot].|Koń je marchewkę.
cucumber|ogórek|I need a [cucumber] for the salad.|Potrzebuję ogórka do sałatki.
cabbage|kapusta|My husband likes [cabbage].|Mój mąż lubi kapustę.
mushroom|grzyb|I make good [mushroom] soup.|Robię dobrą zupę grzybową.
salad|sałatka|The [salad] is fresh.|Sałatka jest świeża.
fresh|świeży|The bread is [fresh].|Chleb jest świeży.
# W kuchni
plate|talerz|The [plate] is hot.|Talerz jest gorący.
fork|widelec|I need a [fork].|Potrzebuję widelca.
knife|nóż|Be careful, the [knife] is sharp.|Uważaj, nóż jest ostry.
spoon|łyżka|A [spoon] for the soup, please.|Poproszę łyżkę do zupy.
fridge|lodówka|The milk is in the [fridge].|Mleko jest w lodówce.
salt|sól|I need more [salt].|Potrzebuję więcej soli.
pepper|pieprz|Salt and [pepper], please.|Poproszę sól i pieprz.
oil|olej|I cook with [oil].|Gotuję na oleju.
bottle|butelka|A [bottle] of water, please.|Poproszę butelkę wody.
hungry|głodny|I am very [hungry].|Jestem bardzo głodna.
# Ubrania
clothes|ubrania|I need new [clothes].|Potrzebuję nowych ubrań.
shoes|buty|These [shoes] are too small.|Te buty są za małe.
dress|sukienka|This [dress] is beautiful.|Ta sukienka jest piękna.
shirt|koszula|He has a white [shirt].|On ma białą koszulę.
trousers|spodnie|My [trousers] are black.|Moje spodnie są czarne.
skirt|spódnica|The [skirt] is long.|Spódnica jest długa.
jacket|kurtka|Take your [jacket], it is cold.|Weź kurtkę, jest zimno.
hat|kapelusz, czapka|I like your [hat].|Podoba mi się twój kapelusz.
wear|nosić (na sobie)|I [wear] glasses.|Noszę okulary.
beautiful|piękny|You are [beautiful].|Jesteś piękna.
# W sklepie
shop|sklep|The [shop] is closed.|Sklep jest zamknięty.
buy|kupować|I want to [buy] this bag.|Chcę kupić tę torbę.
sell|sprzedawać|Do you [sell] bread?|Czy sprzedają państwo chleb?
open|otwarty, otwierać|The bank is [open].|Bank jest otwarty.
closed|zamknięty|The museum is [closed] today.|Muzeum jest dziś zamknięte.
bag|torba|I don't need a [bag].|Nie potrzebuję torby.
market|targ, rynek|The [market] is on Saturday.|Targ jest w sobotę.
expensive|drogi (dużo kosztuje)|This hotel is [expensive].|Ten hotel jest drogi.
cheap|tani|These shoes are [cheap].|Te buty są tanie.
look at|patrzeć na|[Look at] this photo.|Popatrz na to zdjęcie.
# Pieniądze
money|pieniądze|I don't have [money].|Nie mam pieniędzy.
pay|płacić|Can I [pay] by card?|Czy mogę zapłacić kartą?
card|karta|Here is my [card].|Oto moja karta.
cash|gotówka|I pay in [cash].|Płacę gotówką.
price|cena|The [price] is good.|Cena jest dobra.
cost|kosztować|How much does it [cost]?|Ile to kosztuje?
pound|funt|It is one [pound].|To kosztuje jednego funta.
bank|bank|The [bank] is near here.|Bank jest blisko stąd.
free|wolny, darmowy|The coffee is [free].|Kawa jest za darmo.
too much|za dużo|This is [too much].|To za dużo.
# Ciało
head|głowa|My [head] hurts.|Boli mnie głowa.
face|twarz|She has a nice [face].|Ona ma ładną twarz.
eye|oko|My left [eye] is red.|Moje lewe oko jest czerwone.
ear|ucho|My [ear] hurts.|Boli mnie ucho.
nose|nos|Your [nose] is cold.|Masz zimny nos.
mouth|usta|Open your [mouth], please.|Proszę otworzyć usta.
hair|włosy|She has long [hair].|Ona ma długie włosy.
hand|ręka, dłoń|Give me your [hand].|Daj mi rękę.
leg|noga|His [leg] is strong.|Jego noga jest silna.
back|plecy|My [back] hurts today.|Dziś bolą mnie plecy.
# U lekarza
doctor|lekarz|I need a [doctor].|Potrzebuję lekarza.
hospital|szpital|Where is the [hospital]?|Gdzie jest szpital?
ill|chory|My son is [ill].|Mój syn jest chory.
hurt|boleć|My legs [hurt].|Bolą mnie nogi.
medicine|lekarstwo|Take this [medicine] in the morning.|Weź to lekarstwo rano.
tooth|ząb|My [tooth] hurts.|Boli mnie ząb.
headache|ból głowy|I have a [headache].|Mam ból głowy.
chemist|apteka|The [chemist] is open today.|Apteka jest dziś otwarta.
better|lepszy, lepiej|I feel [better] now.|Teraz czuję się lepiej.
feel|czuć się|How do you [feel]?|Jak się czujesz?
# Uczucia
happy|szczęśliwy|I am [happy] to see you.|Cieszę się, że cię widzę.
sad|smutny|She is [sad] today.|Ona jest dziś smutna.
tired|zmęczony|I am [tired] in the evening.|Wieczorem jestem zmęczona.
angry|zły (zdenerwowany)|He is [angry] with me.|On jest na mnie zły.
afraid|przestraszony|I am [afraid] of dogs.|Boję się psów.
love|kochać|I [love] my children.|Kocham moje dzieci.
thirsty|spragniony|Are you [thirsty]?|Chce ci się pić?
smile|uśmiech, uśmiechać się|You have a nice [smile].|Masz ładny uśmiech.
cry|płakać|Please don't [cry].|Proszę, nie płacz.
laugh|śmiać się|We [laugh] a lot.|Dużo się śmiejemy.
# Pogoda
weather|pogoda|The [weather] is nice today.|Pogoda jest dziś ładna.
sun|słońce|I like the [sun].|Lubię słońce.
rain|deszcz|I don't like [rain].|Nie lubię deszczu.
snow|śnieg|The [snow] is white.|Śnieg jest biały.
wind|wiatr|The [wind] is strong.|Wiatr jest silny.
cloud|chmura|I see one big [cloud].|Widzę jedną dużą chmurę.
sky|niebo|Look at the [sky].|Popatrz na niebo.
warm|ciepły|It is [warm] in here.|Tu jest ciepło.
umbrella|parasol|Take your [umbrella].|Weź parasol.
outside|na zewnątrz|It is dark [outside].|Na zewnątrz jest ciemno.
# Pory roku
spring|wiosna|I love [spring].|Kocham wiosnę.
summer|lato|In [summer] we go to the sea.|Latem jeździmy nad morze.
autumn|jesień|The trees are red in [autumn].|Jesienią drzewa są czerwone.
winter|zima|[Winter] is cold here.|Zima jest tu zimna.
January|styczeń|My birthday is in [January].|Mam urodziny w styczniu.
February|luty|[February] is a short month.|Luty to krótki miesiąc.
March|marzec|Spring starts in [March].|Wiosna zaczyna się w marcu.
April|kwiecień|It rains a lot in [April].|W kwietniu dużo pada.
May|maj|The garden is green in [May].|W maju ogród jest zielony.
June|czerwiec|We go to Italy in [June].|W czerwcu jedziemy do Włoch.
# Miesiące i święta
July|lipiec|It is hot in [July].|W lipcu jest gorąco.
August|sierpień|I don't work in [August].|W sierpniu nie pracuję.
September|wrzesień|School starts in [September].|Szkoła zaczyna się we wrześniu.
October|październik|It is cold in [October].|W październiku jest zimno.
November|listopad|[November] is grey.|Listopad jest szary.
December|grudzień|It snows in [December].|W grudniu pada śnieg.
birthday|urodziny|Happy [birthday], Mum!|Wszystkiego najlepszego, mamo!
Christmas|Boże Narodzenie|We are at home for [Christmas].|Na Boże Narodzenie jesteśmy w domu.
present|prezent|This [present] is for you.|Ten prezent jest dla ciebie.
party|przyjęcie, impreza|The [party] is on Saturday.|Przyjęcie jest w sobotę.
# Zwierzęta
animal|zwierzę|What is your favourite [animal]?|Jakie jest twoje ulubione zwierzę?
dog|pies|My [dog] is very old.|Mój pies jest bardzo stary.
cat|kot|The [cat] sleeps on the chair.|Kot śpi na krześle.
bird|ptak|The [bird] is in the tree.|Ptak jest na drzewie.
horse|koń|She has a white [horse].|Ona ma białego konia.
cow|krowa|The [cow] gives milk.|Krowa daje mleko.
pig|świnia|The [pig] is pink.|Świnia jest różowa.
chicken|kurczak|We have [chicken] for dinner.|Na kolację mamy kurczaka.
mouse|mysz|I am afraid of the [mouse].|Boję się tej myszy.
rabbit|królik|The [rabbit] eats a carrot.|Królik je marchewkę.
# W mieście
city|miasto (duże)|London is a big [city].|Londyn to duże miasto.
street|ulica|I live in this [street].|Mieszkam na tej ulicy.
park|park|We walk in the [park].|Spacerujemy w parku.
school|szkoła|The [school] is near my house.|Szkoła jest blisko mojego domu.
church|kościół|The [church] is very old.|Kościół jest bardzo stary.
post office|poczta|The [post office] is closed.|Poczta jest zamknięta.
restaurant|restauracja|This [restaurant] is good.|Ta restauracja jest dobra.
museum|muzeum|The [museum] is free today.|Muzeum jest dziś za darmo.
building|budynek|This [building] is new.|Ten budynek jest nowy.
toilet|toaleta|Where is the [toilet], please?|Gdzie jest toaleta?
# Którędy?
left|lewo, lewy|Go [left] here.|Idź tutaj w lewo.
right|prawo, prawy|The bank is on the [right].|Bank jest po prawej.
straight on|prosto|Go [straight on].|Idź prosto.
near|blisko|My house is [near] the park.|Mój dom jest blisko parku.
far|daleko|Is it [far] from here?|Czy to daleko stąd?
here|tutaj|I live [here].|Mieszkam tutaj.
there|tam|The shop is over [there].|Sklep jest tam.
map|mapa|I have a [map] in my phone.|Mam mapę w telefonie.
stop|przystanek, zatrzymać się|Where is the bus [stop]?|Gdzie jest przystanek autobusowy?
turn|skręcać|[Turn] left at the church.|Przy kościele skręć w lewo.
# Transport
car|samochód|The [car] is in the street.|Samochód stoi na ulicy.
bus|autobus|The [bus] is late.|Autobus się spóźnia.
train|pociąg|The [train] is very fast.|Pociąg jest bardzo szybki.
plane|samolot|The [plane] is big.|Samolot jest duży.
bike|rower|I go to work by [bike].|Jeżdżę do pracy rowerem.
taxi|taksówka|We need a [taxi].|Potrzebujemy taksówki.
ticket|bilet|One [ticket] to London, please.|Poproszę jeden bilet do Londynu.
station|dworzec, stacja|The [station] is far.|Dworzec jest daleko.
drive|prowadzić (samochód)|I can [drive] a car.|Umiem prowadzić samochód.
fast|szybki, szybko|This car is very [fast].|Ten samochód jest bardzo szybki.
# Podróż
travel|podróżować|I like to [travel].|Lubię podróżować.
airport|lotnisko|The taxi goes to the [airport].|Taksówka jedzie na lotnisko.
passport|paszport|Here is my [passport].|Oto mój paszport.
suitcase|walizka|My [suitcase] is black.|Moja walizka jest czarna.
holiday|wakacje, urlop|We are on [holiday].|Jesteśmy na wakacjach.
sea|morze|The [sea] is warm in July.|W lipcu morze jest ciepłe.
beach|plaża|The [beach] is beautiful.|Plaża jest piękna.
mountain|góra|This [mountain] is very big.|Ta góra jest bardzo duża.
camera|aparat fotograficzny|I have a new [camera].|Mam nowy aparat.
photo|zdjęcie|Can you take a [photo] of us?|Czy możesz zrobić nam zdjęcie?
# W hotelu
hotel|hotel|Our [hotel] is near the sea.|Nasz hotel jest blisko morza.
key|klucz|I don't have the [key].|Nie mam klucza.
bed|łóżko|The [bed] is very good.|Łóżko jest bardzo wygodne.
shower|prysznic|The [shower] is cold.|Prysznic jest zimny.
towel|ręcznik|I need a clean [towel].|Potrzebuję czystego ręcznika.
floor|podłoga, piętro|My room is on the first [floor].|Mój pokój jest na pierwszym piętrze.
quiet|cichy|This room is [quiet].|Ten pokój jest cichy.
stay|zostawać, zatrzymać się|We [stay] here for a week.|Zostajemy tu na tydzień.
problem|problem|I have a [problem] with my key.|Mam problem z kluczem.
dirty|brudny|This towel is [dirty].|Ten ręcznik jest brudny.
# W restauracji
menu|menu, karta dań|Can I see the [menu], please?|Czy mogę zobaczyć menu?
waiter|kelner|The [waiter] is very nice.|Kelner jest bardzo miły.
I would like|chciałabym, chciałbym|[I would like] the soup, please.|Chciałabym zupę.
eat|jeść|We [eat] dinner at six.|Jemy kolację o szóstej.
drink|pić|What do you want to [drink]?|Czego chcesz się napić?
bill|rachunek|The [bill], please.|Poproszę rachunek.
ice cream|lody|The children want [ice cream].|Dzieci chcą lodów.
chocolate|czekolada|I love [chocolate].|Uwielbiam czekoladę.
with|z (kimś, czymś)|I drink tea [with] sugar.|Piję herbatę z cukrem.
without|bez|Coffee [without] milk, please.|Poproszę kawę bez mleka.
# Praca i zawody
job|praca (zawód)|I have a good [job].|Mam dobrą pracę.
teacher|nauczyciel, nauczycielka|My [teacher] is from England.|Moja nauczycielka jest z Anglii.
nurse|pielęgniarka|The [nurse] helps me.|Pielęgniarka mi pomaga.
driver|kierowca|The bus [driver] is nice.|Kierowca autobusu jest miły.
office|biuro|My son works in an [office].|Mój syn pracuje w biurze.
boss|szef|My [boss] is a good man.|Mój szef to dobry człowiek.
farmer|rolnik|The [farmer] has ten cows.|Rolnik ma dziesięć krów.
busy|zajęty|I am [busy] today.|Jestem dziś zajęta.
retired|na emeryturze|My husband is [retired].|Mój mąż jest na emeryturze.
computer|komputer|I work with a [computer].|Pracuję przy komputerze.
# Ludzie
man|mężczyzna|That [man] is my doctor.|Ten mężczyzna to mój lekarz.
woman|kobieta|The [woman] has a red bag.|Kobieta ma czerwoną torbę.
boy|chłopiec|The [boy] is six.|Chłopiec ma sześć lat.
girl|dziewczyna, dziewczynka|The [girl] has a cat.|Dziewczynka ma kota.
baby|niemowlę|The [baby] sleeps a lot.|Niemowlę dużo śpi.
friend|przyjaciel, przyjaciółka|She is my best [friend].|Ona jest moją najlepszą przyjaciółką.
people|ludzie|The [people] here are nice.|Ludzie są tu mili.
young|młody|Your doctor is very [young].|Twój lekarz jest bardzo młody.
tall|wysoki|My son is [tall].|Mój syn jest wysoki.
nice|miły, ładny|You are very [nice].|Jesteś bardzo miła.
# Co robię?
speak|mówić|I [speak] Polish.|Mówię po polsku.
read|czytać|I [read] books in the evening.|Wieczorem czytam książki.
write|pisać|Can you [write] it, please?|Czy możesz to napisać?
listen|słuchać|I [listen] to music.|Słucham muzyki.
learn|uczyć się|I [learn] English every day.|Codziennie uczę się angielskiego.
walk|chodzić, spacerować|I [walk] to work.|Chodzę do pracy pieszo.
sit|siedzieć|Can I [sit] here?|Czy mogę tu usiąść?
wait|czekać|[Wait] here, please.|Poczekaj tutaj, proszę.
play|grać, bawić się|The children [play] outside.|Dzieci bawią się na zewnątrz.
watch|oglądać|We [watch] TV in the evening.|Wieczorem oglądamy telewizję.
# Jeszcze więcej czasowników
do|robić|What do you [do] on Sunday?|Co robisz w niedzielę?
make|robić, przygotowywać|I [make] good cakes.|Robię dobre ciasta.
give|dawać|[Give] me the book, please.|Daj mi książkę, proszę.
take|brać|[Take] an apple.|Weź jabłko.
say|powiedzieć|How do you [say] "dom" in English?|Jak powiedzieć „dom” po angielsku?
ask|pytać|Can I [ask] you?|Czy mogę cię zapytać?
think|myśleć|I [think] he is at home.|Myślę, że on jest w domu.
remember|pamiętać|I don't [remember] his name.|Nie pamiętam jego imienia.
live|mieszkać, żyć|Where do you [live]?|Gdzie mieszkasz?
start|zaczynać|We [start] at nine.|Zaczynamy o dziewiątej.
# Gdzie to jest?
in|w|The key is [in] my bag.|Klucz jest w mojej torbie.
on|na|The cup is [on] the table.|Kubek jest na stole.
under|pod|The cat is [under] the bed.|Kot jest pod łóżkiem.
next to|obok|Sit [next to] me.|Usiądź obok mnie.
behind|za (z tyłu)|The garden is [behind] the house.|Ogród jest za domem.
in front of|przed (miejsce)|The car is [in front of] the house.|Samochód jest przed domem.
between|między|I sit [between] my sons.|Siedzę między moimi synami.
from|z, od|This letter is [from] my sister.|Ten list jest od mojej siostry.
to|do|We go [to] the park.|Idziemy do parku.
at home|w domu|I am [at home] now.|Jestem teraz w domu.
# Małe ważne słowa
and|i|My son [and] daughter are here.|Mój syn i córka są tutaj.
or|lub, albo|Tea [or] coffee?|Herbata czy kawa?
but|ale|I am tired [but] happy.|Jestem zmęczona, ale szczęśliwa.
very|bardzo|The cake is [very] sweet.|Ciasto jest bardzo słodkie.
also|również|I [also] have a dog.|Mam również psa.
this|ten, ta, to (blisko)|[This] is my room.|To jest mój pokój.
that|tamten, tamta, tamto|[That] house is beautiful.|Tamten dom jest piękny.
now|teraz|I am busy [now].|Jestem teraz zajęta.
more|więcej|I want [more] tea.|Chcę więcej herbaty.
for|dla|The flowers are [for] you.|Kwiaty są dla ciebie.
# Jak często?
always|zawsze|I [always] drink tea.|Zawsze piję herbatę.
often|często|We [often] eat fish.|Często jemy rybę.
sometimes|czasami|[Sometimes] I walk to work.|Czasami chodzę do pracy pieszo.
never|nigdy|I [never] drink beer.|Nigdy nie piję piwa.
every day|codziennie|I read [every day].|Czytam codziennie.
again|znowu, jeszcze raz|Say it [again], please.|Powiedz to jeszcze raz, proszę.
early|wcześnie|I get up [early].|Wstaję wcześnie.
late|późno, spóźniony|I am sorry, I am [late].|Przepraszam, jestem spóźniona.
before|przed (w czasie)|I read [before] dinner.|Czytam przed kolacją.
after|po (czymś)|We walk [after] lunch.|Po obiedzie spacerujemy.
# Telefon i internet
phone|telefon|My [phone] is new.|Mój telefon jest nowy.
call|dzwonić|[Call] me tomorrow.|Zadzwoń do mnie jutro.
message|wiadomość|I have a [message] from my son.|Mam wiadomość od syna.
send|wysyłać|[Send] me a photo, please.|Wyślij mi zdjęcie, proszę.
email|e-mail|I write an [email] to my friend.|Piszę e-mail do przyjaciółki.
internet|internet|Is the [internet] free here?|Czy internet jest tu darmowy?
password|hasło|What is the [password]?|Jakie jest hasło?
address|adres|This is my new [address].|To jest mój nowy adres.
letter|list, litera|I write a [letter] to my sister.|Piszę list do siostry.
battery|bateria|The [battery] is old.|Bateria jest stara.
# Czas wolny
music|muzyka|I like this [music].|Lubię tę muzykę.
song|piosenka|This [song] is beautiful.|Ta piosenka jest piękna.
sing|śpiewać|She can [sing].|Ona umie śpiewać.
dance|tańczyć|I love to [dance].|Uwielbiam tańczyć.
film|film|This [film] is very good.|Ten film jest bardzo dobry.
book|książka|I have a good [book].|Mam dobrą książkę.
game|gra|This [game] is easy.|Ta gra jest łatwa.
swim|pływać|I [swim] in the sea.|Pływam w morzu.
picture|obraz, obrazek|The [picture] is on the wall.|Obraz jest na ścianie.
favourite|ulubiony|Blue is my [favourite] colour.|Niebieski to mój ulubiony kolor.
# Ogród i przyroda
garden|ogród|I have flowers in my [garden].|Mam kwiaty w ogrodzie.
flower|kwiat|This [flower] is white.|Ten kwiat jest biały.
tree|drzewo|The [tree] is very old.|Drzewo jest bardzo stare.
grass|trawa|The [grass] is green.|Trawa jest zielona.
river|rzeka|The [river] is long.|Rzeka jest długa.
lake|jezioro|We swim in the [lake].|Pływamy w jeziorze.
forest|las|We walk in the [forest].|Spacerujemy po lesie.
village|wieś|My mother lives in a [village].|Moja matka mieszka na wsi.
long|długi|It is a [long] street.|To długa ulica.
short|krótki, niski|Her hair is [short].|Ona ma krótkie włosy.
# Kraje i języki
country|kraj|Poland is a beautiful [country].|Polska to piękny kraj.
Poland|Polska|I live in [Poland].|Mieszkam w Polsce.
Polish|polski, polskiego pochodzenia|I am [Polish].|Jestem Polką.
England|Anglia|My son lives in [England].|Mój syn mieszka w Anglii.
English|angielski|Do you speak [English]?|Czy mówisz po angielsku?
a little|trochę|I speak [a little] English.|Mówię trochę po angielsku.
word|słowo|What is this [word]?|Co to za słowo?
language|język (mowa)|English is a nice [language].|Angielski to ładny język.
slowly|powoli|Please speak [slowly].|Proszę mówić powoli.
world|świat|The [world] is small.|Świat jest mały.
# Kiedy potrzebujesz pomocy
police|policja|Call the [police]!|Zadzwoń na policję!
fire|ogień, pożar|Look, a [fire]!|Patrz, pożar!
careful|ostrożny|Be [careful], the soup is hot.|Uważaj, zupa jest gorąca.
lost|zgubiony|I am [lost], please help me.|Zgubiłam się, proszę mi pomóc.
find|znaleźć|I can't [find] my glasses.|Nie mogę znaleźć okularów.
wrong|zły, błędny|This is the [wrong] bus.|To jest niewłaściwy autobus.
glasses|okulary|Where are my [glasses]?|Gdzie są moje okulary?
wallet|portfel|My [wallet] is in the car.|Mój portfel jest w samochodzie.
broken|zepsuty|My phone is [broken].|Mój telefon jest zepsuty.
important|ważny|This letter is [important].|Ten list jest ważny.
# Krótkie rozmowy
see you later|do zobaczenia później|Goodbye, [see you later].|Do widzenia, do zobaczenia później.
have a nice day|miłego dnia|Thank you, [have a nice day]!|Dziękuję, miłego dnia!
no problem|nie ma problemu|Yes, [no problem].|Tak, nie ma problemu.
I don't know|nie wiem|Sorry, [I don't know].|Przepraszam, nie wiem.
let's go|chodźmy|It is late, [let's go].|Jest późno, chodźmy.
me too|ja też|"I am hungry." "[Me too]."|„Jestem głodna”. „Ja też”.
really|naprawdę|Is it [really] free?|Czy to naprawdę za darmo?
maybe|może|[Maybe] tomorrow.|Może jutro.
great|świetny, wspaniały|This is a [great] film.|To jest świetny film.
welcome|witaj, witamy|[Welcome] to Poland!|Witamy w Polsce!
# Rzeczy w domu
TV|telewizor, telewizja|The [TV] is very old.|Telewizor jest bardzo stary.
sofa|kanapa|The cat sleeps on the [sofa].|Kot śpi na kanapie.
lamp|lampa|The [lamp] is next to the bed.|Lampa jest obok łóżka.
clock|zegar|The [clock] is on the wall.|Zegar jest na ścianie.
wall|ściana|The [wall] is white.|Ściana jest biała.
mirror|lustro|There is a [mirror] in the bathroom.|W łazience jest lustro.
box|pudełko|What is in this [box]?|Co jest w tym pudełku?
pen|długopis|Can I have a [pen], please?|Czy mogę prosić o długopis?
paper|papier|I need [paper] and a pen.|Potrzebuję papieru i długopisu.
light|światło|The [light] in the kitchen is on.|Światło w kuchni jest włączone.
`;

export const A1_ID = 'a1', A1_VER = 1;
const L = TXT.trim().split(/^# /m).filter(Boolean).map(b => b.trim().split('\n'));
export const A1_LESSONS = L.map(b => b[0]);
export const courseA1 = () => ({
  lessons: A1_LESSONS,
  cards: L.flatMap(([, ...rows], k) => rows.map((row, i) => {
    const [w, t, e, tr] = row.split('|');
    return { id: `${A1_ID}-${k + 1}-${i}`, d: A1_ID, l: k + 1, w, t, x: '', e, tr, s: null };
  })),
});

// Znaczenia słów w zdaniach: to, czego nie ma na liście słów kursu (odmiany, drobne słówka, stałe zwroty).
const EXTRA = `
am=jestem|is=jest|are=są, jesteś, jesteśmy|was=był, była, było|has=ma|does=słówko, które tworzy pytanie
don't=nie (przy czasowniku)|doesn't=nie (przy czasowniku)|can't=nie mogę, nie może|would=słówko grzecznościowe: chciałabym
a=przedimek: jakiś, jeden (zwykle go nie tłumaczymy)|an=przedimek: jakiś, jeden (zwykle go nie tłumaczymy)|the=przedimek: ten konkretny (zwykle go nie tłumaczymy)
it=to, ono|me=mnie, mi|us=nas, nam|our=nasz, nasza, nasze|these=te, ci|some=trochę, kilka|every=każdy|first=pierwszy|best=najlepszy|many=wiele, dużo|much=dużo|little=mały
of=z, od (czego?)|at=o (godzinie), przy, w|by=czym? (autobusem, kartą)|out=na zewnątrz|over=nad, tam|too=za, zbyt|up=w górę|next=następny, przyszły|later=później
anna=Anna (imię)|tom=Tom (imię)|maria=Maria (imię)|smith=Smith (nazwisko)|mr=pan|mum=mama|london=Londyn|italy=Włochy|dom="dom" po polsku
thank=dziękować|excuse=wybaczyć|meet=poznać, spotkać|course=kurs|close=zamykać|o'clock=godzina (pełna)|look=patrzeć|sharp=ostry|strong=silny|dark=ciemny|post=poczta|straight=prosty|front=przód|ice=lód|cream=śmietana
lives=mieszka|opens=otwiera się|wants=chce|drinks=pije|goes=jedzie, idzie|costs=kosztuje|eats=je|likes=lubi|hurts=boli|starts=zaczyna się|rains=pada deszcz|snows=pada śnieg|sleeps=śpi|gives=daje|helps=pomaga|works=pracuje
coffees=kawy|books=książki|chairs=krzesła|eggs=jajka|days=dni|minutes=minuty|eyes=oczy|children=dzieci|months=miesiące|pounds=funty|photos=zdjęcia|hands=ręce|hours=godziny|legs=nogi|dogs=psy|trees=drzewa|cows=krowy|cakes=ciasta|sons=synowie|flowers=kwiaty
a lot=dużo|go out=wychodzić|over there=tam|see you=zobaczyć cię; na pożegnanie: do zobaczenia|happy birthday=wszystkiego najlepszego (z okazji urodzin)|take a photo=zrobić zdjęcie|there is=jest, znajduje się|is on=jest na; jest włączone|would like=chciałabym, chciałbym|I am sorry=przepraszam|how old=ile lat
`;
let dict, maxLen;
function build() {
  dict = new Map(EXTRA.trim().split(/[\n|]/).map(x => { const i = x.indexOf('='); return [x.slice(0, i).toLowerCase(), x.slice(i + 1)]; }));
  for (const [, ...rows] of L) for (const r of rows) { const [w, t] = r.split('|'); dict.set(w.toLowerCase(), t); }
  maxLen = Math.max(...[...dict.keys()].map(k => k.split(' ').length));
}
// Dzieli zdanie na kawałki [tekst, znaczenie | null]. Stałe zwroty (np. "get up") zostają razem.
export function gloss(text) {
  if (!dict) build();
  const parts = text.replace(/’/g, "'").match(/[A-Za-z']*[A-Za-z][A-Za-z']*|[^A-Za-z]+/g) || [], out = [];
  for (let i = 0; i < parts.length;) {
    if (!/[A-Za-z]/.test(parts[i])) { out.push([parts[i++], null]); continue; }
    let n = 1;
    for (let k = maxLen; k > 1; k--) {
      const g = parts.slice(i, i + 2 * k - 1);
      if (g.length === 2 * k - 1 && dict.has(g.join('').toLowerCase())) { n = 2 * k - 1; break; }
    }
    const x = parts.slice(i, i + n).join('');
    out.push([x, dict.get(x.toLowerCase()) ?? null]);
    i += n;
  }
  return out;
}
