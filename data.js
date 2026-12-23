// Talie startowe. Wiersz: słowo | tłumaczenie | opis po angielsku | zdanie
const DECKS = [
  ['praca', 'Praca i spotkania', 'en', 0, `
deadline|termin końcowy|the latest time by which something must be finished|The deadline for this project is Friday.
schedule|harmonogram|a plan that shows when things will happen|My schedule is full until Thursday.
colleague|współpracownik|a person you work with|A colleague helped me fix the report.
agenda|plan spotkania|a list of things to discuss at a meeting|The first point on the agenda is the budget.
feedback|informacja zwrotna|comments about how well someone did something|Thanks for your feedback on my draft.
approve|zatwierdzić|to officially agree to a plan or request|My manager has to approve the budget.
postpone|przełożyć na później|to move an event to a later time|We need to postpone the meeting.
issue|problem, kwestia|a problem that people need to deal with|There is an issue with the payment form.
goal|cel|something you want to achieve|Our goal is to get more customers.
improve|ulepszyć, poprawić|to make something better|I want to improve my English.
reliable|niezawodny|someone or something you can trust to work well|We need a reliable supplier.
customer|klient|a person who buys something|The customer wants a refund.
revenue|przychód|the money a company receives from sales|Our revenue grew last year.
hire|zatrudnić|to give someone a job|They want to hire two developers.
skill|umiejętność|the ability to do something well|Writing is a useful skill.
report|raport|a document with information about something|I will send the report tomorrow.
suggest|zaproponować|to offer an idea for others to think about|I suggest a short break.
responsible|odpowiedzialny|having the duty to take care of something|She is responsible for sales.
audience|odbiorcy, publiczność|the group of people a message is meant for|Know your audience before you write.
estimate|oszacować|to guess a cost or size using what you know|Can you estimate the cost?`],
  ['rozmowy', 'Codzienne rozmowy', 'en', 1, `
actually|właściwie, tak naprawdę|used to say what is really true|I actually like Mondays.
probably|prawdopodobnie|very likely, but not certain|It will probably rain today.
although|chociaż|despite the fact that|Although it was late, we went out.
borrow|pożyczyć od kogoś|to take something and give it back later|Can I borrow your pen?
lend|pożyczyć komuś|to give something to someone for a short time|Could you lend me ten pounds?
neighbour|sąsiad|a person who lives next to you|Our neighbour has a loud dog.
tired|zmęczony|needing rest or sleep|I am too tired to cook.
weird|dziwny|strange or unusual|That was a weird dream.
enjoy|lubić, cieszyć się czymś|to get pleasure from something|I enjoy long walks.
remember|pamiętać|to keep something in your mind|Do you remember her name?
forget|zapomnieć|to fail to keep something in your mind|Don't forget your keys.
quiet|cichy|making very little noise|Please be quiet, the baby is asleep.
already|już|before now or earlier than expected|I have already eaten.
wonder|zastanawiać się|to think about something and want to know more|I wonder where he is.
cozy|przytulny|warm, comfortable and pleasant|This cafe is really cozy.
habit|nawyk|something you do often without thinking|Drinking coffee is a habit of mine.
choice|wybór|the act of picking between options|You made a good choice.
worry|martwić się|to keep thinking about bad things that may happen|Don't worry about the money.
hurry|spieszyć się|to move or act quickly|We have to hurry or we will be late.
share|dzielić się|to let others have or use part of something|Let's share a pizza.`],
  ['podroze', 'Podróże', 'en', 2, `
luggage|bagaż|the bags you take on a trip|My luggage is still in Rome.
delay|opóźnienie|a situation when something happens later than planned|There is a delay of two hours.
destination|cel podróży|the place you are going to|Paris is a popular destination.
journey|podróż|the act of going from one place to another|The journey takes five hours.
ticket|bilet|a piece of paper that lets you travel or enter|I bought a ticket online.
platform|peron|the place where you get on a train|The train leaves from platform four.
accommodation|zakwaterowanie|a place to stay or live in|The price includes accommodation.
receipt|paragon|a paper that shows what you paid for|Can I have a receipt, please?
customs|odprawa celna|the place at an airport where bags are checked|We waited an hour at customs.
abroad|za granicą|in or to another country|She works abroad.
crowded|zatłoczony|full of people|The beach was crowded in July.
currency|waluta|the money used in a country|What currency do they use there?
departure|odjazd, odlot|the act of leaving a place|Check your departure time.
arrive|przybyć, dotrzeć|to get to a place|We arrive at noon.
passenger|pasażer|a person travelling in a vehicle but not driving it|Each passenger can take one bag.
rent|wynająć|to pay money to use something for a time|Let's rent a car.
map|mapa|a drawing that shows where places are|The map shows all the bus stops.
border|granica|the line between two countries|We crossed the border at night.
sightseeing|zwiedzanie|visiting interesting places as a tourist|We spent the day sightseeing.
fare|opłata za przejazd|the money you pay to travel by bus, train or taxi|The bus fare is two euros.`],
  ['phrasal', 'Phrasal verbs', 'en', 3, `
give up|poddać się|to stop trying|Don't give up now.
look for|szukać|to try to find something|I have to look for my phone.
find out|dowiedzieć się|to get information about something|I want to find out the truth.
put off|odkładać na później|to delay doing something|Don't put off this task.
turn down|odrzucić|to refuse an offer|I had to turn down the job.
run out of|wyczerpać zapas|to have no more of something left|We will run out of milk soon.
get along|dogadywać się|to have a good relationship with someone|My sister and I get along well.
look after|opiekować się|to take care of someone or something|Can you look after my cat?
pick up|odebrać kogoś|to collect someone or something|I will pick up the kids at five.
come across|natknąć się|to find something by chance|You may come across old photos.
carry on|kontynuować|to continue doing something|Let's carry on with the lesson.
set up|założyć, skonfigurować|to start or prepare something new|She wants to set up a company.
figure out|rozgryźć, zrozumieć|to understand or solve something|I can't figure out this map.
break down|zepsuć się|to stop working, for example a car|Old cars break down often.
call off|odwołać|to cancel an event|They may call off the match.
bring up|poruszyć temat|to start talking about a subject|Please don't bring up politics.
fill in|wypełnić|to write information on a form|Please fill in this form.
check out|sprawdzić, obejrzeć|to look at something interesting|You should check out this song.
wake up|obudzić się|to stop sleeping|I wake up at seven.
take off|zdjąć, wystartować|to remove clothes, or to leave the ground|Please take off your shoes.`],
];

export function starterDecks() {
  const decks = [], cards = [];
  for (const [id, name, lang, color, rows] of DECKS) {
    decks.push({ id, name, lang, color, on: true });
    rows.trim().split('\n').forEach((row, i) => {
      const [w, t, x, e] = row.split('|');
      cards.push({ id: `${id}-${i}`, d: id, w, t, x, e, s: null });
    });
  }
  return { decks, cards };
}
