/* NSS 393 learning content (original text). Each question: [question, correct, wrong, wrong, explanation].
 * Question ids come from category + position: add new questions at the END of a category only.
 */
(root => {
'use strict';
const quiz = {
nss: { title: 'NSS basics', icon: '🎖️', q: [
['When was the National Service Scheme launched?','24 September 1969','15 August 1947','26 January 1950','NSS began on 24 September 1969, during the birth centenary year of Mahatma Gandhi.'],
['What is the NSS motto?','Not Me, But You','Service Before Sleep','Unity and Discipline','The motto puts the community ahead of the self.'],
['Which wheel inspired the NSS badge?','The Konark Sun Temple wheel','The Ashoka Chakra','A spinning wheel','The badge is based on a wheel of the Konark Sun Temple in Odisha.'],
['What do the eight bars of the NSS badge wheel stand for?','The 24 hours of the day','Eight regions of India','Eight volunteers','They remind volunteers to be ready to serve round the clock.'],
['What does the red colour in the NSS badge suggest?','Energy and an active spirit','Danger','Sports achievement','Red indicates volunteers are lively, energetic and full of spirit.'],
['How many hours of regular service are expected over two years?','240 hours','60 hours','500 hours','The usual framework is 240 hours, about 120 in each year.'],
['How long is an NSS special camp usually?','7 days','1 day','30 days','Special camping programmes are normally seven days long.'],
['Who guides an NSS unit at the institution?','The Programme Officer','The school bus driver','Any senior student','The Programme Officer plans, guides and records unit activities.'],
['Which union ministry is responsible for NSS?','Youth Affairs and Sports','Defence','Commerce','NSS is a central scheme under the Ministry of Youth Affairs and Sports.'],
['National Youth Day (12 January) marks whose birth anniversary?','Swami Vivekananda','Jawaharlal Nehru','C. V. Raman','The day celebrates Vivekananda\u2019s call to young people.'],
['What should guide the choice of a unit activity?','Real community need','What looks best in photos','What another unit did','Good service starts by listening to the community.'],
['What should an NSS record contain?','What actually happened','Rounded-up attendance','Expected outcomes as if achieved','Honest records protect trust in the unit.']
]},
env: { title: 'Environment', icon: '🌿', q: [
['World Environment Day is observed on','5 June','22 April','16 September','5 June is led globally by the UN Environment Programme.'],
['World Water Day is observed on','22 March','7 April','2 October','22 March draws attention to freshwater.'],
['Which of these can be composted at home?','Vegetable peels','Batteries','Glass bottles','Food and plant waste breaks down into compost.'],
['Where should a dead battery go?','An authorised e-waste or hazardous-waste collection','The compost pit','A bonfire','Batteries contain materials that can pollute soil and water.'],
['Why should plastic not be burnt?','It releases harmful smoke','It makes too little ash','It cools the air','Open burning of plastic releases toxic pollutants.'],
['What matters most after planting a sapling?','Watering and survival checks','A group photo','Painting the tree guard','Only trees that survive deliver benefits.'],
['Rainwater harvesting mainly helps to','Store water or recharge groundwater','Increase road traffic','Dry out wells','Collected rain reduces pressure on other water sources.'],
['Which mosquito habit can a clean-up drive disrupt?','Breeding in stagnant water','Flying at night only','Living in the sea','Emptying containers removes breeding places.'],
['Mangroves are valuable because they','Protect coasts and shelter young fish','Produce plastic','Stop all rain','Their roots reduce erosion and serve as nurseries.'],
['Of the three Rs, which should come first?','Reduce','Recycle','Rebuy','Not creating waste is better than managing it later.'],
['World Ozone Day is observed on','16 September','5 December','1 May','It marks the Montreal Protocol of 1987.'],
['Which choice saves electricity at school?','Switching off unused fans and lights','Leaving chargers and screens on','Opening the fridge often','Small habits add up across many rooms.']
]},
health: { title: 'Health & first aid', icon: '⛑️', q: [
['What is India\u2019s single emergency response number?','112','411','999','112 connects to police, fire and medical emergency support.'],
['First step for a minor burn?','Cool it under running water for about 20 minutes','Apply toothpaste','Burst any blisters','Cool water limits damage. Get medical help for large or deep burns.'],
['For a nosebleed, the person should','Lean forward and pinch the soft part of the nose','Tilt the head far back','Lie flat on the back','Leaning forward keeps blood out of the throat.'],
['Heavy bleeding from a cut needs','Firm, direct pressure and urgent help','Washing only','Waiting an hour','Press with a clean cloth and call for help.'],
['An unresponsive person who is breathing normally should be','Placed on their side and watched while help comes','Given water','Left alone','The recovery position helps keep the airway clear. Avoid moving them if a neck or back injury is likely.'],
['After a snake bite you should','Keep the person still and get to hospital fast','Cut the wound and suck it','Tie a very tight cord','Cutting, sucking and tight cords cause harm. Antivenom is given in hospital.'],
['ORS is mainly used to','Replace fluid and salts lost in diarrhoea','Cure fractures','Treat burns','Mix it exactly as the packet says. Seek care for severe dehydration.'],
['Dengue is spread mainly by','Aedes mosquitoes','Houseflies','Drinking tea','Aedes often bite in the daytime and breed in clean standing water.'],
['After wading in flood water, a volunteer should','Ask a health worker about rat fever (leptospirosis)','Do nothing if they feel fine','Take any leftover medicine','Preventive medicine must be advised by a health worker.'],
['How long should hand washing with soap take?','At least 20 seconds','2 seconds','Only rinsing is needed','Scrub all surfaces, including between fingers.'],
['World Health Day is observed on','7 April','21 June','31 May','7 April marks the founding of the World Health Organization.'],
['A friend says they feel unable to cope. A good response is','Listen and help them reach a trusted adult or professional','Tell them to stop being dramatic','Promise never to tell anyone','Kind listening plus qualified help keeps people safer.']
]},
safety: { title: 'Disaster & road safety', icon: '🚧', q: [
['During an earthquake indoors, you should','Drop, cover and hold on','Run to the lift','Stand near windows','Protect your head under sturdy furniture until shaking stops.'],
['Moving flood water should be','Avoided on foot and by vehicle','Crossed quickly','Used for swimming practice','Even shallow moving water can knock a person down.'],
['During lightning outdoors, avoid','Tall isolated trees and open ground','Going indoors','Leaving the water','Shelter in a solid building.'],
['On finding a fire in a building, first','Raise the alarm and get out','Collect your books','Hide in a cupboard','Get out, stay out and call for help.'],
['Water should not be thrown on','An electrical fire','A small paper fire','Hot garden soil','Water conducts electricity.'],
['A two-wheeler rider and pillion should','Both wear helmets','Share one helmet','Wear helmets only on highways','Helmets protect on short trips too.'],
['Where should pedestrians cross?','At a zebra crossing or signal','Between parked buses','At a blind curve','Be visible and check both directions.'],
['Which is a possible landslide warning sign on a slope?','New cracks and tilting trees or poles','Bright sunshine','Birds singing','Move to safety and alert authorities.'],
['Childline, the helpline for children in distress, is','1098','1800','123','1098 is free and works across India.'],
['The district disaster control room number in Kerala is','1077','1234','7777','1077 reaches the district control room; 112 also works in emergencies.'],
['In a crowd that is getting too dense, you should','Move diagonally towards the edge calmly','Push straight forward','Sit on the floor','Keep your balance and protect your chest.'],
['Before a clean-up at a risky site, a team should','Check hazards and get responsible adults involved','Start and see what happens','Send the youngest first','Plan safety before effort.']
]},
civic: { title: 'Constitution & citizenship', icon: '⚖️', q: [
['The Constitution of India was adopted on','26 November 1949','15 August 1947','2 October 1950','26 November is observed as Constitution Day.'],
['It came into force on','26 January 1950','26 November 1949','1 May 1960','That is why 26 January is Republic Day.'],
['Who chaired the Drafting Committee?','Dr B. R. Ambedkar','Sardar Patel','Sarojini Naidu','Ambedkar led the committee that drafted the text.'],
['Fundamental Duties are listed in','Article 51A','Article 370','Article 1','Citizens\u2019 duties were added in 1976.'],
['The voting age in India is','18 years','16 years','25 years','The 61st Amendment lowered it from 21 to 18.'],
['National Voters\u2019 Day is observed on','25 January','14 November','8 March','It marks the founding of the Election Commission.'],
['Which Article abolishes untouchability?','Article 17','Article 7','Article 71','Article 17 forbids untouchability in any form.'],
['Free and compulsory education is a right for ages','6 to 14','3 to 25','10 to 18','Article 21A and the RTE Act provide this.'],
['The Right to Information Act was passed in','2005','1975','2019','It lets citizens request information from public authorities.'],
['Which is a local self-government body?','Grama Panchayat','United Nations','Supreme Court','Panchayats manage local development.'],
['Which value in the Preamble means a sense of brotherhood and sisterhood?','Fraternity','Monarchy','Profit','Fraternity assures individual dignity and national unity.'],
['Respecting diversity in a team means','Giving everyone a fair voice','Choosing only close friends','Mocking unfamiliar customs','Inclusion is part of good citizenship.']
]},
digital: { title: 'Digital safety & rights', icon: '🔐', q: [
['Someone phones asking for your OTP. You should','Refuse and end the call','Read it out','Send a screenshot','Banks and officials do not need your OTP.'],
['India\u2019s cyber financial fraud helpline is','1930','101','1091','Call quickly; reports can also be made at cybercrime.gov.in.'],
['A strong password is','Long and used for one account only','Your date of birth','The same everywhere','Length and uniqueness matter most.'],
['Two-step verification helps because','A stolen password alone is not enough','It removes all passwords','It speeds up the internet','A second check protects the account.'],
['A dramatic message asks you to forward it now. First','Verify it with a reliable source','Forward it to all groups','Add your own details','False alerts can cause real harm.'],
['A photo found online is','Not automatically free to use','Always free','Yours if you crop it','Check the licence or ask permission, and give credit.'],
['Before posting a photo of a person you helped','Get informed permission','Tag their address','Post first, ask later','Privacy and dignity come first; extra care is needed for children.'],
['An app asks for permissions it does not need. You should','Deny them or not install it','Allow everything','Share your PIN too','Give only what a feature truly needs.'],
['Software updates matter because they','Often fix security holes','Always delete photos','Are only decoration','Install updates from official sources.'],
['An APK from an unknown link should be','Treated as unsafe and not installed','Installed to check it','Forwarded to friends','Install only from sources you trust.'],
['Volunteer personal details should be','Kept private and shared only when needed with permission','Published to show numbers','Printed on posters','Collect the minimum and protect it.'],
['A backup file with personal data is best','Password-protected and kept private','Posted in a public group','Named after the password','Anyone with an unprotected file can read it.']
]},
kerala: { title: 'Kerala & our region', icon: '🌴', q: [
['Kerala Piravi is celebrated on','1 November','1 January','15 March','The state was formed on 1 November 1956.'],
['How many districts does Kerala have?','14','7','28','Kerala has 14 districts.'],
['Malappuram district was formed in','1969','1947','1991','It was formed on 16 June 1969.'],
['Nilambur is especially known for','Teak plantations','Salt pans','Snow peaks','Nilambur has historic teak plantations and a teak museum.'],
['Which river flows past Nilambur?','Chaliyar','Ganga','Godavari','The Chaliyar is one of Kerala\u2019s major rivers.'],
['Silent Valley National Park is in','Palakkad district','Alappuzha district','Kasaragod district','It protects rainforest of the Western Ghats.'],
['Kerala\u2019s state bird is the','Great hornbill','Peacock','House crow','The great hornbill depends on healthy forests.'],
['Kerala\u2019s state flower comes from the','Kanikonna tree','Rose bush','Lotus plant','Kanikonna is the golden shower tree.'],
['Kudumbashree is mainly','A community network led by women','A cricket league','A bus service','It works for poverty reduction and local empowerment.'],
['The Akshaya e-literacy project began as a pilot in','Malappuram','Delhi','Jaipur','Akshaya started in Malappuram district in 2002.'],
['Kerala\u2019s longest river is the','Periyar','Kabani','Bharathapuzha','The Periyar is about 244 km long.'],
['The mountain range along Kerala\u2019s east is the','Western Ghats','Himalayas','Aravallis','The Western Ghats are a global biodiversity hotspot.']
]},
service: { title: 'Volunteer conduct', icon: '🤝', q: [
['Before designing a project, first','Listen to the people it is for','Print the banner','Decide the headline','People know their own needs best.'],
['If you do not know a figure for a report','Mark it unconfirmed or leave it out','Estimate high','Copy last year','Invented numbers damage credibility.'],
['A teammate is being left out. You should','Invite them in and speak up kindly','Ignore it','Join the teasing','A good team makes room for everyone.'],
['You promised to attend but cannot. You should','Tell the leader early','Stay silent','Send a false reason','Early notice lets others plan.'],
['While visiting a home for a survey','Ask consent and respect a refusal','Enter without asking','Photograph private rooms','Participation must be voluntary.'],
['A task is beyond your training. You should','Ask a qualified adult','Try anyway','Pretend it is done','Knowing your limits keeps people safe.'],
['Money collected for an activity should be','Recorded with receipts and checked','Kept without notes','Mixed with personal cash','Transparency protects everyone.'],
['The best measure of an activity is','The difference it made and what was learned','The number of selfies','The size of the stage','Reflect on outcomes and follow-up.'],
['Feedback from the community should be','Heard and used to improve','Deleted','Argued with','It is how service gets better.'],
['A leader\u2019s most useful habit is','Sharing work and credit fairly','Doing everything alone','Blaming others','Shared ownership builds a unit.'],
['Gifts or favours offered for special treatment should be','Politely declined and reported','Accepted quietly','Requested from others','Fairness means no special favours.'],
['After a camp, a unit should','Follow up on promises made','Forget the site','Remove all records','Continuity builds trust.']
]}
};

/* Seven-day interactive story. choice: [label, what happens, points 0-3, optional next scene] */
const story = {
title: 'Seven days at Puzhayoram',
intro: 'A fictional NSS special camp in an imaginary riverside ward. Your choices shape how the village remembers your team.',
start: 'd1',
scenes: {
d1:{day:1,title:'The bus stops at the river road',text:'Your team of volunteers arrives with bedrolls, a first-aid box and a poster that already says what the camp will achieve. Meena teacher, your Programme Officer, asks you to plan the first afternoon.',choices:[
['Walk the ward in small groups and listen first','An elderly shopkeeper, Kunjumon, says the poster is wrong: the trouble is not litter. The drain by the anganwadi floods every June.',3,'d1b'],
['Start cleaning the road at once','The road looks good by evening. By morning it looks the same, and nobody knows your names.',1],
['Put up the poster and take a team photo','Children enjoy the photo. A woman asks, politely, who decided what the ward needs.',0]]},
d1b:{day:1,title:'The blocked drain',text:'Kunjumon leads you to the drain. It is deep, broken in places and smells of chemicals near one end.',choices:[
['Mark it on a map and ask the ward member and health worker to see it','The health worker spots that one stretch needs trained workers. The rest is safe for supervised volunteers.',3],
['Send the strongest volunteers in today','Meena teacher stops them in time. Nobody is hurt, but the afternoon is lost.',0],
['Note it and hope someone else reports it','The note stays in a bag.',1]]},
d2:{day:2,title:'A list of names',text:'Rafi wants to run a household survey. His form asks for income, caste, illnesses and phone numbers.',choices:[
['Ask only what the project needs, with consent','The form shrinks to five questions. More families open their doors.',3],
['Collect everything now, decide later','Several families stop answering. Rafi now carries a bag of sensitive papers.',0],
['Cancel the survey altogether','You avoid risk, but you are now guessing what people need.',1]]},
d3:{day:3,title:'Rain at noon',text:'Dark clouds gather while half the team is near the riverbank planting saplings.',choices:[
['Stop work and move everyone to the school, then count heads','Twenty minutes later the river rises over your planting line. Everyone is dry and present.',3],
['Finish the last row quickly','The bank turns slippery. Devu slides and twists an ankle.',0,'d3b'],
['Let each person decide','Some leave, some stay, and nobody knows who is where.',1,'d3b']]},
d3b:{day:3,title:'After the scramble',text:'The team gathers, muddy and quiet. Someone suggests not writing any of this down.',choices:[
['Tell Meena teacher exactly what happened and record it','She thanks you. A simple rain rule is added for the rest of the camp.',3],
['Keep it between volunteers','The same confusion almost happens again the next day.',0],
['Blame the weather and move on','The weather was not the only problem, and everyone knows it.',1]]},
d4:{day:4,title:'Arun is quiet',text:'Arun, usually the first to joke, has skipped two meals. He says older boys outside camp keep pushing him to try something with them.',choices:[
['Listen without judging and go with him to Meena teacher','She helps him contact his family and a counsellor. He stays for the rest of camp.',3],
['Promise to keep it secret whatever happens','The secret weighs on both of you, and Arun gets no real help.',0],
['Tell the group so they can watch him','Arun hears his name in whispers and stops talking to anyone.',0]]},
d5:{day:5,title:'The photograph',text:'You have a moving photo of a grandmother receiving a water filter. It would make the camp look wonderful online.',choices:[
['Ask her permission, explaining where it will appear','She agrees to a photo of her hands and the filter, not her face. It is a beautiful picture.',3],
['Post it now with her name and house location','Her grandson asks you to remove it. Trust takes the rest of the day to repair.',0],
['Use a picture of another camp from the internet','A volunteer recognises it. The report now has to explain a false image.',0]]},
d6:{day:6,title:'Numbers for the report',text:'The official who may visit likes big numbers. You counted 34 households; a friend suggests writing 100.',choices:[
['Write 34, with what changed and what did not','The report is short and solid. The ward member uses it to request drain repairs.',3],
['Write 100','Someone asks for the list of households. There are only 34.',0],
['Leave all numbers out','Nothing false is said, but the drain request has no evidence behind it.',1]]},
d7:{day:7,title:'Before the bus leaves',text:'The camp fire is over. Kunjumon asks, “And after today?”',choices:[
['Agree who will check the drain and saplings next month','Three volunteers put dates in the unit plan. Kunjumon writes down the first one too.',3],
['Promise to come back some day','He smiles. He has heard that before.',1],
['Say the camp is complete','The bus pulls away. The questions stay behind.',0]]}
},
order: ['d1','d2','d3','d4','d5','d6','d7'],
endings: [
[20,'A unit the ward will remember','You listened, kept people safe, told the truth and planned to return. In June, the anganwadi floor stays dry and Kunjumon sends a message to say so.'],
[12,'A good start with lessons','Real good came from the week, and some trust was lost on the way. Your team writes down what to do differently next time.'],
[0,'Busy, but not yet service','There was plenty of activity, but the ward was rarely asked or protected. Play again and see what changes when listening comes first.']
]};

const shop = [
{id: 'theme-monsoon', type: 'theme', key: 'monsoon', name: 'Monsoon Teal theme', cost:60},
{id: 'theme-sunrise', type: 'theme', key: 'sunrise', name: 'Sunrise theme', cost:90},
{id: 'theme-plum', type: 'theme', key: 'plum', name: 'Evening Plum theme', cost:120},
{id:'title-listener',type:'title',name:'Good Listener',cost:80},
{id:'title-green',type:'title',name:'Green Guardian',cost:150},
{id:'title-safety',type:'title',name:'Safety First',cost:200},
{id:'title-scholar',type:'title',name:'NSS Scholar',cost:400},
{id:'title-champion',type:'title',name:'Unit 393 Champion',cost:700}
];
root.NSS393_CONTENT = { quiz, story, shop };
})(globalThis);
