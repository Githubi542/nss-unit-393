/* NSS 393 story library (original fiction). The seven-day camp story lives in nss393-content.js;
 * the others are here. choice: [label, what happens, points 0-3, optional next scene]
 * Ids of scenes and the order of choices are shared with the Malayalam and Hindi text files.
 */
(root => {
'use strict';
const C = root.NSS393_CONTENT;

const flood = {
id: 'flood', icon: '🌊', unit: 'part',
title: 'The night the river rose',
intro: 'A fictional night of heavy monsoon rain. Your school is about to become a relief camp, and small decisions will matter.',
start: 'f1',
scenes: {
f1: { day: 1, title: '9 pm: a forwarded message', text: 'Rain has not stopped for two days. Your phone buzzes: “DAM BROKEN!! WATER COMING IN 10 MINUTES!! SHARE NOW.” It has no name, no place and no time. Your ward group is already full of crying emojis.', choices: [
['Check with your Programme Officer and official district alerts before saying anything', 'The official alert says the river is rising and low houses should move. No dam has broken. You share only the official message, and people move calmly.', 3],
['Forward it everywhere so people hurry', 'People panic. One family leaves their medicines behind and an old man falls on the stairs.', 0],
['Ignore your phone until morning', 'You miss the official request for volunteers at the school.', 0]] },
f2: { day: 2, title: '10 pm: the school opens its doors', text: 'Families arrive soaked, carrying bundles, a hen in a basket and one very angry cat. The camp officer is on the phone. Someone needs to bring order to the corridor.', choices: [
['Start a register: names, number of people, medicines, infants, elderly, disabilities', 'Within an hour the camp officer knows who needs insulin and which family has a newborn.', 3],
['Hand out bread to whoever comes first', 'The fastest get two packets. A grandmother at the back gets none.', 1],
['Take photos of arrivals for the unit page', 'A woman covers her face and turns her child away.', 0]] },
f3: { day: 3, title: '11 pm: Ammini ammoomma', text: 'A neighbour says Ammini ammoomma, who lives alone by the river, refused to leave. The path to her house is now under brown, fast water.', choices: [
['Give her exact location to the fire and rescue team and the camp officer', 'Twenty long minutes later a boat brings her in, wrapped in a blanket and asking for her spectacles.', 3],
['Wade across with a friend before it gets worse', 'The current pulls at your legs. Somebody shouts.', 0, 'f3b'],
['Ring her relatives in the Gulf and wait', 'They are worried but cannot help from there. Precious time passes.', 1]] },
f3b: { day: 3, title: 'In the current', text: 'The water is at your waist and you cannot see the ground. Your friend grips your shirt.', choices: [
['Turn back together, and tell the rescue team what you saw', 'You make it back. The team thanks you for the landmark: the water is over the second step of her house.', 2, 'f4'],
['Push on, you are nearly there', 'A rescuer has to leave another house to pull you out. Both of you are safe, but the boat is late for ammoomma.', 0, 'f4']] },
f4: { day: 4, title: 'Midnight: the switchboard', text: 'Water creeps into the ground-floor store room. A little boy is sailing a paper boat near the switchboard.', choices: [
['Move the children upstairs and ask an adult to switch off the main supply', 'The boy’s boat sails on upstairs, in a bucket.', 3],
['Unplug the chargers yourself while standing in the water', 'A spark jumps. You are lucky, and shaking.', 0],
['Tell the boy to be careful', 'He nods and carries on playing.', 1]] },
f5: { day: 5, title: '2 am: thirst', text: 'Drinking water is nearly finished. The well beside the school looks clear in torchlight.', choices: [
['Boil water before anyone drinks it, keep it covered, and tell the health worker', 'The kitchen fire burns all night. Nobody gets sick from the water.', 3],
['Drink from the well, it looks clean', 'Flood water has entered the well. By noon, three children have diarrhoea.', 0],
['Ask everyone to wait until morning', 'Babies and elders cannot wait that long.', 1]] },
f6: { day: 6, title: 'Dawn: cuts and blisters', text: 'Several people, including two volunteers, waded through flood water with cuts on their feet. One volunteer says it is nothing.', choices: [
['Wash the cuts, write down who waded, and ask the health worker about leptospirosis prevention', 'The health worker explains the preventive medicine and gives it to those who need it.', 3],
['Take the leftover antibiotics from someone’s bag', 'Wrong medicine, wrong dose. The health worker is not pleased.', 0],
['Agree it is just a scratch', 'A week later your friend has a fever and muscle pain, and the doctor asks why nobody mentioned the water.', 0]] },
f7: { day: 7, title: 'Morning: a visitor', text: 'Something long and brown slides behind the rice sacks. A man picks up a stick.', choices: [
['Clear the room, keep watch from a distance and call a trained snake rescuer', 'The rescuer lifts out a harmless rat snake and releases it far away. The children cheer.', 3],
['Let him beat it', 'He misses. The snake, now frightened, darts towards the children.', 0],
['Try to flick it out with a broom', 'It coils around the broom. You drop everything and run.', 0]] },
f8: { day: 8, title: 'The water goes down', text: 'By evening, families begin to leave. Houses are full of mud. The register in your hand has phone numbers and medical notes.', choices: [
['Give the register to the camp officer, delete your copies, and plan a safe clean-up with gloves and boots', 'A week later your team cleans three homes. Ammini ammoomma supervises from a plastic chair.', 3],
['Write a long post about your night, with faces and names', 'Some families are hurt to find their worst night online.', 0],
['Go home to sleep and hand over nothing', 'The next shift starts the register again from the beginning.', 1]] }
},
order: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'],
endings: [
[20, 'Steady hands on a hard night', 'You checked before you shared, kept people safe and asked for the right help. Weeks later, families still say the school camp felt calm.'],
[12, 'Brave, with some close calls', 'You did real good, and a few choices could have hurt someone. Talk them through with your unit before the next monsoon.'],
[0, 'Courage needs a plan', 'Wanting to help is the start. Rumours, water, electricity and medicines all need care. Try again and notice which choices keep people safe.']
]};

const grove = {
id: 'grove', icon: '🌳', unit: 'part',
title: 'The grove that keeps the wells',
intro: 'A fictional ward has a small kaavu, a sacred grove older than anyone can remember. Your unit is asked to “clean it up”.',
start: 'g1',
scenes: {
g1: { day: 1, title: 'The old woman at the edge', text: 'Inside the grove the air is cool and full of insect song. Plastic bottles glint between the roots. Devaki amma, who has lived beside it for sixty years, says the grove is why her well never runs dry.', choices: [
['Listen to her and ask which parts people may enter, and when', 'She shows you the old boundary stones, and the path that everyone uses. Some places are left alone, and she tells you why.', 3],
['Start collecting plastic everywhere at once', 'You fill two sacks, and trample a patch of seedlings nobody pointed out to you.', 1],
['Tell her that is just a belief', 'She goes inside and shuts the door. Your questions about the grove will now go unanswered.', 0]] },
g2: { day: 2, title: 'Fresh stumps', text: 'At the far side you find two trees newly cut, sawdust still pale on the ground. A classmate has already photographed the neighbour’s house and typed “TREE THIEF”.', choices: [
['Note the place, date and what you saw, and tell your Programme Officer and the local body', 'The panchayat member visits. It turns out one tree fell in a storm and the other was cut without permission. Both are now recorded properly.', 3],
['Post the photo to expose him', 'The neighbour had nothing to do with it. His family is shamed, and your unit must apologise.', 0],
['Say it is not our business', 'Two weeks later there are four stumps.', 0]] },
g3: { day: 3, title: 'Who lives here?', text: 'Your unit decides to find out what lives in the grove. There is a bird with a long tail, a tree with roots like curtains and a plant none of you know.', choices: [
['Record birds, plants and sounds with a local nature expert, taking nothing away', 'The expert is delighted. The unknown plant is a native species that few people recognise any more.', 3],
['Bring the unknown plant home for the school garden', 'It wilts within a week, far from its shade and soil.', 0],
['Count only the trees', 'You get a number, but miss almost everything that makes the grove alive.', 1]] },
g4: { day: 4, title: 'The sweeping plan', text: 'The committee wants every fallen leaf swept and burnt because “it looks untidy”.', choices: [
['Explain kindly that leaf litter feeds soil and small animals, and offer to remove only rubbish and clear the path', 'After some discussion they agree. The path is clean and the floor of the grove stays soft.', 3],
['Sweep and burn it all as asked', 'Smoke fills the grove. Where the litter was, the soil dries and cracks.', 0],
['Argue loudly and walk off', 'Nobody is persuaded, and the sweeping happens anyway.', 1]] },
g5: { day: 5, title: 'Numbers from wells', text: 'Devaki amma’s claim about wells interests you. Is it true? Nobody has ever written anything down.', choices: [
['Start a simple monthly well-level log with a few households who agree', 'It is slow, and it is real. Next year’s volunteers will have something no one had before.', 3],
['Announce that the grove raises water levels', 'A geology teacher asks for your data. There is none.', 0],
['Drop the idea; it takes too long', 'The question stays a guess for another generation.', 1]] },
g6: { day: 6, title: 'Environment Day', text: 'On 5 June your unit shows what it learnt at the school assembly.', choices: [
['Show what you found and what you still do not know, and thank Devaki amma with her permission', 'She sits in the front row. Afterwards, three students ask whether their own neighbourhood has a grove.', 3],
['Announce that your unit saved the grove', 'The committee, the panchayat and Devaki amma exchange looks.', 0],
['Show only the prettiest photos', 'Everyone says “nice”. Nobody learns why the grove matters.', 1]] }
},
order: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'],
endings: [
[15, 'The grove keeps its friends', 'You listened, recorded honestly and protected without accusing. The grove has new guardians, and the well log has its first year.'],
[8, 'A careful beginning', 'You helped, but some trust or some of the grove was lost on the way. A grove is repaired slowly.'],
[0, 'Good intentions are not enough', 'Care for a living place starts with listening and evidence. Walk the path again.']
]};

const call = {
id: 'call', icon: '📵', unit: 'part',
title: 'The call that said “arrest”',
intro: 'A fictional evening. A neighbour gets a video call from a “police officer”. You are the one she trusts with her phone.',
start: 'c1',
scenes: {
c1: { day: 1, title: 'A uniform on the screen', text: 'Leelamma calls you, voice shaking. A man in uniform on video says a parcel in her name held drugs. She is under “digital arrest”, must not cut the call and must tell nobody.', choices: [
['Tell her there is no such thing as digital arrest, end the call and stay with her', 'The screen goes dark. The man calls back twice. She does not answer. Slowly, she breathes.', 3],
['Tell her to answer politely so it ends faster', 'He asks for her account details “for verification”.', 0],
['Grab the phone and shout at him', 'He threatens her name in the newspaper. She begins to cry.', 1]] },
c2: { day: 2, title: 'The link', text: 'She says she already filled in a form from a link he sent, with her bank details.', choices: [
['Help her call her bank and 1930 at once, and note the time of every message and payment', 'The bank blocks the account. The helpline takes the details while the trail is still fresh.', 3],
['Wait and see whether money goes missing', 'By morning, money has moved through two accounts.', 0],
['Delete the messages so they stop upsetting her', 'The evidence is gone with them.', 0]] },
c3: { day: 3, title: 'Shame', text: '“I am a retired headmistress,” she whispers. “Please do not tell my son.”', choices: [
['Reassure her that careful people are fooled too, and help her tell someone she trusts', 'She tells her son that night. He says, “Amma, I nearly fell for one last year.”', 3],
['Promise never to tell anyone at all', 'She carries it alone and stops answering even family calls.', 1],
['Tell the neighbours so they watch out for her', 'By evening the whole lane is talking about her.', 0]] },
c4: { day: 4, title: 'Making the complaint', text: 'Her son asks what else should be done.', choices: [
['File a complaint at cybercrime.gov.in with screenshots, numbers and payment records', 'The complaint gets a reference number. She writes it in her diary in neat handwriting.', 3],
['Post the caller’s number online and ask friends to abuse him', 'The number belongs to another victim whose phone was misused.', 0],
['Let it go; nothing ever happens', 'The same gang calls someone on the next street.', 0]] },
c5: { day: 5, title: 'Warning the ward', text: 'Your unit wants others to know. Leelamma says you may share the story if nobody can tell it is her.', choices: [
['Perform a short Malayalam role-play: pause, cut the call, ring 1930, tell family', 'Grandparents laugh at the fake officer, then ask you to do it again.', 3],
['Print a poster full of technical English words', 'It stays on the wall, unread.', 1],
['Tell her story with her name so people take it seriously', 'She stops coming out of her house.', 0]] },
c6: { day: 6, title: 'The next call', text: 'A month later, the man next door gets “a call from customs”. He remembers the role-play and hangs up.', choices: [
['Agree a monthly five-minute cyber-safety talk with the ward and report each new trick', 'New tricks arrive; the ward hears about them before they work.', 3],
['Consider the job done', 'The next trick is a different one, and nobody has heard of it.', 1],
['Start checking neighbours’ phones yourself', 'Privacy matters too. People stop asking you for help.', 0]] }
},
order: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
endings: [
[15, 'A ward that hangs up', 'You protected one person’s money and dignity, and helped a whole lane recognise the trick.'],
[8, 'Some lessons learned', 'Help arrived, and some harm got through. Remember: cut the call, ring 1930, keep the evidence, and be gentle.'],
[0, 'The caller had the upper hand', 'Scammers use fear and secrecy. Break both: end the call and bring in people you trust.']
]};

const door = {
id: 'door', icon: '🚪', unit: 'part',
title: 'The house with the blue door',
intro: 'A fictional palliative care round. A nurse asks two volunteers to come with her to visit a retired teacher who can no longer leave his bed.',
start: 'h1',
scenes: {
h1: { day: 1, title: 'At the blue door', text: 'The paint is peeling. Inside, a radio murmurs old film songs. Narayanan mash taught half the ward; now his world is one window wide.', choices: [
['Let the nurse ask the family whether volunteers are welcome, and wash your hands as you enter', 'His daughter smiles and draws two chairs near the window.', 3],
['Walk in cheerfully with a loud “Good morning, sir!”', 'He startles awake and looks at you, confused.', 1],
['Begin filming for the unit page', 'The nurse quietly puts her hand over your phone.', 0]] },
h2: { day: 2, title: 'Old students', text: 'He wants to talk about a boy who could never stay seated and is now a judge. You have a list of things you planned to do.', choices: [
['Put the list away and let him lead the conversation', 'He talks for half an hour and laughs until he coughs. It was the best thing on your list.', 3],
['Interrupt politely to finish your list', 'He nods and closes his eyes.', 1],
['Check your phone while he talks', 'He stops in the middle of a sentence and does not finish it.', 0]] },
h3: { day: 3, title: 'A question about medicine', text: '“These tablets make me sleepy,” he says. “Shall I skip tonight’s? You young people know everything.”', choices: [
['Say you cannot advise on medicine, and tell the nurse right away', 'The nurse explains and adjusts the timing with the doctor. He sleeps better.', 3],
['Agree that one skipped dose will not matter', 'That night the pain returns fiercely.', 0],
['Change the subject to cricket', 'He talks cricket, and skips the tablet anyway.', 1]] },
h4: { day: 4, title: 'The daughter', text: 'In the kitchen his daughter stands very still. She has not slept properly in months.', choices: [
['Ask what would help, and with the nurse’s agreement offer to read to him on Saturdays so she can rest', 'The first Saturday she sleeps for three hours and wakes up surprised.', 3],
['Tell her she must be strong for him', 'She nods and turns back to the sink.', 0],
['Quietly press some money into her hand', 'She is embarrassed and gives it back.', 1]] },
h5: { day: 5, title: 'News from school', text: '“Tell me everything,” he says. “Who is the new headmaster? What are they fighting about in the staff room?”', choices: [
['Share happy school news and leave other people’s private matters out', 'He asks for the sports day results twice.', 3],
['Share the gossip; it cheers him up', 'Next week a visitor hears it from him, with your name attached.', 0],
['Say you are in a hurry today', 'The radio plays on.', 1]] },
h6: { day: 6, title: 'A photo for the report', text: 'A classmate says the report needs proof: “Just one photo while he is asleep.”', choices: [
['Explain that the report can describe the visits without faces or names', 'The Programme Officer agrees. The report says what was learnt, which is proof enough.', 3],
['Take one quickly while he sleeps', 'He opens his eyes as the camera clicks. He turns to the wall.', 0],
['Take it through the window instead', 'His daughter sees you from the yard.', 0]] },
h7: { day: 7, title: 'Before the exams', text: 'Your exams start next week. He asks, “Same time on Saturday?”', choices: [
['Tell him honestly when you can next come, and hand over to another volunteer through the nurse', 'On Saturday a new volunteer arrives with your note. He asks her to read it aloud, twice.', 3],
['Promise to come every day after exams', 'Life gets busy. He watches the gate for a long while.', 0],
['Stop visiting without saying anything', 'He asks the nurse whether he said something wrong.', 0]] }
},
order: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'],
endings: [
[18, 'A visit he looks forward to', 'You gave time, kept his dignity and knew your limits. The blue door is open on Saturdays.'],
[10, 'Kindness, still learning', 'Your care showed, though some moments stung. Ask the nurse what you could do differently.'],
[0, 'A gentler knock', 'Being present matters more than doing things. Try the visit again, more slowly.']
]};

C.stories = [{ id: 'camp', icon: '⛺', unit: 'day', ...C.story }, flood, grove, call, door];
})(globalThis);
