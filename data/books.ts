export type Book = {
  id: string;
  title: string;
  description: string;
  cover: any;
  pages: {
    text: string;
    audio?: any;
  }[];
};

export const books: Book[] = [
  {
    id: 'first-time-on-earth',
    title: 'My First Time On Earth',
    description:
      'A powerful story of self-discovery, pain, healing, and becoming.',
    cover: require('../assets/images/Book_Cover.jpg'),

    pages: [
      {
        text: `CHAPTER 1: The Beginning

Afreh, the eldest of ten children, had shouldered responsibilities far beyond her years. Her mother, a poor farmer, struggled to provide for the large family, and their father had abandoned them, leaving Afreh to become the sole provider for her nine younger siblings. She worked tirelessly, hawking food on the streets, carrying sand at building sites just to put herself through school while still supporting her family.

Afreh’s journey was a testament to resilience. While many of her peers gave up on school, she refused to surrender. She secured admission to a nursing college but had to drop out in her first year due to financial difficulties. Determined, she re-applied to a teacher training college the following year. To afford tuition, she continued hawking and saved diligently towards that academic journey.

One day, she took a bold step marching into the admission officer’s office, pleading for an opportunity. The officer, moved by her determination and excellent academic record, granted her admission and even promised to provide her with provisions every month.

It was in her second year at the training college that Afreh met her future husband, a supply officer at a secondary school in their village. She fell pregnant but remained undeterred, continuing her studies despite the challenges. She later gave birth to her first son and eventually married the child’s father, believing she had found a stable home.

Marriage, however, was not the fairytale Afreh had imagined. Her husband was emotionally distant and unavailable, but she was determined to break the cycle of women giving birth without a husband and some gave birth with different men, yet without a husband. She refused to be a divorcee like many women in her family. She endured, hoping for love and stability, and gave birth to two more boys. When she became pregnant with a fourth child, she prayed fervently for a daughter.

Her prayers seemed unanswered when she gave birth to another boy, but tragedy struck when the child passed away. Heartbroken, she confided in a friend who suggested she seek spiritual intervention. But Freda, firm in her faith, declared, “By the grace of God, my next child will be a girl.”

True to her words, Afreh conceived again, and this time, she gave birth to a baby girl. A divine gift. A symbol of hope. She named her Shemaya.

Afreh, deeply committed to her family, never saw the need to distance herself despite the demands of her teaching career. No matter where her job took her, she fought her way back to her village, determined to stay close to her siblings and family. After her first posting, she returned as a teacher in the local Junior High School. However, her ambition and resilience pushed her further. She worked tirelessly through the ranks and eventually became the headmistress. A woman of great determination, she captivated many, touched countless hearts, and became a role model in her own village.`,
        audio: require('../assets/audio/chapter1.mp3'),
      },

      {
        text: `CHAPTER 2

Shemaya was born not just as a daughter, but as a beacon of change, destined to break the chains of her family’s struggles and rewrite her own story.

This is just the beginning of Shemaya’s journey. A journey of defying the odds, shattering limitations, and redefining the destiny of the women in her family. Would she succeed? Only time would tell.

Shemaya grew up admiring her mother, Afreh, with unwavering love and pride. As a little girl, she basked in her mother’s success, enjoying the recognition that came with being Freda’s daughter. By then, Freda had become so prominent and respected that even a crawling baby could point the way to her house. The honor and admiration the villagers had for Freda extended naturally to her nuclear family, making them a household name in the village.

Despite Afreh’s sacrifices, her brothers remained ungrateful. They frequently stormed into her home, demanding more while ignoring the heavy burden she carried. Shemaya watched these confrontations with growing resentment, quickly recognizing that her extended family was trapped in generational struggles—especially the women.

Among Afreh’s nine siblings, only she and one sister had managed to climb the educational ladder to training college. No other woman in the family had ever made it to university. Most dropped out of school, either due to early pregnancies or financial hardship. In their family, it was an unspoken rule that before a woman could marry, she had to first prove her fertility by having a child. Others simply bore children without ever marrying.

Even Afreh and her determined sister were not exempt from this cycle. Afreh had her first child long before marriage, and her sister married twice. Seeing this pattern repeat across generations, Shemaya made a promise to herself—she would be the one to break it.

As a very little girl, Shemaya rarely saw her father, Isaac, because he lived in Obuasi with her two elder siblings, while she stayed in the village with her mother and the third brother. However, after some time, Isaac was redeployed to the village, reuniting the family under one roof.

Shortly after their return, Shemaya’s eldest brother left for secondary school, moving to a boarding house outside the village. Determined to provide their children with the best education possible, Afreh and her husband decided to transfer the remaining children from a government school to a private school, ensuring they had better opportunities for academic success.
`,
        audio: require('../assets/audio/chapter2.mp3'),
      },

      {
        text: `CHAPTER 3

Shemaya’s school was four towns away from her village, meaning she commuted to the city and back every day. At just eight years old and in primary four, she endured the long daily journey for two years. Over time, she grew fond of city life and realized she did not want to spend the rest of her life in the village.

Seizing an opportunity, she capitalized on the frequent breakdowns of her school bus, which often left students stranded or failed to show up at all. Determined to secure a better education and a more stable routine, she set her sights on one of the best schools in the city. She then convinced her parents to let her transfer, offering a practical solution—she would stay with one of her mother’s sisters who lived in the same town as her new school. 

After careful consideration, her parents agreed, largely because Shemaya was exceptionally brilliant, consistently ranking among the top five in her class. Her academic excellence and leadership qualities eventually earned her the position of Girls’ Prefect in the upper primary. This achievement reassured her parents that she was making the right decision. However, they set one condition—she had to return home for vacations, public holidays, and some weekends.

Shemaya finally moved in with her aunt in the city, and at first, everything seemed perfect. Her aunt treated her well, making the transition smooth. However, things quickly changed.

Back in the village, Shemaya had been pampered by her mother, not just because she was the last born but also because she was her only daughter. With her focus solely on academics and the long daily commute to school, she had little experience with household chores. Her aunt, however, could not comprehend how an 11-year-old girl in an African home lacked basic domestic skills. This led to frequent scoldings and, at times, harsh treatment, leaving Shemaya feeling isolated and sad.

Despite the challenges, she remained resolute. No matter how difficult things became, she never once considered returning to the village. She knew that her education was her ticket to a different life—one that would eventually take her far beyond both the village and the struggles she had witnessed growing up.

Shemaya’s new school was nothing like her former one. The curriculum was more advanced, and her classmates were exceptionally brilliant. At first, she struggled to keep up, and the situation was made worse by her aunt’s constant demands for house chores when she returned home. With little to no time left for studying, her academic performance began to decline.

Determined to turn things around, Shemaya devised a study plan. She observed that her aunt, a trader, woke up at 3 a.m. every day to leave for the market. She decided that after completing her homework and house chores in the evening, she would wake up at the same time as her aunt to study. This strategy proved effective. With time, she regained her position among the top students in her class.
`,
        audio: require('../assets/audio/chapter3.mp3'),
      },

      {
        text: `CHAPTER 4

Beyond her intelligence, Shemaya’s humble and calm nature made her adored by many. She was not only reclaiming her academic success but also earning the admiration of those around her.

Shemaya was enjoying the moment, but the strange feelings that came with being a teenager couldn’t be ignored. She didn’t fully understand them, but it felt like she had a crush.

One afternoon, while playfully arguing with her friend over a coin, she noticed a boy sitting outside, writing his mock exams. Just as she turned to grab the coin, he looked up, and their eyes met. In that instant, something changed—her heart skipped, and a sudden shyness took over. She quickly ended the argument and rushed into her classroom, feeling confused but not wanting to think too much about it.

She had no idea what had just happened, so she simply brushed it off, unaware that this was just the beginning of many new emotions to come.

Is this a beginning of a love story? Only time will tell.

Shemaya never dwelled on that moment again. Her focus remained on her academics, almost as if her mind was wired for nothing else. Her determination to break free from the cycle she had witnessed growing up was unwavering.

As time went on, she and her classmates began preparing for their final basic school exams. During their mock exams, she discovered that the boy assigned to sit behind her throughout the entire exam period was the cousin of the guy she had once had a fleeting crush on. Since they were seated close to each other, they naturally teamed up, sharing study tips and little exam tricks to help them navigate the tests.

Before long, they had become friends.

After the final exams, excitement filled the air. It was a time of relief and celebration. Amidst the fun, they exchanged phone numbers, said their goodbyes, and eagerly awaited their results, each hoping for the best.

Months later, the results were released. Shemaya had passed with flying colors. She was the only girl among five others who had qualified for her chosen school, a milestone that made her heart swell with pride. Overjoyed, she decided to share the good news with her study partner, her classmate’s cousin.

Their conversation was filled with excitement and congratulations. Then, after a brief pause, her friend said, "Someone wants to speak to you." Before she could ask who, a familiar voice came through the phone, it was him. Her old crush.

The conversation was short and casual. They exchanged pleasantries, laughed at the randomness of it all, and before the call ended, they exchanged phone numbers. But strangely enough, they never spoke again.
`,
        audio: require('../assets/audio/chapter4.mp3'),
      },
      {
        text: `CHAPTER 5

High school felt like a dream come true for Shemaya. She was enjoying every bit of it, relishing the new experiences and friendships. But little did she know, this was where the real trials of her life would begin.

Before leaving for school, one of her grandmothers had given her a piece of advice, "Don’t eat from strangers." It seemed like a harmless caution at the time, and Shemaya didn’t think much of it. After all, sharing snacks and food from each other's chop boxes was a normal part of high school life. So when one of her roommates offered her a snack, she took it without hesitation.

At first, nothing seemed out of the ordinary. But a week later, things changed. She started hearing a voice whispering doubts in her mind, telling her she wouldn’t make it. At first, she tried to shake it off, but the fear gripped her tighter each day. The voice became even louder during prep hours, making it impossible to concentrate. Her head would spin, forcing her to close her books and sleep instead. This caused a drastic drop down in her academics.

Then came something even more alarming, she started bedwetting. It happened once a week, something she had never experienced before. Shemaya, coming from a strong Christian home, knew this was beyond the physical. She decided to fight back spiritually, waking up at dawn to pray fervently, using the book of Psalms for guidance.

During the vacation, she confided in her mother about her fears. Speaking about it brought her some relief, but deep down, she remained on edge, afraid that it might happen again. She became more and more paranoid.

Shemaya tried everything she could to pull herself out of it, but the more she tried, the deeper she sank. Slowly, she became a shadow of herself. Even her once vibrant beauty seemed to fade. People started seeing her as the weird one. But Shemaya didn’t have time to think about how much she had changed—her main focus was to avoid anything that could trigger another episode.

Days turned into months, and months into years. Shemaya realized she could no longer do things the normal way. Taking public transport became a struggle—she would squeeze herself into a corner just to avoid people touching her. In her mind, even the slightest contact could transfer something dangerous. On really bad days, she would go and bath again right after bathing if she felt something wasn’t right.

She stopped going to the salon. The thought of shared combs, brushes, and clippers with strangers gave her chills. If she came into contact with someone and her instincts told her the person wasn’t good, she didn’t think twice—she would cut them off completely.

Shemaya became painfully aware that she wasn’t like everyone else. Her mind worked differently now. She prayed day and night for healing, for a change, for peace. Some days were better than others—sometimes the fear went silent—but it always found a way to return.

On the days when the fear went silent, Shemaya soaked up every bit of peace she could find. She laughed with friends, made new ones, and focused on what mattered most to her—school.
`,
        audio: require('../assets/audio/chapter5.mp3'),
      },
      {
        text: `CHAPTER 6

      Despite all the chaos happening inside her, she held on. She endured the strange habits, the isolation, and the emotional weight, but she didn’t give up.

      Her determination paid off when she gained admission into the University of Ghana. It felt like a dream. Shemaya had always wanted to attend Legon, and even though the journey was tough, she made it. Her condition nearly robbed her of that dream—she had to rewrite her Core Maths paper twice because the disorder had disrupted her studies. But in the end, she made it through. She proved to herself that her dreams weren’t dead; they were just delayed.

      Shemaya never again felt that “I can’t make it” spirit when it came to her education. She pushed through, and that fear no longer had a hold on her in that area. But when it came to relationships with people, the struggle continued. The fear of another mental or emotional episode was still there, always lingering in the background.

      In an attempt to open up and connect with others, she met a guy through one of her seniors from secondary school. At that time, Shemaya was just about to enter university, and this guy had already completed his tertiary education. The gap between them was obvious—not just in age, but in how he saw the world. His condescending attitude made Shemaya question her own worth. She began to doubt herself and feel small in his presence.

      One day, she gathered the courage to end things. It wasn’t easy, but she knew it was necessary. That night, she whispered a simple prayer, “God, give me a man after your own heart.”

      Not long after that prayer, she felt the urge to start afresh—to speak to someone new. As she scrolled through her phone contacts, which had become more like pages from her past, one name stood out, Ray. Her heart skipped a bit. Ray—the boy from basic school. The one who made her feel something she didn’t understand at the time. They hadn’t spoken in years—not since that one random call through his cousin. But something in her told her to reach out.

      That phone call felt like magic. It was as if they had been speaking all along, like no time had passed. Ray was genuinely happy to hear from Shemaya. He even said he felt privileged that she reached out.

      From that moment, they began talking every day, and the connection was natural—effortless. At the time, Shemaya was in her second year at the university, and Ray was just about to write his final paper. As they got closer, Shemaya encouraged him to consider doing his national service in the city where she was schooling. He thought about it—and eventually, he did.

      The transition wasn’t easy for Ray. Life in the city came with its own challenges. But in the middle of all that, one thing stood out to him, the way Shemaya stood by him. Her support was gentle but strong, and before he even realized it, he had fallen in love with her heart.

      Shemaya also couldn’t brush off the beauty of what was happening. Something about it felt right, and she chose to let things flow and simply enjoy the moment.
      `,
        audio: require('../assets/audio/chapter6.mp3'),
            },
      {
        text: `CHAPTER 7

      The beginning of their love journey was nothing short of incredible. Maybe it was because they didn’t expect too much from each other—no pressure, no big promises—just pure friendship growing into something deeper. Everything about it felt naturally beautiful.

      Ray finally got his own place, after squatting with his aunt for a few months. Shemaya visited for the first time, and it felt like a fairytale. Not because the place was perfect, but because of the feeling—the comfort, the laughter, and the quiet joy of being with someone who felt like home.

      If only Shemaya knew how fleeting that peace would be, she would have soaked in every bit of its beauty—every smile, every moment, every heartbeat. But just when everything seemed perfect, her old fears slowly crept back in.

      Strangely… yet irresistibly, the paranoia began to creep in again—a few months into their love story. Quiet at first, then louder. The same old voice. The same overwhelming fear. And just like that, the battle resurfaced.

      At first, Ray didn’t notice much. Shemaya was still the same sweet, thoughtful girl who made him feel seen. But little by little, things started to shift. She would sometimes pull her hand away too quickly when he touched her. Other times, she'd go completely quiet in the middle of a deep conversation, her mind clearly somewhere else.

      Ray, confused but patient, tried to brush it off. “Maybe she’s tired,” he’d say to himself. But Shemaya was fighting something she couldn’t explain. The thoughts were back—the fear that touching people could harm her, the anxiety that something unseen was lurking behind every interaction.

      She’d rush home to shower after every uncomfortable time with him, and sometimes she avoided meeting him altogether, afraid she might spiral again. She feared everything—her own thoughts, her past, her family, and even that of Ray. The weight of it all left her drowning in anxiety. Ray, though deeply in love, started to grow emotionally exhausted. He held on for as long as he could, but her unpredictable behavior slowly chipped away at what they had. Ray started to feel the distance, he couldn’t understand what was happening.

      He never understood that Shemaya wasn’t just being dramatic or indecisive—she was fighting a real, invisible battle, paranoid personality disorder. And while her heart longed to be free and loved, her mind was caged in fear.

      Shemaya didn’t know how to explain it either. She didn’t want to lose him, but she also didn’t want to scare him. So, she smiled through it, hoping it would pass. But deep down, she knew this wasn’t just about her anymore—this time, her battle was touching someone else too.

      Shemaya returned to her home city to begin her national service. It was a fresh environment, but her heart still carried the chaos she had left behind. One evening, Ray visited her city. The moment she heard he was around, a surge of emotions rushed through her. She missed him—badly. She sent him a message.
      `,
        audio: require('../assets/audio/chapter7.mp3'),
            },
      {
        text: `CHAPTER 8

"Can we meet tonight? I really want to see you."

Ray agreed without hesitation. He came with a friend, and the plan was simple, spend a bit of time together, then drop her off at her parents' house. But for Shemaya, things weren’t that simple. Her home life had always been complicated—too many unresolved battles, too much tension. She didn’t want Ray to see that part of her life. Not yet. She wasn’t ready.

That evening, the streetlights were dim, and the air had that calm, breezy tension that comes just before something heavy is about to happen. Ray and his friend drove Shemaya back from their brief hangout. As they neared her neighborhood, Shemaya grew visibly uneasy. Her hands clutched her bag tighter, and her eyes kept darting between the road and her phone screen.

When they got close to her junction, she cleared her throat and said softly, “Please, you can drop me here. I’ll walk the rest of the way.”

Ray frowned a little and tilted his head. “Why? This place be dark, let’s just take you home safely.”

“No, really. It’s fine. I prefer to walk,” she insisted, almost desperately.

But Ray had made up his mind. For him, it wasn’t just about dropping her off—it was finally seeing the place she kept hidden. The house. The home she never wanted to talk about. He chuckled under his breath and whispered to himself, “Today be today.”

That simple sentence—murmured with a mix of amusement and curiosity—sent a jolt through Shemaya. Her chest tightened. She knew Ray didn’t understand. He couldn’t. And she hadn’t been ready to explain.

Moments later, as they pulled into her street, Shemaya’s heart pounded. She felt exposed—like someone was about to lift the curtain on a performance she hadn’t rehearsed.

They got to her gate.

“Ray,” she said, her voice trembling now, “Please, I told you not to come with me.”

Ray stepped out of the car, smiling playfully. “Relax. I just want to see where my girl lives. What’s the big deal?”

But Shemaya wasn’t smiling. She snapped.

“I said go! Just go! I don’t want you here!”

The words landed heavy and loud in the quiet neighborhood. Her anger wasn’t just about the moment—it was everything. Her fears, her trauma, the paranoia she still hadn’t fully confronted. All of it erupted in that instant.
      `,
        audio: require('../assets/audio/chapter8.mp3'),
      },

      {
        text: `CHAPTER 9
        Ray stood there, stunned. His smile faded. He didn’t argue. He didn’t ask questions. He simply got back into the car. Drove away.

      And that night… Shemaya sent the text.

      “It’s over. Don’t come back.”

      But this time, Ray didn’t come back at all.

      “This relationship is over.”

      To her, it was just another episode—a wave of fear, confusion, a desperate attempt to protect her space. She expected Ray to come back like he always did, to understand like he always had.

      But this time, he didn’t.

      The next day, a dark cloud loomed in her chest. She texted Ray again, this time with trembling fingers.

      “I’m sorry. I didn’t mean any of that. Please, let’s talk.”

      No reply.

      She called. No answer.

      Panicking, she reached out to mutual friends, begging them to speak to him on her behalf.

      Nothing changed.

      Desperate, she turned to the one person she thought Ray would listen to—her mother.

      Her mother called him, humbled herself, pleaded gently. But all she got was Ray’s quiet voice on the other end of the line.

      “Madam, I appreciate your call. But I’ve moved on.”

      Shemaya felt the air leave her lungs.

      He meant it.

      The realization hit her like a blackout. It was over. For real this time.

      And it wasn’t just Ray’s silence that haunted her. It was the memory of that night. The look in his eyes when she lashed out. The weight of the text she sent. The fact that this wasn’t the first time she’d let fear ruin something beautiful.
      `,
        audio: require('../assets/audio/chapter9.mp3'),
            },

      {
        text: `CHAPTER 10
        What made it worse was something she remembered days later. Before the breakup, she had unconsciously disrespected one of Ray’s closest friends—a friend who once told Ray, “Don’t marry that girl. She’s not the one.” Ray had defended her then.

      But now… now Ray had no more strength to fight for them.

      And Shemaya? She was left with the aching truth that she had destroyed her own relationship—again—because of a battle she had no name for at the time.

      The Becoming

      After the fallout with Ray, Shemaya sank into a space she had never truly confronted, herself. No distractions, no romantic cushioning, no one to shield her from her own mind. For the first time, she had to face the thing she had always tried to outrun—her paranoia, her fear of abandonment, her deep-rooted need for control, and her fear of losing it.

      There were nights she sat on the cold tiles of her bedroom floor, phone in hand, staring at Ray’s last message to her mother. “I’ve moved on.”

      She repeated the words over and over like they would eventually lose meaning—but they never did.

      One rainy afternoon, as Shemaya watched raindrops crawl slowly down her window, she whispered to herself,

      “Maybe love isn’t just about being loved... maybe it’s about learning how to love yourself, so you don’t sabotage the love others try to give.”

      The words stung.

      But they were true.

      She started reading more—books about emotional trauma, mental health, healing from the inside out. It was then that she stumbled on a phrase that felt like it described her entire existence,

      Paranoid Personality Disorder.

      She paused.

      Read again.

      Googled.

      Cried.
      `,
        audio: require('../assets/audio/chapter10.mp3'),
            },
      {
        text: `CHAPTER 11

It was as though someone had finally explained the storm in her mind. She wasn’t just dramatic. She wasn’t just “too sensitive.” There was a reason why she felt threatened when there was no threat. A reason she interpreted care as control, silence as abandonment, and love as something she didn’t deserve.

When Chains Break

The heartbreak wasn’t what broke Shemaya.

It was the silence after.

The kind of silence that echoes in your bones—loud, unsettling, heavy.

For days, she moved like a ghost, floating through life. Her phone never lit up with his name again. No more “I miss you,” no “How was your day?”—nothing.

And then, one night, when she couldn't take the weight in her chest anymore, she dropped to her knees.

“God,” she whispered through tears, “I can’t go on like this.”

That night, she made a decision.

She would fast.

Not for Ray. Not even for the relationship.

But for herself—for the girl inside her who had been hiding behind fear, rejection, and confusion.

The Fast

Day One.

She didn’t have the strength to speak. She just lay there, forehead pressed to the ground, soaked in tears.

No grand prayers. No fancy words.

Just pain.

Day Two.

She reached for her Bible with trembling fingers. She hadn’t opened it in weeks.

Her eyes landed on a verse in Hebrews Chapter2 verse 15,

“…and free those who all their lives were held in slavery by their fear of death.”

She read it again, then again.

And then she broke.

“That’s me,” she wept. “Held in slavery by fear… fear of rejection, fear of not being enough… fear of love.”

She cried until she had no more tears left. And then, with every ounce of honesty in her, she prayed,

“Break the chains, Lord. Break these chains off my mind. Off my heart. I want to be free.”
`,
        audio: require('../assets/audio/chapter11.mp3'),
      },
      {
        text: `CHAPTER 12

Day Three, A New Light

The morning of the third day, something shifted.

The sun hit her window differently. She got up, cleaned her room, stood in front of her mirror—and for the first time in a long time, looked herself in the eye.

She was still grieving.

Still hurting.

But there was peace—soft and steady, like a whisper from heaven,

“You’re healing now.”

She smiled.

Not the wide, giddy smile of a girl in love…

But the kind of smile a woman wears when she’s finally finding her way back to herself.

Internal Monologue

“Maybe Ray was part of my story… but he wasn’t the end of it.

Maybe losing him was the beginning of finding me.”

The days began to feel lighter. Her chest didn’t ache as much when she opened her eyes in the morning. The grief still lingered, but it wasn’t choking her like before.
`,
        audio: require('../assets/audio/chapter12.mp3'),
      },
      {
        text: `CHAPTER 13

She started applying for jobs in the capital again.

And soon, one came through.

It wasn’t her dream job—but it was something. A fresh start. A reason to keep moving.

But a new pain set in. The kind she didn’t expect.

Each time she returned to the city, she used to go to Ray’s place. But now, that space no longer existed.

She had no accommodation.

That reality hit harder than she thought it would.

The offer was on the table, but she couldn’t take it. She had nowhere to stay. All her backup plans failed. The disappointment stung, not just because of the lost opportunity—but because it reminded her again that Ray was gone.

She let the opportunity go.

It felt like too much.

Too much sorrow in too little time.

The Lie She Had to Tell

When another job offer came through, Shemaya knew she couldn’t afford to let this one slip.

She wasn’t going to miss it—not this time.

But she still had no place to stay.

So she did what many brave women do when backed into a corner—she figured it out.

She told her mother, “Mum, don’t worry. I have a place now.”

But it wasn’t true.

She didn’t want her mother worrying or trying to stretch finances that were already tight. So she packed her bag, said a quiet prayer, and made her way to a rundown guesthouse on the edge of the city—a place so cheap, but a gheto.

But it was a roof over her head.

It was enough.
`,
        audio: require('../assets/audio/chapter13.mp3'),
      },
      {
        text: `CHAPTER 14

She endured it, holding her breath through the nights, saving up little by little. Every cedi mattered. Every small act of survival counted.

The Rise of a New Woman

Weeks later, she got a call.

A small room had opened up—cleaner, safer, quieter. She took it without hesitation.

And just like that, a new chapter began.

Her own room. Her own space. Her own rules.

Shemaya cleaned every corner. She bought little curtains, a mirror, and lit scented candles at night. She’d sing while cooking, pray in the mornings, and smile at her reflection like she was seeing herself for the first time in years.

“Where have you been all this while?” she’d whisper in front of the mirror, touching her face gently.

There was joy now. Peace. A soft stillness in her spirit that even the pain couldn’t reach.

She made new friends—people who saw her light before her flaws. She dressed up for herself, took long walks, and laughed at little things again.

And though the nights still brought memories of Ray—of what could have been—Shemaya no longer drowned in them.

She’d often tell God, “If it’s your will, let him come back. Let him meet this new me. He deserves to know the woman he helped awaken.”

But whether he came back or not, one thing was certain,

This time, Shemaya had found herself.

And she wasn’t letting go.

Healing doesn’t always come with glitter and light.

Sometimes, it comes in the form of quiet battles fought alone. Of whispered prayers said through tears.

Shemaya’s healing wasn’t loud. It didn’t announce itself. It came like a dawn—slow, faithful, and full of grace.

In that small room, she also rediscovered purpose.
`,
        audio: require('../assets/audio/chapter14.mp3'),
      },
      {
        text: `CHAPTER 15

She leaned into the tech path she'd chosen. Studied hard. Cried through the nights of debugging code and learning backend systems. Joined MEST Africa. Learned, failed, and learned again. She met mentors who believed in her, friends who supported her, and found herself building projects that could help others.

From cereal mix supervisor to backend developer.

From lost to becoming.

Shemaya still thought about Ray sometimes. Not with bitterness, but with a quiet gratitude. She wished he could see her now—not because she needed him, but because she wanted to share this new version of herself. A version who had grown because of him… and in spite of the pain.

But she no longer waited.

She lived.

Because Shemaya was no longer just the girl who was lost deeply.

She was now the woman who became.

And maybe, just maybe, that’s the most beautiful love story of all—the one where you come home to yourself.

Still, in the quiet of her prayers, she whispered her heart’s desires.

She wished to marry one day, to have children, and to build a peaceful, joy-filled home with the man who would choose her fully. A man who would hold space for all her versions—the tender, the bold, the rising. She dreamed of dancing in the living room with her kids, Sunday dinners full of laughter, and soft nights with a partner who loved her with gentleness and depth.

But for now?

Now, Shemaya chose to live in gratitude.

To breathe in the air she once cried for.

To taste the joy she had long denied herself.

To enjoy this moment, this version of herself she fought so hard to meet.

Because before the next chapter—before the ring, the babies, the home—this chapter matters too.

And finally, she mattered to herself.
`,
        audio: require('../assets/audio/chapter15.mp3'),
      },
    ],
  },
  {
    id: 'heartfelt-horizons',
    title: 'Heartfelt Horizons',
    description:
      'A contemporary romance about Jane, her supportive family, and the life-changing love she finds with Jed.',
    cover: require('../assets/images/Heartfelt_Horizons_Cover.png'),
    pages: [
      {
        text: `A story of a young beautiful girl called Jane who was blessed with a very supportive family and
friends. Her positive energy seemed to draw kindness from nature itself. She always knew what
she wanted and pursued it with determination. Jane met her high school sweetheart, Jed, and
together they embarked on an amazing journey. Surrounded by love and support, Jane’s life was
a beautiful adventure.

CHARACTERS
Jane: Main Character
Jed: Jane’s boyfriend
Johnson: Jane’s Father
Flora: Jane’s Mum
Tom & Alex: Jane’s twin brothers
Caro & Vicky: Jane’s friends
Mr. Thompson: School Principal

GENRE
Contemporary Romance with Element of life`,
      },
      {
        text: `CHAPTER ONE

(Jane is sitting at her desk, pretending to study but clearly distracted by her brothers conversation about their girls and dates)

Tom: And then, when I took her to that fancy restaurant
Alex: Ye, it was epic! You should have seen the look on Sarah’s face when I surprised her with those flowers.
Jane: (Eavesdropping) Fancy restaurant?
Tom: Jane, you won’t believe the night we had.
Jane: Tell me everything.
Alex: It was incredible. We started off with dinner at this amazing restaurant
Tom: Yeah, you know the one with the dim lighting and the live jazz band
Jane: The one downtown?
Tom: Anyway, after dinner, we took a stroll through the park. I pulled out a guitar and played to her under the stars
Jane: You played guitar?
Alex: So what do you think, Jane? Are you ready to give it a try?
Jane: Okay I will give a try
Tom: I’m glad to hear, it will make you more confident and sophisticated. It’s going to be worth it.
Alex: Yea you are going to have the time of your life.
Jane: Thanks guys I appreciate it.`,
      },
      {
        text: `CHAPTER TWO

Jane sits on the couch, flipping through a magazine. Her brothers, Tom and Alex, burst into the room with mischievous grins.

Tom: Jane! We’ve found the perfect guy for you!
Jane: Oh really? And who might that be?
Alex: His name is Jake. He’s smart, funny, and he’s totally into you!
Jane: Jake? I’ve never even heard of him.
Tom: That’s because we set you two up! We know what’s best for you, Jane.
Jane: You two need to stop meddling in my life! I can find my own boyfriend, thank you very much.
Alex: But Jane, we just want what’s best for you. You’ve been single for so long, we thought you needed a little push.
Jane: I appreciate your concerns, but I don’t need you to play matchmaker for me. I’m perfectly capable of finding someone on my own.
Tom: Sorry, Jan. We just want to see you happy.
Jane: I know, but you have to trust me to make my own decisions. Now please, respect my boundaries and let me handle my love life.
Alex: Okay. We’ll back off.
Jane: Thank you. Now, how about we watch a movie together?
Alex & Tom together: Cool.

The next day, when Jane was on her way to school,

Jed (pulling over): Hey Jane! Need a ride to school?
Jane: (Stops in her tracks) Oh, hi Jed. I... I’m not sure.
Jed: Come on, I promise I won’t bite.
Jane: Well... okay. I guess.

In the car,

Jed: So how’s your morning been?
Jane: Fine, thanks.
Jed: You know we should do this more often. Maybe I should give you a ride home too?
Jane: Um, I don’t know... (Taken aback)`,
      },
      {
        text: `CHAPTER THREE

Jane approaches Caro and Vicky at their lockers in school that morning.

Jane: Hey guys, you won’t believe what happened this morning.
Caro: What happened?
Jane: Jed offered me a ride to school!
Vicky: As in Jed from our math class?
Jane: Yeah, that’s the one. He was actually charming.
Caro: Oh la la, Jane has a crush!
Jane: (blushing) No, it’s not like that. But he did ask if he could give me a ride home too.
Vicky: Well, why not? He’s cute, and if he asks you out you should go for it.
Caro: Come on Jane! Live a little. It could be fun.
Jane: Okay, I will think about it if he asks.
Vicky: That’s the spirit!

Jane, Vicky, Caro and the other students walked to their classes for lesson.

After school,

Jed pulled up beside Jane.

Jed: Hey there, ready for that ride home?
Jane: Sure, thanks.
Jed: (teasingly) I thought you were going to decline.
Jane: (playfully) Thanks to my friends, I won’t.
Jed: So I’m the topic of discussion now?
Jane: (laughing) Maybe just a little.
Jed: Well, I hope they said good things.
Jane: Depends on your definition of good.
Jed: Fair enough. Hop in, let’s get you home.

Jane hops in and Jed drives home.`,
      },
      {
        text: `CHAPTER FOUR

Tom: Hey, look who’s back. Did you have fun? We saw you and your friend.
Jane: (blushing) Oh stop it, guys. Jed’s just a friend, okay?
Alex: (mischievously) Sure, sure. Just a friend who drops you off like a knight in shining armor.
Jane: Seriously, can’t I just have a guy friend without you two jumping to conclusions?
Tom: Come on Jane, we know chemistry when we see it. And you were practically glowing when you got out of the car.
Jane: Oh please, it’s not like that. We were just talking about school stuff.
Alex: (leaning in) “School stuff.” Is that what the kids call it these days?
Jane: You are impossible! Can’t you just be happy that I have a friend who cares enough to give me a ride home?
Alex: We are just teasing you because we care. But if there’s something going on you can tell us.
Jane: Thanks, but there’s really nothing going on. Jed’s just a friend, I promise.
Tom: Well, if you say so. But if he breaks your heart, just let us know. We’ll take care of him.
Jane: (laughing) Oh I’ll keep that in mind. Now, can we please drop this and focus on dinner and enjoy the weekend?
Tom: Just know we’ve got our eyes on you.

The next day, Saturday, Jane, Vicky and Caro decide to grab some pizza.

Vicky: Hey, look who it is! Jed, fancy seeing you.
Jed: Hey girls! What’s up?
Caro: We were just heading to grab some pizza. Wanna join us?
Jed: Sure, sounds like a plan.
Jane: Great! The more the merrier.

They head to the pizza place and grab a table.

Vicky: So Jed, how’s it going? Haven’t seen you around much lately.
Jed: Yeah, just been busy with school and stuff. But hey, speaking of which, Jane, there’s this movie playing tonight, and I was wondering if you’d like to go see it with me?
Jane: Oh, um, sure! I’d love to.
Caro and Vicky lock eyes, smiling.
Jane: Come on guys, it’s just a movie.

Jed: Yeah, just a movie with two friends hanging out.

They finish their pizza and make plans to meet up later for the movies.`,
      },
      {
        text: `CHAPTER FIVE

Later that day at home,

Jane: (nervously) Hey guys, I was wondering if I could go see a movie with Jed tonight.
Alex: Jed, you sure about him?
Tom: He seems like a nice guy and all, but you know how guys can be.
Jane: Hold on, I thought this is what you guys had always wanted.
Tom: Yeah, it’s because we don’t know him, and we also want to see you in safe hands.
Jane: (defensively) I know, but Jed’s different. He’s really sweet, and I trust him.
Alex: Just promise you’ll be careful, okay?
Jane: I will. Don’t worry your head over nothing.

7:05pm, and Jed pulls up in his car.

Jane: You’re 5 minutes late. (rolls her eyes)
Jed: Wow! Seems you’ve been anticipating my arrival. Anyway, I’m sorry. I was caught up in a little traffic.
Jane: Alright. That’s fine.
Jed: You look stunning tonight.
Jane: Thanks, Jed. You’re not looking too bad yourself.

Jane gets in the car. Jed drives off into the night.

At the cinema,

Jane: (so engrossed in the movie) I’m really enjoying this.
Jed: (couldn’t help but just admire her) How many children would you want to have?
Jane: (taken aback) That’s a very weird question. Why do you ask?
Jed: That’s because I would love to be the father.
Jane: Wait, are you proposing to me, Jed?
Jed: (nods helplessly) Jane, I like you, and I want you to be my girlfriend.
Jane: (just stares in silence)

The movie ended, but there was a big silence between them in the car as Jed drove her home.`,
      },
      {
        text: `CHAPTER SIX

Jed slowly pulled up in front of Jane’s house.

Jed: Jane, I hope I didn’t upset you tonight. If I did, please forgive me. But I can’t hold back how I feel about you.
Jane: (remains silent)
Jed: I understand if you need time. Just know that I care about you.
Jane: (quietly exits the car and heads home)

Tom: Hey Jane, how was your night?
Jane: I’m really tired, guys. Let’s catch up in the morning, okay? I promise I’ll tell you everything then.
Tom & Alex: Goodnight.

Jane’s room that night. She blushes as she recalls their conversation, unable to shake off the warmth his words brought.

Jane: (to herself) That was so sweet of Jed. He really does care about me, and I can’t deny, I have feelings for him too. Maybe it’s time I let my guards down and see where this goes.

In the morning,

Tom: Jane!
Alex: She’s still not awake.

They both walk into her room and sit next to her on the bed.

Tom: Jane, spill the beans! How was your night with Jed?
Jane: Guys, calm down! Let me wake up first.
Alex: Come on Jane, we can’t wait any longer.
Jane: Okay, okay. So, Jed did something unexpected last night...
Tom: Did he ask you out?
Jane: Yes, but I haven’t given him an answer yet. It caught me off guard.
Alex: I thought you said he is nice... I think you should try him.
Tom: Well, I don’t think he could be bad either. Give him a chance if you like him.
Jane: I do like him too. I was just being coy. I’ll let him know my decision when we meet at school tomorrow.
Alex: That was a very smart move.`,
      },
      {
        text: `CHAPTER SEVEN

On a Monday morning, as Jane set off to school,

Jane: (wondering silently) Why hasn’t Jed shown up yet? It’s quite strange that I’m feeling concerned about not seeing him.

Caro: (sees Jane walk to her locker) Oh my gosh, spill the details, Jane! How was the movie night?
Jane: Girls! You got me startled.
Vicky: Is everything okay? You seem a bit off.
Jane: It’s nothing, really. Just... I haven’t seen Jed around this morning.
Caro: (mischievously) Someone is already in love.
Jane: Well, actually, he asked me to be his girlfriend.
Vicky: What? That’s amazing! Why didn’t you tell us sooner?
Jane: I haven’t replied to him yet.
Caro: I guess you were caught up in the moment, right?
Jane: (smiling weakly) Yes. But now he’s nowhere to be found.
Vicky: Don’t worry. I’m pretty sure he’s somewhere around.

They walk together to their classrooms.

During lunch time, Jane walked to the cafeteria.

Jane: Oh there he is!
Jane: Hey Jed, mind if I join you?
Jed: Hey Jane, not at all. Have a seat. What’s going on?
Jane: Well, the last time was really fun. I enjoyed spending time with you.
Jed: Me too, Jane. I had a great time.
Jane: Yeah, um, Jed, about what you asked me...
Jed: Yeah, about us?
Jane: Yeah, that. I have been thinking about it...
Jed: (nervously) And?
Jane: (smiling) And, I think... yes.
Jed: Seriously?

Jane: Yes, seriously. I’d like that.
Jed: Jane! You’ve made the happiest guy right now.
Jane: I’m glad too. I’m really looking forward to seeing where this takes us.
Jed: This is going to be special. I can feel it.`,
      },
      {
        text: `CHAPTER 8
At Jane’s House: Telephone Rings
Tom: Hello
Flora: Is that you Tom?
Tom: mum! (With excitement)
Alex jumped with excitement as he heard Tom exclaimed.
Flora: How are you all holding up?
Tom: We are good. Just holding down the fort.
Flora: That’s great to hear. I will be home with your dad tomorrow. We are through with our
business trip.
Tom: We can’t wait to see you both.
Flora: How’s Jane doing? Is she back from school?
Tom: Not yet. You know how she is. Always busy with something.
Flora: Ah, that’s our Jane.
Tom: She’ll be thrilled to hear you’re coming back tomorrow. She’s been asking about you guys.
Flora: Well, that’s a relief. Thank you guys for taking care of her. We’ll see you tomorrow then.
Tom: Safe travels back home.
Flora: Thank you. Bye for now!
Jed drops Jane at her gate from school
Jane: Thanks for the ride Jed. See you tomorrow at school.
Jed: Don’t mention, Jane. Take care. See you then.
Jane: (walks home) Hey guys! I’m back. What’s up?
Alex: Welcome home sis. Guess what? Mom and Dad called.
Jane: Really? What did they say?
Tom: They said they are coming home tomorrow.
Jane: Oh my gosh, that’s amazing new! I can’t wait to see them.
Alex: Yeah, we are all excited.
Jane: Hey, listen, there’s something I need to tell you guys. Promise me you won’t mention
anything about Jed when Mom and Dad are back.

Tom: Why? What’s new?
Jane: well, you know how we’ve been hanging out lately?
Alex: Yeah, but I thought you said you are just friends.
Jane: well, today at school, I agreed to be his girlfriend.
Tom: Whoa, really, that’s big news!
Jane: But I’m not sure how Mum and Dad will react they’re pretty protective, especially Dad.
Alex: Don’t worry Jane. We’ve got your back. We won’t say anything if you don’t want us to.
Jane: Thanks guys, I really appreciate it.
Tom: We will keep it under wraps until you are ready to tell them.
Jane: You are the best.
Alex: Always
Jane: Alright, let’s get ready for Mom and Dad’s big return tomorrow.`,
      },
      {
        text: `CHAPTER 9
Doorbell rings. Tom opens the door
Flora: Holla!!! (With excitement)
Tom: Mum! Dad! So excited to see you.
Alex: (runs to hug both parents) so good to see you guys.
Johnson: It’s so good to be back home.
Flora: Absolutely, we missed you all so much. Where’s my adorable Jane?
Tom: She’s in the Kitchen.
Johnson: That explains the nice aroma all over.
Jane quickly rushed down from the Kitchen as she heard her parent’s voices and hugs them
Jane: I miss you so much Mum and Dad. How was your trip?
Flora: It was good my dear, but it’s better to be back home with our family.
Alex: We’ve been looking forward to your return.
Tom: Yeah, we’ve got so much to catch upon.
Flora: Alright my dear. Your father and I will go freshen up and join you at the dinning. We
can’t wait to taste your sister’s food.
They all burst into laughter.
Later at the dinning...
Johnson: Jane, this meal is fantastic. You’ve really outdone yourself.
Jane: Thanks, Dad. I’m glad you like it.
Flora: Yes, dear, it’s delicious. You’ve become quite the chef.
Jane: well, I’ve had good teachers.
(They all laugh)
Johnson: So, Jane, how’s your final year of high school going?
Jane: It’s going well, Dad. It’s been a busy year, but I’m managing.
Flora: and what are your plans for after high school? Have you thought about college?
Yeah, I’ve been thinking about it. I’m considering a few options, but nothing’s set in stone yet.
Johnson: That’s understandable. You still have some time to figure it out.
Jane: I’ve got one more semester to go before graduation.

Flora: Well, we’re here to support you no matter what.
Alex: Yeah, we’ve got your back sis.
Tom: Definitely, we’ll help you figure it out.
Jane: Thanks guys.
Johnson: It’s what family’s for.
Jane: This means a lot, Mum and Dad. Tom and Alex, you are the best Twins. Love you bunch!
Tom: Love you too Jane....`,
      },
      {
        text: `CHAPTER 10
Back in school.
Vicky: Jane, you seem super happy today. What’s up?
Jane: Oh, my parents came back yesterday, and we had such a great time catching up.
Caro: That’s awesome. I bet you missed them a lot.
Jane: Yeah, I did. But. They asked me about my plans after high school
Vicky: And?
Jane: well, I have this dream of opening my own bakery but I’m not sure how my dad will react
to it.
Caro: Why wouldn’t he be supportive? It sounds like a cool idea.
Jane: I don’t know. He’s always talked about me going to college and getting a “real” job.
Caro: But your dream is real job too, Jane. You should follow your passion.
Jane: Yeah, but what if that’s not what he wants for me?
Vicky: You won’t know until you talk to him about it. And hey, even if he’s initially hesitant,
he’ll probably come around once he sees how passionate you are about it.
Jane: I hope you’re right. Thanks, guys. I needed to hear that.
Caro: Anytime! We are here for you.
After school Jane meets up with Jed and drops her home as usual
Jed: Hey, Jane, how was your day?
Jane: Not bad, how was yours?
Jed: Well, I can’t complain.
Jane: Cool. So, we have just a semester to graduation. Any plans after that?
Jed: Yeah, I want to go to college. I’ve always wanted to be a civil engineer.
Jane: That’s awesome Jed. You’d be really good at it.
Jed: Thanks, but what about you?
Jane: Well, I have been thinking about opening my own bakery. It’s something I’ve always
dreamt off.
Jed: wow, that sounds amazing, Jane. I can totally see you running your own bakery. If you’re
serious about it, then you should go for it.
Jane: Thanks. That means a lot to me.

They shared a smile as Jed pulled up to Jane’s gate.
Jed: well, here we are.
Jane: Thanks for the ride.
Jed: Anytime! Take care okay.
Jane: You too.`,
      },

      {
        text: `CHAPTER 11
Jane and Flora at the Grocery store
Flora: Alright Jane, I think we’ve got everything we need. Let’s head to the checkout.
Jane: Yeah Sure, Mum.
As they approach the checkout, Jane’s eyes catch sight of Jed across the aisle laughing and
chatting with a girl. Her heart sinks, and she quickly looks away.
Flora: Is everything okay sweetheart? You seem a bit quiet.
Jane: Oh yea, mum, just thinking about something.
Flora: Alright. If you need to talk about anything, I’m here.
Jane forces a smile trying to mask the hurt she feels
Jane: Thanks mum.
As thy wait in line at the checkout
Jane: (Deep in her thoughts) I just can’t help seeing Jed frolicking with a girl. Was this guy even
serious when he asked me to be his girlfriend?
Flora: (noticing Jane’s unease) are you sure you are okay?
Jane: Yeah, mum, I’m fine. Just... I thought I saw someone I knew, but it was nothing.
Flora: Alright.
Jane: Thanks.
At home: Jane decides to talk to her parents.
Jane: Mum, Dad, there’s something I want to talk you about.
Johnson: Go on Jane...
Jane: You know how you’ve been asking me about my plans after high school? I’ve decided that
I want to pursue my dream of opening my own bakery.
Flora: That’s not bad but your dad and I were hoping you would consider going to college.
Johnson: Exactly. We want what’s best for you. And we believe that getting a college education
and a stable job is the right path.
Jane: I understand, Dad but this is something I’m really passionate about. I love baking, and I
want to turn it into a career. I want to be an entrepreneur, to create something of my own from
ground up.
Flora: We understand, but we also want you to have a secure future. Running a bakery can be
risky, and we worry about your financial stability.

Jane: Yes mum, I’ve thought it through. I’m willing to work hard and take on the challenge. And
besides, I can always pursue other courses or degrees in the future to further my education and
skills.
Johnson: (sighs) I just want what’s best for you. But if this is truly what you want, and you’re
willing to put in the effort, then we will support you.
Jane: Alright Dad, thank you, I promise I won’t let you down.
Flora: If you say so.`,
      },

      {
        text: `CHAPTER 12
Jane refused to join Jed to school that morning.
In school later during Lunch break.
Jane: (sitting with her friend) I don’t even know what to think anymore. Seeing Jed at the mall with that
girl was just a shock to me.
Caro: you need to talk to him. This might just be a huge misunderstanding.
Vicky: Yeah. You don’t even know who she is. What if she’s just a friend or a relative? You should ask
him.
Jane: But what if she’s not? I can’t believe he didn’t tell me he was meeting someone.
Caro: Listen, you can’t just avoid him, confront him and get the truth. It’s better than Jumping to
conclusions.
Jane: How do I know I can trust him?
Vicky: He’s always been honest with you, hasn’t he? Give him the benefit of the doubt until you know
for sure. Besides, you will be able to tell if he’s lying.
Jane: Okay.
After school, Jane finds Jed waiting by her locker.
Jed: Hey, can we talk?
Jane: We need to.
Jed: What’s going on? You’ve been avoiding me all day. Did I do something wrong?
Jane: I saw you at the mall yesterday. With another girl. Who is she?
Jed: Oh, that’s what this is about? Jane that was my cousin, Shania. She’s visiting from out of town, and I
was showing her around.
Jane: Your cousin? Why didn’t you tell me about her?
Jed: I didn’t think it was a big deal. I mean, she’s a family. I never thought you’d jump to conclusions like
this.
Jane: It just looked.... Bad. I didn’t know what to think.
Jed: I get that. But you could’ve just asked me instead of shutting me out. I would never do anything to
hurt you intentionally.
Jane: I’m sorry. I should’ve talked to you first. I just got upset.
Jed: I understand. But please, trust me next time.
Jane: I promise.

Jed: It’s okay. Let’s just make sure we communicate better. I don’t want to lose you over something like
this.
Jane: Me neither. Thanks for understanding, Jed.
Jed: Always, Jane.
Jane’s friends watch from a distance, relieved to see the two of them making up.
She walked to her friends.
Vicky: see? I told you it would work out.
Caro: communication is key, always.
Jane: (smiling) thanks guys
Caro: We’re just glad you worked things out.
Vicky: And next time, just talk to him first.
Jane: I will.`,
      },

      {
        text: `CHAPTER 13
That evening at home
Flora: (entered Jane’s room and sat beside her) Jane, I’ve been meaning to talk to you about
something I noticed the other day at the mall.
Jane: (not knowing how to respond)
Flora: I saw the way you looked at that young guy. The one who was with the other girl. There
was a look of jealousy in your eyes, even though you tried to hide it.
Jane: (sigh) you saw that?
Flora: Yes, I did. And I pretended not to notice because I wanted to give you some space. But
I think it’s important that we talk about it now. You’re at the age where those feelings are
normal, and it’s okay to be tempted to get a boyfriend. I want you to know that you can talk
to me about anything, including your love life. I’m here to guide you through it.
Jane: (nervously) mum...
Flora: Go on, I’m all ears.
Jane: The boy we saw at the mall is someone I really like in my school. His name is Jed.
We’ve been together for a while now. He’s kind, funny and we have a lot in common. But I’m
scared. I don’t want to get hurt and I don’t want to disappoint you.
Flora: (softly) you could never disappoint me by being honest about your feelings. Love can
be a wonderful thing, but it can also be challenging. It’s normal to have fears. What matters is
how you handle them and who you trust to share those feelings with. I’m here for you always.
Jane: Thank you mum. I just didn’t know what to do at that moment but I asked him and he
made me understand that she is his cousin, she came from another city to visit.
Flora: You see, communication is key in every relationship. You need to open up. One very
important thing is that just know that you are just building a relationship, be careful and abstain
from any sexual activities for now. Focus on your studies and your career goals first.
Jane: Thank you mum, I feel better now.
Flora: That is what mum’s are for. Just be honest with me and you’ll find your way.
They both hug`,
      },

      {
        text: `CHAPTER 14
Jane: (burst into her brother’s room, her eyes glistening with a mix of relief and anxiety) Guys, I
did it. I finally told mom about Jed.
Alex: (looks up from his laptop, surprised and proud) Jane, that’s amazing!
Tom: Yeah, we were just waiting for you to be ready. How did she take it?
Jane: (sigh, sitting on the edge of the bed) I’m surprised she was happy I was honest about the
whole thing. She noticed my emotions when we saw Jed at the mall the last time. She said it’s
the right time for her to guide me through such moments.
Alex: (nods approvingly) that’s the right thing to do.
Tom: Absolutely, it was brave of you.
Jane: But honestly, I’m relieved. I was so nervous about telling her, but now that it’s done, I feel
so much better.
Tom: Jane, you know our internship is over right?
Jane: (nodding)
Tom: We are heading back to school soon. Like, really soon.
Jane: Wait, how soon?
Alex: We are leaving next week.
Jane: Next week? But that’s soon...
Alex: We are sorry. It all happened so quickly. The internship wrapped up and our classes are
starting earlier than expected.
Jane: It’s just. I’ve gotten so used to having you both around. It’s been so nice, you know?
Sharing everything with you. I’m going to miss that so much.
Tom: We will be back during breaks, and we can always call and video chat. But we will make
sure we have a big movie marathon before we leave.
Jane: That sounds cool.`,
      },

      {
        text: `CHAPTER 15
Jane: I can’t believe Alex and Tom are gone. The house feels empty without them.
Johnson: It’s not like they are going to the moon. They will be back soon.
Jane: But Dad it’s still different. At least I have prom to look up to.
Flora: Yes, your prom night! Have you decided on a dress yet?
Jane: Yes, It’s the gorgeous blue one with the sequin smock. The one you got for me when you
were coming back from Italy.
Johnson: Sounds like my little girl is all grown up. Prom night already? Seems like just yesterday
you were running around.
Flora: Oh I remember those days. You used to chase Tom and Alex around the yard, always
trying to keep up with them.
Jane: (laughing) they never let me win.
Johnson: Boys! They always be like that. But they’re proud of you, you know? They always brag
about their little sister. Now let me be your prom night planner!
They all burst into laughter
Johnson: So Jane, do you have a date for the prom?
Jane glanced at her mom, feeling a bit shy. Her mom gave her a reassuring smile.
Flora: Actually, honey, Jane and Jed are going together. The two of them have become quite
close.
Johnson: Who’s Jed? My daughter has a date and I don’t know him yet?
Flora: He’s a nice boy, they’ve been getting closer recently.
Johnson: I just want to make sure she’s in safe hands. Prom is a big deal and a lot happen over
there.
Jane: I know Dad. And I promise, I’ll be careful. Jed and I are just going to have fun.
Flora: We raised Jane to make a good choice. She’ll be fine.
Dad: Just make sure you have your phone with you and call us if you need anything.
Jane: I will, Dad.`,
      },

      {
        text: `CHAPTER 16
PROM NIGHT
Setting: The high school gymnasium, decorated with twinkling lights, balloons, and streamers. A
live band is playing soft music as students dance and socialize.
Jane and Vicky standing near the punch bowl, chatting.
Vicky: (sipping her drink) can you believe it, Jane? Prom night! We’ve been dreaming about this
for years.
Jane: (smiling) I know, right? It’s like a fairytale. I can’t believe it’s actually happening.
Vicky: (grinning) and you look like a princess. Jed’s not going to be able to take his eyes off you.
Jane: (blushing) Stop it, Vicky! But where is he anyway?
Vicky: Probably trying to look even more perfect for you.
Caro joins them, holding a small camera.
Caro: (excitedly) Hey, ladies! Smile for the camera! We need to capture every moment of this
night.
Jane and Vicky: (posing) Cheese!
Caro: (snapping the picture) Perfect! Jane, you look stunning. And Vicky, that dress is killer.
Vicky: (laughing) Thanks Caro. You’re not looking bad yourself.
Jed walks in, looking dapper in his tuxedo. He scans the room and spots Jane.
Jed: (walks over to Jane) Hey, beautiful. Sorry I’m late. Had to make sure everything was perfect.
Jane: (beaming) you look amazing Jed.
Jed: (taking her hand) Not as amazing as you.
The band starts playing a slow song.
Jed: (smiling) May I have this dance?
Jane: (nodding) of course.
They moved to the dance floor leaving Vicky and Caro by the punch bowl.
Caro: (sigh) they look perfect together.
Vicky: (nodding) yeah, they really are. Hey, where’s your date, Caro?
Caro: (shrugging) He’s around somewhere. Probably raiding the dessert table.
On the dance floor, Jane and Jed are swaying to the music.

Jed: (whispering) I’ve been waiting for this moment all night.
Jane: (smiling) me too. It’s perfect.
Jed: (looking into her eyes) I love you, Jane.
Jane: (blushing) I love you too, Jed.
They shared their first kiss as the song ends and the students around them cheer.
Vicky and Caro are sitting, talking and laughing.
Vicky: remember when we tried to sneak into the teacher’s lounge?
Caro: (laughing) and got caught by Mr. Thompson! That was epic.
Vicky: (grinning) Good times. I’m going to miss all that.
Caro: Me too. But we still have the summer before college. Plenty of times for more adventures.
The light dim and the principal steps onto the stage.
Principal: (into the microphone) Ladies and gentlemen, can I have your attention, please? It’s time
to announce the Prom King and Queen!
The crowd quiets down as the excitements builds.
Principal: This year’s Prom King is....Jed Thompson!
The crowd cheers as Jed makes his way to the stage.
Principal: and the prom Queen is....Jane Miller!
Jane looks surprised and delighted as she joins Jed on the stage. They are crowned and handed
scepters.
Jed: (into the microphone) Thank you, everyone. This is an incredible honor.
Jane: (smiling) we couldn’t have asked for a better night. Thank you!
The band starts playing a celebratory song as Jed and Jane dance in the spotlight, surrounded by
their friends.
The night progress with more dancing, laughter, and fun. Caro captured every moment with her
camera, Vicky chats with other friends, and the atmosphere is filled with Joy.
Jane and Jed find a quiet corner to talk.
Jane: This has been the best night of my life.
Jed: (holding her close) Mine too. And it’s just the beginning.
Jane: (smiling) here’s to many more nights like this.
Jed: (kissing her forehead) Here’s to us.`,
      },

      {
        text: `CHAPTER 17
Lake trip
The sun was setting, the group gathered around a campfire, laughter and the scent of roasted corn filled
the air.
Vicky: This has been such a great trip. It’s hard to believe we’ll all be going our separate ways soon.
Jed: Yeah it’s crazy to think about. Vicky and I are heading off to college. What about you, Jane? Still set
on the bakery?
Jane: (nodding firmly) absolutely. I’ve dreamed about opening my own bakery for as long as I can
remember. I will probably think about college later.
Vicky: But don’t you think you’re missing out on the college experience? The parties, the new friends,
the opportunities?
Jane: Maybe, but I don’t want to go to college just because everyone else is. I know exactly what I’m
doing.
Caro: I envy you, Jane. You know exactly what you want. I still don’t have a clue what I want to do.
Caro’s Date: It’s okay, Caro. You don’t have to have everything figured out right now. Sometimes it takes
time to find your path.
Jed: Yeah, and I believe it’s the best.
Jane: Exactly! And who knows? You might discover something great and amazing.
Caro: Thanks guys!
Jed: Plus we’ll all come visit you at the bakery, right, guys?
Vicky: of course! Jane’s bakery will be our reunion spot.
They all laughed.
Caro: Thanks guys. It means a lot to have your support. And Jane, I can’t wait see your bakery become a
reality.
Jane: And I can’t wait to bake for you all. We’ll always have each other, no matter where life takes us.
They shared these moment and watched the stars feeling a sense of reassurance of the promising future
that awaits them.`,
      },
    ],
  },
];

export default books;