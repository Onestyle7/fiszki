import { PRACA } from './kurs-praca.js';
import { ZYCIE } from './kurs-zycie.js';

// Kurs B2 → C1: 100 lekcji, 1000 haseł. Tu lekcje 1-24, dalej na przemian praca i życie codzienne.
// Numery lekcji i kolejność haseł tworzą id, więc nowe lekcje dopisuj na końcu plików. Lekcja: # tytuł, potem 6 słów i kolokacji oraz 4 phrasal verbs (zawsze ostatnie).
// Wiersz: hasło | tłumaczenie | opis | zdanie. W nawiasie [ ] forma, która wypada w ćwiczeniu z luką.
export const KURS_ID = 'c1';
export const KURS_VER = 2;
export const LESSONS_IN = { 1: 24 }; // ile lekcji miały starsze wersje
const TXT = `
# Opinie i argumenty
compelling|przekonujący|so strong or interesting that you believe it or keep paying attention|She made a [compelling] case for changing the law.
flawed|wadliwy, błędny|containing a mistake or weakness|The whole study is [flawed] because the sample was too small.
acknowledge|przyznać, uznać|to accept or admit that something is true|He refused to [acknowledge] that he had made a mistake.
draw a conclusion|wyciągnąć wniosek|to decide what is true after looking at the facts|It is too early to [draw a conclusion] from one survey.
be inclined to|być skłonnym coś zrobić|to feel that you would probably like to do or believe something|I [am inclined to] agree with you on this one.
bias|stronniczość, uprzedzenie|an unfair preference that affects your judgement|The article shows a clear [bias] against big companies.
point out|zwrócić uwagę na coś|to tell someone about a fact they may have missed|She [pointed out] that the numbers did not add up.
back up|poprzeć (dowodami)|to support a claim with facts|You need data to [back up] a statement like that.
rule out|wykluczyć|to decide that something is not possible|Police have [ruled out] murder as the cause of death.
boil down to|sprowadzać się do|to have one thing as the main reason or most important part|Most of our arguments [boil down to] money.
# Praca pod presją
workload|obciążenie pracą|the amount someone has to do in their job|My [workload] has doubled since Anna left the team.
daunting|onieśmielający, przytłaczający|making you feel nervous because it seems very difficult|Speaking to 500 people is a [daunting] task.
meet a deadline|dotrzymać terminu|to finish something on time|We worked all weekend to [meet a deadline] set by the client.
tedious|żmudny, nużący|long, slow and boring|Copying the data by hand is [tedious] work.
juggle|godzić (wiele spraw naraz)|to manage several activities at the same time|She [juggles] two jobs and a degree.
cut corners|iść na skróty (kosztem jakości)|to do something badly in order to save time or money|If you [cut corners] on safety, someone will get hurt.
burn out|wypalić się|to become exhausted by working too hard for too long|He [burned out] after three years at the agency.
keep up with|nadążać za|to move or progress at the same speed as something|I can't [keep up with] all these emails.
knuckle down|przysiąść fałdów|to start working hard after being lazy or distracted|Exams are close, so it is time to [knuckle down].
wind down|zrelaksować się, wyciszyć się|to relax slowly after work or stress|I read for an hour to [wind down] before bed.
# Zmiana i rozwój
gradual|stopniowy|happening slowly over a long period|There has been a [gradual] improvement in his health.
unprecedented|bezprecedensowy|never having happened before|The storm caused [unprecedented] damage.
undergo|przechodzić (zmianę, zabieg)|to experience a change or a medical treatment|The city has [undergone] a complete transformation.
thrive|kwitnąć, świetnie się rozwijać|to grow and be very successful|Some plants [thrive] in the shade.
shift|zmiana, przesunięcie|a move from one position, idea or direction to another|We are seeing a [shift] in how people shop.
pave the way for|utorować drogę|to make it possible for something to happen later|Her research [paved the way for] a new treatment.
phase out|stopniowo wycofać|to stop using something in stages|The company will [phase out] plastic packaging by May.
bring about|spowodować, wywołać|to make something happen, especially a change|The internet has [brought about] huge changes in education.
catch on|przyjąć się, zyskać popularność|to become popular or fashionable|I doubt this trend will ever [catch on] here.
adapt to|przystosować się do|to change your behaviour to suit a new situation|It took me months to [adapt to] life in London.
# Relacje
considerate|taktowny, liczący się z innymi|careful not to upset or bother other people|It was [considerate] of you to call first.
hold a grudge|chować urazę|to stay angry with someone about the past|He never [holds a grudge] for more than a day.
mutual|wzajemny|felt or done equally by two people|Their friendship is based on [mutual] respect.
resent|mieć za złe, czuć urazę|to feel angry because something seems unfair|She [resented] being treated like a child.
outgoing|towarzyski, otwarty|friendly and happy to meet new people|My brother is far more [outgoing] than I am.
take for granted|uważać za oczywiste, nie doceniać|to fail to value something because it is always there|Clean water is often [taken for granted].
fall out with|pokłócić się z|to argue with someone and stop being friendly|I [fell out with] my cousin over money.
make up|pogodzić się|to become friends again after an argument|They argue a lot but always [make up] by evening.
look up to|podziwiać, szanować|to admire and respect someone|I have always [looked up to] my grandmother.
let down|zawieść (kogoś)|to disappoint someone who was counting on you|I felt [let down] when nobody came to help.
# Pieniądze
affordable|przystępny cenowo|cheap enough for most people to buy|There is not enough [affordable] housing in the city.
thrifty|oszczędny, gospodarny|careful with money and not wasting it|My [thrifty] aunt repairs everything herself.
expenditure|wydatki|the total amount a person or government spends|Public [expenditure] on health has risen sharply.
make ends meet|wiązać koniec z końcem|to have just enough money to live|With rising rents, many families struggle to [make ends meet].
debt|dług|money that you owe|It took him ten years to pay off his [debt].
lucrative|dochodowy, intratny|producing a lot of profit|She left teaching for a more [lucrative] career.
cut back on|ograniczyć (wydatki, ilość)|to spend, use or eat less of something|We need to [cut back on] eating out.
splash out on|zaszaleć i wydać dużo na|to spend a lot on something you do not really need|They [splashed out on] a luxury hotel.
get by|jakoś sobie radzić, wyżyć|to manage with only just enough|It's hard to [get by] on one salary.
set aside|odłożyć (na później)|to save something for a special purpose|I [set aside] a little money every month.
# Problemy i rozwiązania
setback|niepowodzenie, komplikacja|a problem that delays your progress|Losing the investor was a serious [setback].
tackle|zmierzyć się z (problemem)|to make a determined effort to deal with something difficult|The government must [tackle] youth unemployment.
root cause|pierwotna przyczyna|the basic reason why a problem exists|We fixed the error but never found the [root cause].
viable|wykonalny, realny|able to work successfully in practice|Is there a [viable] alternative to flying?
alleviate|złagodzić|to make pain or a problem less severe|This medicine will [alleviate] the symptoms.
overlook|przeoczyć|to fail to notice something important|It is easy to [overlook] small mistakes when you are tired.
sort out|uporządkować, rozwiązać|to deal with a problem successfully|I need to [sort out] my visa before June.
come up with|wymyślić|to think of an idea or plan|Who [came up with] this brilliant name?
crop up|niespodziewanie się pojawić|to appear or happen when you do not expect it|I can't come tonight, something has [cropped up].
get round|obejść (przeszkodę, przepis)|to find a way of avoiding a problem or rule|Some firms try to [get round] the new tax law.
# Decyzje
hesitant|niezdecydowany, wahający się|slow to act or speak because you are not sure|She was [hesitant] about signing the contract.
weigh up|rozważyć za i przeciw|to think carefully about the good and bad sides before choosing|You should [weigh up] the risks before you invest.
crucial|kluczowy|extremely important|Sleep plays a [crucial] role in learning.
trade-off|kompromis, coś za coś|a situation where you accept something bad to get something good|There is always a [trade-off] between price and quality.
drawback|wada, minus|a disadvantage of something|The main [drawback] of the flat is the noise.
second thoughts|wątpliwości, rozmyślenie się|doubts about a decision you have already made|He is having [second thoughts] about moving abroad.
back out of|wycofać się z|to decide not to do something you promised|The buyer [backed out of] the deal at the last minute.
opt for|zdecydować się na|to choose one thing instead of another|Most guests [opt for] the vegetarian menu.
sleep on|przespać się z (decyzją)|to wait until the next day before deciding|It is a big decision, so I want to [sleep on] it.
go for|wybrać, wziąć|to choose a particular thing|I think I will [go for] the blue one.
# Negocjacje
reach a compromise|osiągnąć kompromis|to agree after each side gives up part of what it wants|After hours of talks they [reached a compromise].
leverage|karta przetargowa, siła nacisku|power to influence people and get what you want|Having another job offer gives you [leverage].
reluctant|niechętny|not willing to do something|He was [reluctant] to discuss his salary.
binding|wiążący|that must be obeyed by law|A verbal promise is not legally [binding].
concession|ustępstwo|something you allow the other side in order to end an argument|The union won an important [concession] on pay.
mutually beneficial|obopólnie korzystny|good for both sides|We hope for a [mutually beneficial] partnership.
back down|ustąpić, wycofać się z żądań|to admit defeat or stop demanding something|Neither side was willing to [back down].
hold out for|upierać się przy lepszej ofercie|to refuse to accept less than you want|She is [holding out for] a higher price.
settle for|zadowolić się (czymś gorszym)|to accept something that is not exactly what you wanted|Don't [settle for] second best.
iron out|wygładzić, dopracować (szczegóły)|to remove small remaining problems|We still have to [iron out] a few details.
# Marketing i klienci
appeal to|przemawiać do, podobać się|to be attractive or interesting for someone|The design should [appeal to] younger buyers.
retain|zatrzymać, utrzymać|to keep someone or something|It costs less to [retain] customers than to find new ones.
incentive|zachęta|something that encourages you to act|Free delivery is a strong [incentive] to buy more.
target audience|grupa docelowa|the people a product or message is aimed at|Students are not our [target audience].
raise awareness|podnosić świadomość|to make more people know about a problem or product|The campaign aims to [raise awareness] of skin cancer.
tailor|dopasować (do potrzeb)|to adjust something for a particular person or purpose|We [tailor] each message to the reader's needs.
roll out|wdrożyć, wprowadzić na rynek|to make a new product or system available|They will [roll out] the new app in stages.
tap into|wykorzystać (potencjał, rynek)|to make use of a source of energy, money or knowledge|The brand has [tapped into] a growing market.
stand out|wyróżniać się|to be easy to notice because of being different|Your subject line has to [stand out] in a full inbox.
sign up for|zapisać się na|to agree to receive or take part in something|Over a thousand people [signed up for] the newsletter.
# Dane i badania
evidence|dowody|facts that show something is true|There is no [evidence] that the drug works.
significant|znaczący, istotny|large or important enough to be noticed|We saw a [significant] rise in sales.
assumption|założenie|something you believe is true without proof|Your plan rests on the [assumption] that prices will fall.
accurate|dokładny, precyzyjny|correct in every detail|We need [accurate] figures by noon.
correlation|korelacja, związek|a connection between two things that change together|There is a [correlation] between sleep and memory.
misleading|wprowadzający w błąd|making you believe something false|The chart is [misleading] because the scale starts at 50.
carry out|przeprowadzić|to do or complete a task such as a study|The team [carried out] a survey of 2,000 users.
account for|stanowić (część), wyjaśniać|to form a particular amount or part of something|Mobile users [account for] 70% of our traffic.
look into|zbadać (sprawę)|to investigate something|We are [looking into] the cause of the error.
narrow down|zawęzić|to reduce the number of possibilities|We have [narrowed down] the list to three names.
# Technologia
cutting-edge|najnowocześniejszy|using the newest and most advanced methods|The lab is full of [cutting-edge] equipment.
obsolete|przestarzały|no longer used because something newer exists|Fax machines are practically [obsolete].
seamless|płynny, bezproblemowy|happening without any interruptions or difficulties|The move to the new system was [seamless].
breach|naruszenie, wyciek|a failure to follow a law, or an attack that gets through security|A data [breach] exposed millions of passwords.
cumbersome|nieporęczny, uciążliwy|slow, complicated and difficult to use|The old booking process was [cumbersome].
user-friendly|łatwy w obsłudze|simple for people to operate|The new version is far more [user-friendly].
shut down|wyłączyć, zamknąć|to stop operating completely|The factory was [shut down] after the accident.
plug in|podłączyć do prądu|to connect a device to electricity|The printer works, you just forgot to [plug in] the cable.
hack into|włamać się do (systemu)|to get into a computer system without permission|Someone [hacked into] her email account.
scroll through|przewijać|to move down a screen to see more content|He spends hours [scrolling through] his phone.
# Zdrowie i samopoczucie
exhausted|wyczerpany|extremely tired|I was [exhausted] after the night shift.
detrimental|szkodliwy|causing harm or damage|Too much screen time is [detrimental] to sleep.
resilient|odporny psychicznie|able to recover quickly after difficulties|Children are often more [resilient] than adults.
chronic|przewlekły|continuing for a very long time, like an illness|He suffers from [chronic] back pain.
side effect|skutek uboczny|an unwanted result of taking medicine|Drowsiness is a common [side effect] of this drug.
well-being|dobrostan, dobre samopoczucie|the state of feeling healthy and happy|Regular exercise improves your [well-being].
come down with|zachorować na, złapać (chorobę)|to start to suffer from an illness|I think I am [coming down with] a cold.
get over|dojść do siebie po|to recover from an illness or bad experience|It took her weeks to [get over] the flu.
pass out|zemdleć|to become unconscious for a short time|He [passed out] from the heat.
work out|ćwiczyć, trenować|to exercise in order to be fit|I [work out] three times a week.
# Emocje
overwhelmed|przytłoczony|having too much to deal with or feeling too strongly|I felt completely [overwhelmed] in my first week.
frustrated|sfrustrowany|annoyed because you cannot achieve what you want|He gets [frustrated] when nobody listens.
relieved|czujący ulgę|happy because something bad did not happen|We were [relieved] to hear that she was safe.
anxious|niespokojny, zaniepokojony|worried and nervous about the future|I always feel [anxious] before a flight.
grateful|wdzięczny|wanting to thank someone|I am [grateful] for all your support.
lose your temper|stracić panowanie nad sobą|to suddenly become very angry|Try not to [lose your temper] with the kids.
calm down|uspokoić się|to stop feeling angry or excited|Take a deep breath and [calm down].
cheer up|rozchmurzyć się, rozweselić|to start to feel happier|She [cheered up] when she heard the news.
bottle up|dusić w sobie (emocje)|to hide strong feelings instead of showing them|It is unhealthy to [bottle up] your anger.
open up|otworzyć się (mówić o uczuciach)|to start to talk about your private feelings|He rarely [opens up] about his childhood.
# Media i informacje
credible|wiarygodny|able to be trusted or believed|Is this a [credible] source?
biased|stronniczy|unfairly supporting one side|The report was criticised for being [biased].
spread a rumour|rozsiewać plotkę|to tell many people something that may not be true|Someone [spread a rumour] that the shop was closing.
controversial|kontrowersyjny|causing a lot of public disagreement|The new law is highly [controversial].
coverage|relacja, nagłośnienie w mediach|the reporting of an event on television or in newspapers|The match got a lot of media [coverage].
vague|niejasny, ogólnikowy|not clear or not giving enough detail|His answer was so [vague] that nobody understood it.
make out|dosłyszeć, dostrzec z trudem|to manage to see or hear something with difficulty|I could barely [make out] what she was saying.
leak out|wyjść na jaw, przeciec|to become known although it was meant to be secret|News of the merger [leaked out] last night.
play down|bagatelizować|to make something seem less important than it is|The minister tried to [play down] the crisis.
gloss over|prześlizgnąć się po (temacie)|to avoid talking about something bad in detail|The brochure [glosses over] the hidden costs.
# Środowisko
sustainable|zrównoważony, trwały|able to continue without harming nature|We need a more [sustainable] way of farming.
scarce|deficytowy, rzadki|not easy to find or not enough|Clean water is [scarce] in this region.
depletion|wyczerpywanie się (zasobów)|the reduction of a resource until little is left|Overfishing leads to the [depletion] of fish stocks.
have an impact on|mieć wpływ na|to affect someone or something|Tourism [has an impact on] local wildlife.
drought|susza|a long period with little or no rain|The [drought] destroyed most of the crops.
curb|ograniczyć, ukrócić|to control or limit something harmful|New rules will [curb] air pollution.
die out|wymrzeć|to become less common and finally disappear|Many species will [die out] this century.
use up|zużyć do końca|to finish all of something|We have [used up] nearly half of our budget.
do away with|pozbyć się, znieść|to get rid of something completely|The city wants to [do away with] diesel buses.
wipe out|unicestwić, zmieść|to destroy something completely|The disease [wiped out] entire villages.
# Nauka i umiejętności
proficient|biegły|very skilled because of practice|She is [proficient] in three languages.
grasp|pojąć, zrozumieć|to understand something difficult completely|I couldn't [grasp] what the teacher meant.
steep learning curve|trudne początki, szybkie tempo nauki|a situation where you must master a lot in a short time|The new job has been a [steep learning curve].
retention|zapamiętywanie, utrzymanie|the ability to keep information in memory|Testing yourself improves [retention].
diligent|pilny, sumienny|working hard and with care|She is a [diligent] student who never misses a class.
command of|opanowanie, znajomość (języka)|the ability to use a language or subject well|He has an excellent [command of] English.
brush up on|odświeżyć (wiedzę)|to improve a skill you have partly forgotten|I need to [brush up on] my French before the trip.
drop out of|rzucić (szkołę, studia)|to leave a school or course before finishing|He [dropped out of] university to start a business.
pick up on|wychwycić, zauważyć|to notice something that is not obvious|She quickly [picked up on] his nervousness.
fall behind|zostać w tyle, mieć zaległości|to fail to stay level with others|If you miss a week, you will [fall behind].
# Precyzyjny język
subtle|subtelny, ledwo zauważalny|small and not easy to notice|There is a [subtle] difference between the two words.
blatant|rażący, jawny|done openly in a way that shocks people|That was a [blatant] lie.
inevitable|nieunikniony|certain to happen|Some mistakes are [inevitable] when you learn.
thorough|gruntowny, dokładny|including every possible detail|The doctor gave him a [thorough] examination.
likewise|podobnie, tak samo|in the same way|He voted against the plan, and I did [likewise].
nevertheless|niemniej jednak|in spite of what has just been said|The task was hard; [nevertheless], we finished it.
spell out|wyjaśnić dokładnie, wyłożyć|to explain something in a very clear and detailed way|Do I have to [spell out] why this is a bad idea?
sum up|podsumować|to give the main points in a few words|To [sum up], we need more time and money.
get across|przekazać (myśl), jasno wyrazić|to make people understand an idea|The speaker struggled to [get across] her message.
touch on|poruszyć krótko (temat)|to mention a subject briefly|The lecture only [touched on] the causes of the war.
# Kariera
promotion|awans|a move to a more important job|She got a [promotion] after only six months.
redundancy|zwolnienie z powodu redukcji|the loss of a job because it is no longer needed|The merger led to the [redundancy] of 200 workers.
track record|dotychczasowe osiągnięcia|all the past successes or failures of someone|We want a manager with a proven [track record].
rewarding|satysfakcjonujący|giving you a feeling of satisfaction|Nursing is hard but [rewarding] work.
versatile|wszechstronny|having many different skills or uses|He is a [versatile] actor who can also sing.
asset|atut, cenny nabytek|a useful quality, person or thing|Her calmness is a real [asset] in a crisis.
take on|przyjąć (obowiązki, pracownika)|to accept extra work or employ someone|I can't [take on] any more projects this month.
step down|ustąpić ze stanowiska|to leave an important position|The CEO will [step down] in March.
lay off|zwolnić (z braku pracy)|to stop employing people because there is no work|The factory had to [lay off] fifty people.
take over|przejąć (kontrolę, firmę)|to get control of something|Who will [take over] when the boss retires?
# Ryzyko i sukces
ambitious|ambitny|needing great effort to succeed, or wanting success|It is an [ambitious] plan, but it could work.
at stake|zagrożony, o który toczy się gra|that could be lost if things go wrong|Hundreds of jobs are [at stake].
overcome|pokonać, przezwyciężyć|to succeed in controlling a problem or fear|He [overcame] his fear of flying.
breakthrough|przełom|an important discovery or success after long work|Scientists have made a [breakthrough] in cancer research.
persevere|wytrwać, nie poddawać się|to keep trying despite difficulties|If you [persevere], you will see results.
reckless|lekkomyślny|not caring about danger or bad results|He lost his licence for [reckless] driving.
pay off|opłacić się, przynieść efekt|to bring good results after effort|All those hours of practice finally [paid off].
pull off|dokonać (czegoś trudnego)|to succeed in doing something very difficult|Nobody believed they could [pull off] such a win.
fall through|nie dojść do skutku|to fail to happen, for example a plan or deal|Our holiday plans [fell through] at the last minute.
live up to|sprostać (oczekiwaniom)|to be as good as people hoped|The film did not [live up to] my expectations.
# Społeczeństwo
inequality|nierówność|an unfair difference between groups of people|Income [inequality] keeps growing.
widespread|powszechny, rozpowszechniony|existing in many places or among many people|There is [widespread] support for the reform.
enforce|egzekwować (prawo)|to make people obey a law|The police [enforce] the speed limit strictly.
vulnerable|bezbronny, podatny na zagrożenia|easily hurt or attacked|We must protect the most [vulnerable] people.
welfare|opieka społeczna, dobro|help given by the state to people in need|More families now depend on [welfare].
entitled to|uprawniony do|having the right to receive something|All employees are [entitled to] four weeks of holiday.
crack down on|zaostrzyć walkę z|to become stricter in dealing with crime or bad behaviour|The city will [crack down on] illegal parking.
stand up for|stanąć w obronie|to defend a person or idea|You have to [stand up for] your rights.
get away with|uniknąć kary za|to do something wrong without being punished|He cheated and [got away with] it.
abide by|przestrzegać|to accept and obey a rule or decision|All players must [abide by] the rules.
# Codzienne życie
chore|obowiązek domowy|a boring job you do regularly at home|Ironing is my least favourite [chore].
spontaneous|spontaniczny|happening without planning|We took a [spontaneous] trip to the sea.
run errands|załatwiać sprawy na mieście|to make short trips to shops, the bank or the post office|I spent Saturday morning [running errands].
hectic|bardzo zabiegany, gorączkowy|very busy and full of activity|It has been a [hectic] week at home.
commute|dojeżdżać do pracy|to travel regularly to your job and back|I [commute] by train every day.
mundane|przyziemny, zwyczajny|ordinary and not exciting|Even [mundane] tasks can be relaxing.
run into|wpaść na kogoś|to meet someone by chance|I [ran into] an old friend at the station.
drop off|podrzucić, wysadzić|to take someone somewhere by car and leave them there|I [drop off] the kids at school at eight.
get round to|znaleźć w końcu czas na|to finally do something you have been meaning to do|I never [got round to] painting the fence.
stay up|nie kłaść się spać|to go to bed later than usual|We [stayed up] until two talking.
# Dyskusja i relacjonowanie
claim|twierdzić|to say something is true without giving proof|He [claims] he has never met her.
insist on|nalegać na, upierać się przy|to demand something firmly|She [insisted on] paying for dinner.
deny|zaprzeczać|to say that something is not true|The company [denies] any responsibility.
imply|sugerować, dawać do zrozumienia|to suggest something without saying it directly|Are you [implying] that I lied?
emphasise|podkreślać|to show that something is especially important|The coach [emphasised] the need for teamwork.
raise an issue|poruszyć problem|to mention a problem so that people can discuss it|I would like to [raise an issue] with the invoice.
talk into|namówić do|to persuade someone to do something|I was [talked into] buying a bigger car.
go over|przejrzeć, omówić|to check or discuss something carefully|Let's [go over] the plan once more.
cut off|przerwać (komuś), odciąć|to stop someone while they are speaking|She [cut off] the reporter in mid-sentence.
speak up|mówić głośniej, zabrać głos|to talk more loudly or say your opinion openly|Could you [speak up]? I can't hear you.
# Czas i plany
in the long run|na dłuższą metę|after a long period of time|Quality shoes are cheaper [in the long run].
upcoming|nadchodzący|happening soon|Are you ready for the [upcoming] exam?
postponement|przełożenie na później|a decision to move an event to a later date|Rain caused the [postponement] of the final.
simultaneously|jednocześnie|at exactly the same time|Nobody can read and listen [simultaneously].
time-consuming|czasochłonny|needing many hours to do|Editing video is very [time-consuming].
ahead of schedule|przed terminem|earlier than planned|The bridge was finished [ahead of schedule].
drag on|ciągnąć się, dłużyć się|to continue for longer than you want|The meeting [dragged on] for three hours.
bring forward|przyspieszyć (termin)|to change an event to an earlier time|The wedding was [brought forward] to May.
fit in|wcisnąć w grafik|to find time for someone or something|The dentist can [fit in] one more patient today.
hold up|opóźnić, zatrzymać|to delay someone or something|Sorry I'm late, I was [held up] in traffic.
# Styl C1
prone to|podatny na, skłonny do|likely to suffer from or do something bad|Tired drivers are [prone to] mistakes.
profound|głęboki, dogłębny|very great or deep, for example an effect|The book had a [profound] effect on me.
notion|pojęcie, wyobrażenie|an idea or belief about something|I reject the [notion] that talent is everything.
underlying|leżący u podstaw|real and important but not immediately obvious|Stress was the [underlying] cause of his illness.
far-fetched|naciągany, mało prawdopodobny|very unlikely to be true|His excuse sounded a bit [far-fetched].
by and large|ogólnie rzecz biorąc|mostly, when you think about everything together|[By and large], the new system works well.
dwell on|rozpamiętywać|to think or talk about something bad for too long|Try not to [dwell on] past mistakes.
stem from|wynikać z, mieć źródło w|to be caused by something|Most of his problems [stem from] a lack of sleep.
resort to|uciec się do|to do something bad because there is no other choice|They had to [resort to] legal action.
give in to|ulec (naciskom, pokusie)|to finally agree or stop fighting against something|Don't [give in to] pressure from your friends.
`;

const blocks = (txt, tag) => txt.trim().split(/^# /m).filter(Boolean).map(b => {
  const [title, ...rows] = b.trim().split('\n');
  return { title, tag, rows };
});
function build() {
  const pr = blocks(PRACA, 'praca'), zy = blocks(ZYCIE, 'na co dzień'), all = blocks(TXT, '');
  for (let i = 0; i < Math.max(pr.length, zy.length); i++) all.push(...[pr[i], zy[i]].filter(Boolean));
  return all;
}
const ALL = build();
export const LESSONS = ALL.map(b => b.title), TAGS = ALL.map(b => b.tag);
export const course = () => ({
  lessons: LESSONS,
  cards: ALL.flatMap(({ tag, rows }, k) => rows.map((row, i) => {
    const pv = tag ? row[0] === '+' : i > 5, [w, t, x, e] = row.replace(/^\+/, '').split('|');
    return { id: `${KURS_ID}-${k + 1}-${i}`, d: KURS_ID, l: k + 1, ...(pv ? { p: 1 } : {}), w, t, x, e, s: null };
  })),
});
