/* NSS 393 extra quiz questions (original wording). Each row: [question, correct, wrong, wrong, explanation].
 * Rows are appended AFTER the ones in nss393-content.js, so saved progress ids stay valid.
 * Add new rows only at the END of a category, and add the same row to the Malayalam and Hindi files.
 */
(root => {
'use strict';
const C = root.NSS393_CONTENT;
const add = (key, rows) => C.quiz[key].q.push(...rows);

add('nss', [
['Who launched NSS in 1969?','Dr V. K. R. V. Rao, Union Education Minister','Dr S. Radhakrishnan','Sardar Vallabhbhai Patel','Dr Rao launched the scheme on 24 September 1969.'],
['In about how many universities did NSS begin?','37','5','500','It began in 37 universities with about 40,000 volunteers.'],
['What does the navy blue in the NSS badge stand for?','The universe, of which NSS is a small part','The sea around India','A school uniform colour','NSS sees itself as a tiny part of the cosmos, ready to give its share.'],
['When is NSS Day observed?','24 September','2 October','12 January','It marks the launch of the scheme in 1969.'],
['In recent government communications NSS is also called','MY Bharat – National Service Scheme','National Cadet Corps','Bharat Scouts and Guides','NSS now works together with the MY Bharat youth platform.'],
['In which period were the national NSS awards instituted?','1993–94','1950–51','2019–20','The awards are now called the MY Bharat – NSS Awards.'],
['Why does a unit adopt a village or neighbourhood?','So that work continues and can be followed up','To own land there','To hold picnics','Staying with one community lets volunteers learn, return and check results.']
]);

add('env', [
['The International Day of Forests is observed on','21 March','5 June','8 December','The United Nations marks 21 March for all kinds of forests.'],
['World Wetlands Day is observed on','2 February','22 March','16 September','It marks the Ramsar Convention, signed on 2 February 1971.'],
['Which of these Kerala wetlands is a Ramsar site?','Vembanad–Kol','Kanakakkunnu grounds','Thekkinkadu Maidanam','Ramsar sites are wetlands recognised as internationally important.'],
['The Chipko movement is remembered for','Villagers hugging trees to stop them being cut','Cleaning a river with boats','Planting mangroves by the sea','In the 1970s, people in the Himalayan region embraced trees to protect them.'],
['Wet waste rotting without air in a dumping yard mainly gives off','Methane','Oxygen','Helium','Methane is a strong greenhouse gas. Composting with air reduces it.'],
['In Kerala, who collects sorted non-biodegradable waste from homes for local bodies?','Haritha Karma Sena','Traffic police','Post office staff','Haritha Karma Sena members collect it so that it can be recycled or disposed of properly.']
]);

add('health', [
['A dog bites someone. The first thing to do is','Wash with soap and running water for 15 minutes, then see a doctor','Apply chilli or turmeric','Tie it tightly and wait a week','Rabies can be prevented if treatment starts quickly.'],
['How often can a healthy man usually donate whole blood in India?','Once in 3 months (90 days)','Once a week','Only once in a lifetime','For women it is usually once in 120 days. A health check is done each time.'],
['The usual age and minimum weight for giving blood in India are','18 to 65 years and at least 45 kg','12 years and 30 kg','25 years and 70 kg','The blood bank also checks haemoglobin and general health.'],
['Someone is having a seizure. You should','Protect the head, move hard objects away and time it','Put a spoon in the mouth','Hold the arms and legs down','Turn them on their side when it stops. Call 112 if it lasts over 5 minutes.'],
['On a very hot day a person is hot, confused and not making sense. This is','An emergency: cool them quickly and call 112','Ordinary tiredness','A reason to give them hot tea','Heat stroke can kill. Move them to shade and start cooling at once.'],
['In adult CPR, chest compressions are given at about','100 to 120 a minute','20 to 30 a minute','200 to 220 a minute','Learn CPR hands-on from a certified trainer.'],
['Before touching a person who is getting an electric shock','Switch off the power','Pull them with bare hands','Pour water on them','Cut the supply first so that you do not become a second casualty.'],
['During dengue fever, which sign needs a doctor urgently?','Severe stomach pain or bleeding gums','Feeling a little thirsty','Wanting to sleep early','These can be warning signs of severe dengue.']
]);

add('safety', [
['The emergency helpline for a cooking gas (LPG) leak is','1906','1930','1098','Also close the regulator, open windows and keep flames away.'],
['If you smell cooking gas, what must you avoid?','Switching anything electrical on or off','Opening doors and windows','Closing the regulator','A tiny spark from a switch can ignite leaked gas.'],
['Besides 112, the fire service number is','101','104','139','112 also connects you to the fire service.'],
['An IMD red alert for heavy rain means','Take action: very dangerous weather is expected','No rain is expected','The rain is over','Follow official instructions and be ready to move.'],
['Someone is drowning and you are not a trained rescuer. You should','Call for help and reach or throw something that floats','Jump in at once','Watch quietly from the bank','Untrained rescuers often drown too.'],
['After a flood, before using electricity at home','Have the wiring checked by a qualified electrician','Switch everything on to dry it','Wipe the switches with a wet cloth','Water inside wiring and appliances can cause shock or fire.']
]);

add('civic', [
['Which Article gives children of 6 to 14 the right to education?','Article 21A','Article 14','Article 32','It was added by the 86th Amendment in 2002.'],
['How many Fundamental Duties does the Constitution list?','11','6','22','They are in Article 51A.'],
['The Preamble of the Constitution begins with','We, the people of India','By order of the government','All citizens of the world','The Constitution draws its authority from the people.'],
['Who wrote India’s National Anthem?','Rabindranath Tagore','Bankim Chandra Chattopadhyay','Subramania Bharati','Tagore wrote Jana Gana Mana. Bankim Chandra wrote Vande Mataram.'],
['NOTA on a voting machine means','None of the Above','Note All Answers','New Online Ticket','It lets a voter reject all the listed candidates.'],
['A Gram Sabha is made up of','All registered voters of the village panchayat area','Only the elected members','Only government officers','It is where people can question and guide their panchayat.']
]);

add('digital', [
['A “police officer” on a video call says you are under “digital arrest”. This is','A scam: end the call and report it to 1930','A real arrest you must obey','A reason to pay quickly','No agency arrests people over a video call.'],
['A cybercrime complaint can be filed online at','cybercrime.gov.in','A link sent to you by SMS','A social media comment','Keep screenshots, numbers and payment records ready.'],
['A lost phone can be reported and blocked through','The Sanchar Saathi portal','A forwarded chain message','Any shop’s website','Blocking the phone’s IMEI makes a stolen handset harder to use.'],
['India’s 2023 law on handling personal data is the','Digital Personal Data Protection Act','Motor Vehicles Act','Forest Rights Act','It sets duties for those who collect and use personal data.'],
['“Your KYC expires today, tap this link” is most likely','Phishing','A bank holiday notice','A software update','Open your bank’s own app or call the number printed on your card.'],
['A shocking video of a well-known person arrives. It may be a deepfake, so','Check trusted news and fact-checkers first','Forward it before it is removed','Believe it because it has sound','Video and voice can be faked convincingly.']
]);

add('kerala', [
['Kerala was formed as a state on','1 November 1956','15 August 1947','26 January 1950','Kerala Piravi marks this day.'],
['The highest peak in Kerala is','Anamudi','Chembra','Agasthyarkoodam','Anamudi, near Munnar, is about 2,695 metres high.'],
['The largest lake in Kerala is','Vembanad','Pookode','Sasthamkotta','Sasthamkotta is the largest freshwater lake; Vembanad is the largest of all.'],
['Kerala’s state animal is the','Indian elephant','Bengal tiger','Nilgiri tahr','The elephant also appears on the state emblem.'],
['Kerala’s state fish is the','Karimeen (pearl spot)','Sardine','Rohu','Karimeen lives in the backwaters.'],
['Kerala’s official state fruit is the','Jackfruit','Mango','Banana','It was declared the state fruit in 2018.'],
['Neelakurinji covers the hills in bloom about once every','12 years','Year','50 years','The last mass bloom around Munnar was in 2018.']
]);

add('service', [
['While working with children at a programme','Stay where other adults can see you','Take a child somewhere alone','Collect their personal phone numbers','Clear safeguarding habits protect both children and volunteers.'],
['Someone tells you a private problem during a visit. You should','Keep it private, and tell a responsible adult if anyone is in danger','Share it in the group chat','Promise secrecy whatever happens','Respect privacy, but never keep a danger to yourself.'],
['The community says your idea will not work for them. You should','Listen and change the plan','Do it anyway','Stop visiting','People who live there know what will last.'],
['Before holding a programme in a public place','Get the permissions needed','Assume it is fine','Tell the authorities afterwards','Permission protects volunteers and the public.']
]);

C.quiz.calendar = { title: 'Dates & big events', icon: '📅', q: [
['National Youth Day is observed on','12 January','14 November','5 September','It is the birth anniversary of Swami Vivekananda.'],
['National Science Day, 28 February, celebrates','C. V. Raman’s discovery of the Raman effect','The first Moon landing','The invention of zero','Raman announced the discovery in 1928.'],
['International Women’s Day is observed on','8 March','8 April','8 May','It celebrates women’s achievements and calls for equality.'],
['World TB Day is observed on','24 March','24 April','24 June','Robert Koch announced the TB bacterium on 24 March 1882.'],
['Earth Day is observed on','22 April','22 June','2 April','It began in 1970.'],
['World Red Cross and Red Crescent Day is observed on','8 May','1 July','10 December','It is the birth anniversary of Henry Dunant.'],
['World No Tobacco Day is observed on','31 May','1 May','31 December','It is led by the World Health Organization.'],
['World Blood Donor Day is observed on','14 June','14 February','1 August','It is the birth anniversary of Karl Landsteiner, who discovered blood groups.'],
['The International Day of Yoga is observed on','21 June','21 March','21 September','The United Nations adopted it in 2014; it was first held in 2015.'],
['National Sports Day, 29 August, honours','Major Dhyan Chand','P. T. Usha','Sachin Tendulkar','It is the birth anniversary of the hockey legend.'],
['Teachers’ Day in India, 5 September, marks the birth of','Dr S. Radhakrishnan','Dr A. P. J. Abdul Kalam','Maulana Azad','He was a teacher and later President of India.'],
['International Literacy Day is observed on','8 September','18 September','8 November','It is marked by UNESCO.'],
['Wildlife Week in India is held from','2 to 8 October','1 to 7 January','15 to 21 August','It starts on Gandhi Jayanti.'],
['World Mental Health Day is observed on','10 October','10 April','10 December','Asking for help is a sign of strength.'],
['National Unity Day, 31 October, marks the birth of','Sardar Vallabhbhai Patel','Jawaharlal Nehru','Lal Bahadur Shastri','Patel helped bring the princely states into the Union.'],
['National Education Day, 11 November, honours','Maulana Abul Kalam Azad','C. Rajagopalachari','Dr Zakir Husain','Azad was India’s first Education Minister.'],
['World AIDS Day is observed on','1 December','1 November','1 October','The day fights stigma and spreads correct information.'],
['International Volunteer Day is observed on','5 December','5 June','24 September','It thanks volunteers all over the world.'],
['Human Rights Day is observed on','10 December','10 October','26 November','The Universal Declaration of Human Rights was adopted on that day in 1948.'],
['National Mathematics Day, 22 December, honours','Srinivasa Ramanujan','Aryabhata','Shakuntala Devi','It is Ramanujan’s birth anniversary.'],
['India’s Census is normally held once every','10 years','5 years','4 years','The 2027 Census, India’s first digital one, counts people in early 2027.'],
['The normal term of the Lok Sabha is','5 years','4 years','6 years','It can be dissolved earlier.'],
['How often do about one third of Rajya Sabha members retire?','Every 2 years','Every 5 years','Never','The Rajya Sabha is a permanent House that renews itself in parts.'],
['A Finance Commission is normally set up every','5 years','1 year','20 years','Article 280 of the Constitution provides for it.'],
['The Summer Olympics after Paris 2024 are to be held in','Los Angeles in 2028','Tokyo in 2027','Delhi in 2029','The Summer Games come every four years.'],
['Which city is to host the 2030 Commonwealth Games?','Ahmedabad','London','Melbourne','The Commonwealth Games are usually held every four years.'],
['The 2027 men’s Cricket World Cup is to be hosted by','South Africa, Zimbabwe and Namibia','India alone','Japan and China','The one-day World Cup comes every four years.'],
['A leap year usually comes once every','4 years','2 years','10 years','Century years are leap years only if they divide by 400.']
]};
})(globalThis);
