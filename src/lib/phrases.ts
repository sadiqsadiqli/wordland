// Günün ifadələri. Hər sətir bir ifadədir: [ingiliscə, azərbaycanca, nümunə cümlə].
// Hər 4 sətir bir günündür. Sona 4 yeni sətir əlavə etsən, dövrə bir gün uzanır.
export type Phrase = [string, string, string];
export const PER_DAY = 4;

export const PHRASES: Phrase[] = [
  ['put up with', 'dözmək', 'I can’t put up with this noise.'],
  ['could have', 'edə bilərdin, amma etmədin', 'You could have called me.'],
  ['should have', 'etməli idin, amma etməmisən', 'You should have told me earlier.'],
  ['must have', 'yəqin ki, etmisən', 'You must have forgotten.'],

  ['give up', 'təslim olmaq, əl çəkmək', 'Don’t give up now.'],
  ['by the way', 'yeri gəlmişkən', 'By the way, are you free tonight?'],
  ['look forward to', 'səbirsizliklə gözləmək', 'I’m looking forward to the weekend.'],
  ['it depends', 'baxır nəyə, asılıdır', 'It depends on the weather.'],

  ['run out of', 'qurtarmaq, bitmək', 'We’ve run out of milk.'],
  ['take your time', 'tələsmə', 'Take your time, there’s no rush.'],
  ['figure out', 'başa düşmək, həllini tapmaq', 'I can’t figure out this question.'],
  ['no wonder', 'təəccüblü deyil', 'No wonder you’re tired.'],

  ['get along with', 'yola getmək', 'I get along with my neighbours.'],
  ['I’d rather', 'mən ... üstün tuturam', 'I’d rather stay at home.'],
  ['turn down', 'rədd etmək', 'She turned down the job.'],
  ['sooner or later', 'gec-tez', 'Sooner or later, he’ll find out.'],

  ['call off', 'ləğv etmək', 'They called off the meeting.'],
  ['as far as I know', 'bildiyim qədər', 'As far as I know, it’s closed.'],
  ['keep in touch', 'əlaqə saxlamaq', 'Let’s keep in touch.'],
  ['on purpose', 'qəsdən', 'He did it on purpose.'],

  ['look after', 'qayğısına qalmaq, baxmaq', 'Can you look after my cat?'],
  ['make up your mind', 'qərar vermək', 'Make up your mind, please.'],
  ['in a hurry', 'tələsik', 'Sorry, I’m in a hurry.'],
  ['never mind', 'fikir vermə, eybi yox', 'Never mind, I found it.'],

  ['get used to', 'öyrəşmək', 'You’ll get used to the cold.'],
  ['so far', 'indiyə qədər', 'So far, so good.'],
  ['bring up', 'mövzunu açmaq', 'Don’t bring up politics at dinner.'],
  ['it’s up to you', 'özün bilərsən', 'Tea or coffee? It’s up to you.'],

  ['put off', 'təxirə salmaq', 'Stop putting off your homework.'],
  ['in the end', 'axırda, nəhayət', 'In the end, we took a taxi.'],
  ['have a look', 'bir baxmaq', 'Can I have a look?'],
  ['I’m afraid', 'təəssüf ki', 'I’m afraid we’re full.'],

  ['come across', 'təsadüfən rast gəlmək', 'I came across an old photo.'],
  ['at least', 'heç olmasa, ən azı', 'At least you tried.'],
  ['pay attention', 'diqqət yetirmək', 'Pay attention to the signs.'],
  ['once in a while', 'arada bir', 'We eat out once in a while.'],

  ['break down', 'xarab olmaq', 'Our car broke down.'],
  ['that makes sense', 'məntiqlidir', 'OK, that makes sense now.'],
  ['get rid of', 'canını qurtarmaq, atmaq', 'I got rid of my old phone.'],
  ['on my way', 'yoldayam', 'I’m on my way.'],

  ['find out', 'öyrənmək, xəbər tutmaq', 'How did you find out?'],
  ['for good', 'həmişəlik', 'She left Baku for good.'],
  ['do your best', 'əlindən gələni etmək', 'Just do your best.'],
  ['what do you mean?', 'nə demək istəyirsən?', 'Late? What do you mean?'],

  ['catch up with', 'çatmaq', 'Go ahead, I’ll catch up with you.'],
  ['feel like', 'könlü istəmək', 'I feel like having ice cream.'],
  ['by accident', 'təsadüfən, bilmədən', 'I deleted it by accident.'],
  ['as soon as', 'elə ki, ... kimi', 'Call me as soon as you arrive.'],

  ['set up', 'qurmaq, yaratmaq', 'They set up a small business.'],
  ['hold on', 'bir dəqiqə gözlə', 'Hold on, I’m coming.'],
  ['be about to', 'indicə edəcək olmaq', 'I was about to call you.'],
  ['in my opinion', 'məncə', 'In my opinion, it’s too expensive.'],

  ['look for', 'axtarmaq', 'I’m looking for my keys.'],
  ['make sure', 'əmin olmaq', 'Make sure the door is locked.'],
  ['at the last minute', 'son anda', 'He cancelled at the last minute.'],
  ['I don’t mind', 'mənim üçün fərqi yoxdur', 'I don’t mind waiting.'],

  ['show up', 'gəlib çıxmaq', 'He didn’t show up.'],
  ['even though', 'baxmayaraq ki', 'I went even though I was tired.'],
  ['change your mind', 'fikrini dəyişmək', 'I’ve changed my mind.'],
  ['from now on', 'bundan sonra', 'From now on, I’ll get up early.'],

  ['take off', 'havaya qalxmaq; soyunmaq', 'The plane takes off at six.'],
  ['a piece of cake', 'su içmək kimi asan', 'The test was a piece of cake.'],
  ['used to', 'əvvəllər edirdim', 'I used to live in Ganja.'],
  ['in case', 'birdən lazım olar', 'Take an umbrella in case it rains.'],

  ['go on', 'davam etmək', 'Go on, I’m listening.'],
  ['it’s worth it', 'dəyər', 'It’s expensive, but it’s worth it.'],
  ['get over', 'özünə gəlmək, unutmaq', 'It took me weeks to get over it.'],
  ['all of a sudden', 'birdən-birə', 'All of a sudden, the lights went out.'],

  ['pick up', 'gedib götürmək', 'I’ll pick you up at seven.'],
  ['had better', 'yaxşısı budur ki', 'You’d better take a coat.'],
  ['on time', 'vaxtında', 'The bus was on time today.'],
  ['to be honest', 'düzünü desəm', 'To be honest, I didn’t like it.'],

  ['work out', 'düzəlmək, alınmaq', 'Don’t worry, it’ll work out.'],
  ['would you mind', 'zəhmət olmasa', 'Would you mind closing the window?'],
  ['instead of', 'əvəzinə', 'Let’s walk instead of driving.'],
  ['what a shame', 'heyif', 'You can’t come? What a shame!'],

  ['grow up', 'böyümək', 'I grew up in Sheki.'],
  ['as well', 'həmçinin, da/də', 'I’ll have a salad as well.'],
  ['break the ice', 'söhbətin buzunu sındırmaq', 'A joke can break the ice.'],
  ['might', 'ola bilsin, bəlkə də', 'It might snow tonight.'],

  ['turn out', 'məlum olmaq', 'It turned out he was right.'],
  ['in advance', 'qabaqcadan', 'Book your ticket in advance.'],
  ['get in trouble', 'başı bəlaya düşmək', 'You’ll get in trouble for that.'],
  ['the sooner the better', 'nə qədər tez olsa, o qədər yaxşı', 'Start now, the sooner the better.'],

  ['fill in', 'doldurmaq', 'Please fill in this form.'],
  ['under the weather', 'özünü pis hiss edən', 'I’m a bit under the weather today.'],
  ['be supposed to', 'etməli olmaq', 'You’re supposed to be at work.'],
  ['either way', 'hər iki halda', 'Either way, we’ll be late.'],

  ['slow down', 'yavaşlamaq', 'Slow down, please. I’m still learning.'],
  ['no matter what', 'nə olur-olsun', 'I’ll be there no matter what.'],
  ['run into', 'rastlaşmaq', 'I ran into my teacher at the market.'],
  ['at first', 'əvvəlcə, ilk vaxtlar', 'At first, I was nervous.'],

  ['throw away', 'atmaq', 'Don’t throw away the box.'],
  ['take a break', 'fasilə vermək', 'Let’s take a break.'],
  ['as long as', 'bir şərtlə ki', 'You can go as long as you call me.'],
  ['cost a fortune', 'ətəyi dolusu pula başa gəlmək', 'That watch costs a fortune.'],

  ['hang out', 'birlikdə vaxt keçirmək', 'We hang out on Fridays.'],
  ['it’s no use', 'xeyri yoxdur', 'It’s no use crying about it.'],
  ['get on', 'minmək (avtobusa, qatara)', 'We got on the wrong bus.'],
  ['more or less', 'təxminən, az-çox', 'I’ve more or less finished.'],

  ['wake up', 'oyanmaq', 'I woke up late today.'],
  ['can’t help', 'özünü saxlaya bilməmək', 'I can’t help laughing.'],
  ['in charge of', 'cavabdeh olan', 'Who’s in charge of this project?'],
  ['good for you', 'halal olsun', 'You passed? Good for you!'],

  ['let down', 'ümidini qırmaq', 'I won’t let you down.'],
  ['out of order', 'işləmir, xarabdır', 'The lift is out of order.'],
  ['needn’t have', 'nahaq yerə etmisən', 'You needn’t have bought flowers.'],
  ['a couple of', 'bir-iki, bir neçə', 'I need a couple of minutes.'],

  ['check out', 'baxmaq, yoxlamaq', 'Check out this song!'],
  ['sleep on it', 'sabaha qədər fikirləşmək', 'Don’t decide now, sleep on it.'],
  ['by heart', 'əzbər', 'I know this poem by heart.'],
  ['long time no see', 'çoxdandır görüşmürük', 'Hey, long time no see!'],

  ['carry on', 'davam etmək', 'Carry on, you’re doing well.'],
  ['if I were you', 'sənin yerinə olsaydım', 'If I were you, I’d apologise.'],
  ['on the other hand', 'digər tərəfdən', 'On the other hand, it’s closer.'],
  ['practice makes perfect', 'işləyən dəmir pas atmaz', 'Keep going, practice makes perfect.'],
];

/** Bakı vaxtı ilə bu günün ifadələri. Gecə 00:00-da növbəti dördlüyə keçir. */
export function phrasesOfDay(now = new Date()): Phrase[] {
  const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baku', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const day = Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000);
  const start = (day % Math.floor(PHRASES.length / PER_DAY)) * PER_DAY;
  return PHRASES.slice(start, start + PER_DAY);
}
