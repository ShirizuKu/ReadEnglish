// Тексты для чтения. Чтобы добавить новый, скопируйте любой блок { ... } и поменяйте поля.
// cat: home (Быт), it (ИТ), tech (Технологии), law (Право), travel (Путешествия),
//      health (Здоровье), biz (Бизнес и деньги), sci (Наука и природа)
// level: A2 (проще), B1 (средний), B2 (сложнее), C1 (продвинутый)
window.TEXTS = [
  {
    id: 'home-1', cat: 'home', level: 'A2',
    title: 'A Noisy Neighbour',
    body: `Last month a new family moved into the flat above mine. They seem friendly, and their little boy always says hello in the lift. The problem is the noise. Every evening, at about ten o'clock, someone starts moving furniture across the floor. It sounds like a chair, then a table, then something very heavy.

At first I tried to ignore it. I put on headphones and turned up the music. After two weeks, however, I could not fall asleep before midnight, and I felt tired at work. My friend told me to write an angry note, but I did not like that idea.

Instead, I baked some cookies and knocked on their door. The mother looked surprised, then embarrassed. She explained that her son is afraid of the dark, so every night they move his bed closer to the window, where the street light comes in. We laughed about it, and they promised to buy soft pads for the furniture legs.

Now the evenings are quiet, and on Sundays the boy sometimes brings me drawings. Sometimes a plate of cookies works better than a complaint.`
  },
  {
    id: 'home-2', cat: 'home', level: 'B1',
    title: 'Why Grocery Bills Keep Growing',
    body: `Many families have noticed that a weekly trip to the supermarket now costs noticeably more than it did a few years ago. Economists point to several reasons, from higher energy prices to bad harvests caused by unusual weather. However, some of the increase is hidden in plain sight.

One common trick is called "shrinkflation". Instead of raising the price, a manufacturer quietly reduces the size of the product. A chocolate bar that used to weigh 100 grams now weighs 90, while the wrapper looks almost exactly the same. Shoppers rarely check the weight, so the change often goes unnoticed for months.

Consumer groups recommend a simple habit: compare the unit price, which is the cost per kilogram or per litre. Most shops are required to print it in small letters on the shelf label. Another tip is to make a shopping list at home and stick to it, because supermarkets are carefully designed to encourage impulse buying. Sweets near the checkout and fresh bread smells near the entrance are not an accident.

Finally, buying seasonal fruit and vegetables can save a surprising amount of money. Strawberries in December have usually travelled thousands of kilometres before reaching your basket.`
  },
  {
    id: 'it-1', cat: 'it', level: 'B1',
    title: 'Your First Code Review',
    body: `In most software teams, no code goes into the main branch until another developer has read it. This process is called a code review, and for many beginners it feels a little scary. Someone is going to look at your work and point out its mistakes.

It helps to remember what a review is actually for. The goal is not to judge the author, but to catch bugs early, share knowledge across the team and keep the codebase consistent. A good reviewer asks questions rather than giving orders: "What happens if this list is empty?" sounds much friendlier than "This is wrong."

As an author, you can make reviews easier. Keep each pull request small and focused on one change. Write a clear description that explains why the change is needed, not only what it does. Run the tests before asking for a review, so nobody wastes time on a broken build.

When you receive comments, do not take them personally. If you disagree, explain your reasoning politely; sometimes the reviewer has missed some context. And when a reviewer teaches you a better approach, say thank you. After a few months you will notice that you are making fewer mistakes, and soon you will be the one reviewing other people's code.`
  },
  {
    id: 'it-2', cat: 'it', level: 'B2',
    title: 'The Outage That Started With a Typo',
    body: `Late on a Tuesday night, users of a popular messaging service suddenly found that their messages would not send. Within minutes, the company's status page turned red, and engineers were woken up by automated alerts. The outage lasted almost four hours.

In the post-mortem published the following week, the company explained what had gone wrong. An engineer had been updating a configuration file that controls how traffic is distributed between data centres. A single mistyped value told the load balancers that one region had zero capacity. As a result, all requests were redirected to the remaining regions, which quickly became overloaded and began to fail as well.

Interestingly, the report did not blame the engineer. Instead, it focused on the system that allowed the mistake to reach production. The configuration change had bypassed the usual validation checks because it was considered "low risk". There was also no gradual rollout: the new settings were applied everywhere at once.

The company listed several fixes. Configuration files will now be validated automatically before deployment, and every change will be released to a small percentage of servers first. This approach, known as a canary release, makes it possible to detect problems while they still affect only a handful of users. As one engineer put it, "Humans will always make typos. Our job is to build systems that survive them."`
  },
  {
    id: 'tech-1', cat: 'tech', level: 'B1',
    title: 'Batteries That Could Change Electric Cars',
    body: `For years, the biggest complaint about electric cars has been the battery. It is expensive, it takes a long time to charge, and in cold weather the driving range can drop dramatically. Now several manufacturers claim that a new generation of batteries is finally ready to solve these problems.

The technology is called a solid-state battery. Ordinary lithium-ion batteries use a liquid electrolyte to move energy between the two sides of the cell. Solid-state batteries replace this liquid with a thin solid layer, often made of ceramic or glass. This makes the battery lighter and safer, because the liquid in traditional batteries can catch fire if the cell is damaged.

Early prototypes have shown impressive results. Some test cells can be charged from ten to eighty percent in about fifteen minutes and still keep most of their capacity after a thousand cycles. In theory, a car could travel twice as far on a single charge.

However, experts warn that we should not expect these batteries in ordinary cars tomorrow. Producing the solid layer without tiny cracks is extremely difficult, and factories able to do it on a large scale do not exist yet. Most analysts believe the first solid-state cars will be expensive luxury models, while affordable versions may take another decade.`
  },
  {
    id: 'tech-2', cat: 'tech', level: 'B2',
    title: 'Can Your Phone Last Ten Years?',
    body: `The average smartphone is replaced after roughly three years, even though the hardware inside it could often work much longer. Batteries wear out, software updates stop, and repairs are so expensive that buying a new device seems the only sensible option. A growing movement wants to change that.

Supporters of the "right to repair" argue that manufacturers deliberately make devices hard to fix. Batteries are glued in place, screws have unusual shapes, and some spare parts are paired to the phone's serial number, so that even an original part from another device refuses to work properly. Independent repair shops say this pushes customers towards official service centres, which charge considerably more.

Legislators have started to respond. New rules in several regions require manufacturers to sell spare parts and provide repair manuals for a number of years after a model is released. Some regulations go even further and demand that users be able to replace a battery with ordinary tools.

Manufacturers have mixed feelings. They point out that waterproof designs and thin cases are exactly what customers ask for, and that easy-to-open phones may be less durable. Nevertheless, a few companies have already turned repairability into a selling point, offering phones with modular parts and a promise of software updates for seven years or more. If the idea catches on, the ten-year phone may not be a fantasy after all.`
  },
  {
    id: 'law-1', cat: 'law', level: 'B1',
    title: 'Reading a Rental Agreement',
    body: `Signing a rental agreement is one of the most important legal decisions many young people make, yet few of them read the document carefully. A lease is a binding contract between a landlord and a tenant, and once it is signed, both sides must follow its terms.

First, check the length of the tenancy and the notice period. Some agreements last for a fixed term, such as twelve months, while others continue month to month. The notice period tells you how far in advance you must inform the landlord if you want to leave.

Second, pay attention to the security deposit. This is a sum of money that the landlord keeps until the end of the tenancy to cover possible damage. The agreement should explain under what conditions the deposit can be withheld. It is wise to take dated photographs of every room when you move in, so that you can prove the condition of the flat later.

Finally, look for clauses about repairs, pets and subletting. Who is responsible if the boiler breaks? Can you have a cat? Are you allowed to rent a room to a friend? If any clause is unclear, ask for it to be explained in writing before you sign. A few minutes of careful reading can prevent months of disputes.`
  },
  {
    id: 'law-2', cat: 'law', level: 'B2',
    title: 'Who Owns a Picture Made by AI?',
    body: `When a computer program generates an image from a short text description, who owns the result? Courts and copyright offices around the world are now trying to answer this question, and so far their answers are cautious.

Traditional copyright law protects "original works of authorship". In most jurisdictions, this has always been understood to mean works created by a human being. Several copyright offices have therefore refused to register images produced entirely by artificial intelligence, arguing that typing a prompt is not enough to make someone the author of the picture.

The situation becomes more complicated when a person uses AI only as a tool. An artist might generate dozens of drafts, select one, and then substantially edit it by hand. In such cases, regulators have suggested that the human contributions may be protected, while the purely machine-generated parts remain in the public domain. Deciding where one ends and the other begins, however, is far from simple.

A second legal battle concerns the data used to train these systems. Photographers, writers and illustrators have filed lawsuits claiming that their works were copied without permission. Technology companies reply that training is a form of fair use, similar to a person learning by studying many paintings. The outcome of these cases is likely to shape the creative industries for decades, and lawyers on both sides agree on only one thing: the law was not written with machines in mind.`
  },
  {
    id: 'home-3', cat: 'home', level: 'A2',
    title: 'My Morning Routine',
    body: `I usually wake up at seven o'clock. My alarm clock is on the other side of the room, so I have to get out of bed to turn it off. It is a simple trick, but it works.

First, I open the window and drink a glass of water. Then I take a quick shower and get dressed. I don't like ironing, so I choose clothes that look fine without it.

Breakfast is my favourite meal of the day. I usually have porridge with a banana and a cup of strong coffee. On Saturdays I make pancakes for the whole family, and my sister always eats more than everyone else.

At half past eight I leave the house and walk to the bus stop. The bus takes twenty minutes. I use this time to read a book or listen to a podcast in English. It is not much, but twenty minutes every day adds up to more than a hundred hours a year.`
  },
  {
    id: 'home-4', cat: 'home', level: 'A2',
    title: 'Lost Keys',
    body: `Yesterday evening I came home after a long day at work and put my hand in my pocket. My keys were not there. I checked my bag, my jacket and my other pocket. Nothing.

I called my flatmate, but she was at the cinema and her phone was switched off. It was getting dark and cold, so I walked back to the café where I had lunch. The waiter smiled and said, "Are you looking for these?" He was holding my keys. Someone had found them under a table.

I was so happy that I bought a piece of cake to say thank you. When I finally got home, I made a decision. Now there is a small hook next to the front door, and my keys always go there. I have also given a spare key to my neighbour, just in case.`
  },
  {
    id: 'home-5', cat: 'home', level: 'B1',
    title: 'Learning to Cook on a Budget',
    body: `When I moved out of my parents' house, I quickly discovered that eating out every day was far too expensive. Fast food was cheap, but after a few weeks I felt tired all the time. So I decided to learn how to cook properly.

I started with five basic dishes: an omelette, a vegetable soup, pasta with tomato sauce, rice with chicken and a simple salad. I watched short videos online and practised each recipe until I could make it without looking at my phone.

The biggest lesson was planning. On Sunday I write a menu for the week and buy only the ingredients I need. I cook large portions and freeze some of them in small boxes. On busy evenings I just heat up a box of soup, which takes five minutes.

My grocery bill is now about half of what I used to spend on takeaways. Even better, friends have started asking me for recipes. Cooking is no longer a duty for me; it has become a way to relax after work.`
  },
  {
    id: 'home-6', cat: 'home', level: 'B1',
    title: 'The Art of Saying No',
    body: `Many people find it hard to refuse a request. A colleague asks you to cover their shift, a friend wants help moving house, a relative invites you to a party you have no energy for. You say yes, and then you feel annoyed with yourself.

Psychologists say this habit often comes from a wish to be liked or a fear of conflict. The problem is that constantly agreeing to things leaves little time for your own priorities, and over time it can lead to stress and even resentment towards the people you are trying to please.

Saying no politely is a skill that can be learned. Keep your answer short and honest: "Thanks for thinking of me, but I can't this weekend." You do not need to invent a long excuse. If you want to help, offer an alternative: "I can't help on Saturday, but I could come for an hour on Sunday."

It may feel uncomfortable at first. Surprisingly, most people react calmly, and many respect you more for being clear about your limits.`
  },
  {
    id: 'home-7', cat: 'home', level: 'B1',
    title: 'A Weekend Without a Phone',
    body: `Last month my partner and I tried an experiment: we switched off our phones from Friday evening until Monday morning. We told our families in advance, in case of emergencies, and put the phones in a drawer.

The first evening was strange. Several times I reached for my pocket without thinking, just to check something. Without a map app, we had to ask a stranger for directions to a new restaurant, and he ended up recommending a dessert we would never have ordered.

On Saturday we went for a long walk, cooked a complicated dinner and played board games until midnight. I finished a book that had been on my bedside table for half a year. Time seemed to move more slowly, in a pleasant way.

By Sunday afternoon I felt calmer than I had for months. Of course, on Monday there were dozens of messages waiting, but none of them was urgent. We have decided to repeat the experiment once a month.`
  },
  {
    id: 'home-8', cat: 'home', level: 'B2',
    title: 'The Hidden Cost of Clutter',
    body: `Most of us own far more things than we actually use. Drawers are full of cables for devices we no longer have, wardrobes contain clothes that have not been worn for years, and the garage has become a museum of good intentions: an exercise bike, a bread maker, a set of paints.

Researchers who study home environments have found that clutter is not merely an aesthetic problem. People who describe their homes as chaotic tend to report higher levels of stress, and they waste a surprising amount of time searching for misplaced items. Clutter also has a financial side: we buy duplicates of things we cannot find, and some people even pay for storage units to keep possessions they rarely think about.

Decluttering experts usually recommend starting small. Rather than tackling the whole flat in one weekend, choose a single drawer or shelf. Ask a simple question about each object: have I used this in the past year, and would I buy it again today? Items that fail both tests can be sold, donated or recycled.

The hardest part is emotional. We keep gifts out of guilt and souvenirs out of nostalgia. Taking a photograph of an object before letting it go can preserve the memory without the physical burden.`
  },
  {
    id: 'home-9', cat: 'home', level: 'B2',
    title: 'Working From Home Without Losing Your Mind',
    body: `For millions of people, the commute now consists of walking from the bedroom to the kitchen table. Remote work offers obvious advantages: no traffic, more flexible hours and the chance to put a load of washing on between meetings. Yet many remote workers admit that the boundary between work and personal life has become dangerously blurred.

The first problem is space. Working from the sofa may feel comfortable for an hour, but it is a recipe for back pain. Even in a small flat, it helps to have a dedicated corner where you only work, so that your brain associates that place with concentration.

The second problem is time. Without the natural break of a journey home, the working day tends to stretch into the evening. Some people create an artificial commute: a short walk around the block before starting and after finishing work, which signals to the mind that the day has begun or ended.

Finally, there is loneliness. Casual conversations by the coffee machine may seem trivial, but they build trust and spread information. Successful remote teams deliberately recreate them, with informal video calls or regular days when everyone meets in person.`
  },
  {
    id: 'home-10', cat: 'home', level: 'B2',
    title: 'Why We Procrastinate',
    body: `It is a familiar scene. You have an important task due tomorrow, and instead of starting it you find yourself reorganising your bookshelf, answering old emails or watching videos about how other people organise their bookshelves. Procrastination is often blamed on laziness, but psychologists increasingly see it as a problem of emotion rather than time management.

According to this view, we delay tasks that make us feel uncomfortable: bored, anxious, insecure or overwhelmed. Putting the task off brings instant relief, which our brain registers as a reward. Unfortunately, the relief is short-lived, and the guilt that follows makes the task even more unpleasant the next time we think about it.

Understanding this cycle suggests some practical strategies. Breaking a big task into very small steps reduces the feeling of being overwhelmed; "write the first paragraph" is far less frightening than "write the report". Some people use a timer and commit to just ten minutes of work, knowing they are allowed to stop afterwards. Usually they don't.

It also helps to be kinder to yourself. Studies suggest that students who forgave themselves for procrastinating before one exam were less likely to procrastinate before the next.`
  },
  {
    id: 'home-11', cat: 'home', level: 'C1',
    title: 'The Paradox of Choice in the Supermarket',
    body: `A typical large supermarket stocks tens of thousands of products, including dozens of varieties of something as mundane as toothpaste. Conventional economic wisdom holds that more choice is always better, since it allows each consumer to find precisely what suits them. Yet a body of research in behavioural science suggests that beyond a certain point, abundance becomes a burden.

In one frequently cited experiment, shoppers who encountered a tasting stand with a small selection of jams were considerably more likely to make a purchase than those confronted with a much larger assortment. The wider display attracted more attention, but it seemed to paralyse decision-making. Subsequent studies have produced mixed results, and the effect appears to depend heavily on context, yet the underlying intuition resonates with many people.

Part of the explanation lies in opportunity cost. When options are plentiful, every choice implies giving up numerous attractive alternatives, which makes us more prone to regret and second-guessing. People who habitually seek the best possible option, sometimes called maximisers, tend to be less satisfied with their decisions than satisficers, who settle for something that is good enough.

The practical lesson is not to eliminate choice but to manage it: setting criteria in advance, limiting the time spent deciding and accepting that a perfectly adequate choice is, in most areas of life, entirely sufficient.`
  },
  {
    id: 'home-12', cat: 'home', level: 'C1',
    title: 'Sleep in the Age of Screens',
    body: `Sleep scientists have long warned that modern life is at odds with our biology. Humans evolved to wind down as daylight faded, but artificial lighting, shift work and, more recently, glowing screens have extended our waking hours well into the night. Surveys in many countries indicate that a substantial proportion of adults regularly get less than the seven hours generally recommended.

Much public attention has focused on the blue light emitted by phones and tablets, which can suppress the release of melatonin, the hormone that signals to the body that it is time to sleep. However, some researchers argue that the content we consume may matter as much as the light itself. An endlessly refreshing news feed or a gripping series is designed to keep us engaged, and the resulting mental arousal can delay sleep regardless of screen brightness.

The consequences of chronic sleep deprivation are well documented: impaired concentration, a weakened immune system and a heightened risk of a range of long-term health conditions. Paradoxically, people who are short of sleep are often poor judges of their own impairment, much like someone who insists they are fine to drive after a few drinks.

Recommendations tend to be unglamorous but effective: a consistent bedtime, a cool, dark bedroom and a buffer of thirty to sixty minutes without screens. Charging the phone outside the bedroom is perhaps the simplest intervention of all.`
  },
  {
    id: 'home-13', cat: 'home', level: 'C1',
    title: 'The Rise of the Sharing Economy',
    body: `Not long ago, the idea of sleeping in a stranger's spare room or getting into a stranger's car would have struck most people as reckless. Today, platforms that connect private individuals for short-term rentals, ride-sharing and the lending of everyday items have made such arrangements unremarkable. Their proponents describe a more efficient world in which underused resources, from empty apartments to idle drills, are put to productive use.

The benefits are tangible. Travellers gain access to cheaper and more varied accommodation, car owners earn extra income, and in principle fewer goods need to be manufactured if they can be shared. Reputation systems, in which users rate one another after each transaction, have proved remarkably effective at building trust between strangers.

Critics, however, point to less visible costs. In popular tourist destinations, the conversion of residential flats into holiday lets has been linked to rising rents and the hollowing out of neighbourhoods. Workers who provide services through these platforms are frequently classified as independent contractors, which may deprive them of sick pay, pensions and protection against unfair dismissal.

Many cities have responded by capping the number of nights a property can be rented out or requiring hosts to register with the authorities. Whether the sharing economy ultimately fulfils its egalitarian promise may depend less on technology than on how effectively it is regulated.`
  },
  {
    id: 'it-3', cat: 'it', level: 'A2',
    title: 'A Day in the Life of a Programmer',
    body: `My name is Anna and I work as a programmer in a small company. We make apps for restaurants. People use our apps to order food and book tables.

I start work at ten o'clock. First, I have a short meeting with my team. Everyone says what they did yesterday and what they will do today. The meeting takes only fifteen minutes.

After that, I write code. Today I am working on a new button. When you press it, the app shows your last order, so you can order the same food again. It sounds easy, but it takes a lot of time to test.

At one o'clock I have lunch with my colleagues. We often talk about films, not computers. In the afternoon I fix bugs. A bug is a mistake in the program. Some bugs are easy to find, but some take all day. I like my job because every day is a little puzzle.`
  },
  {
    id: 'it-4', cat: 'it', level: 'A2',
    title: 'How to Make a Good Password',
    body: `Every day we use passwords: for email, for the bank, for social networks. But many people use very simple passwords like "123456" or "password". These are the first passwords that criminals try.

A good password is long. It is better to use a phrase of four or five words than one short word with numbers. For example, "green coffee rides a slow bicycle" is easy to remember but very hard to guess.

Never use the same password for different websites. If one website is hacked, criminals will try your password on other sites too. A password manager can help. It is a special program that remembers all your passwords for you. You only need to remember one main password.

Finally, turn on two-step verification where you can. Then, when you log in, the website also sends a code to your phone. Even if someone knows your password, they cannot enter without that code.`
  },
  {
    id: 'it-5', cat: 'it', level: 'A2',
    title: 'Help! My Computer Is Slow',
    body: `My old laptop was very slow. It took five minutes to start, and the internet browser often stopped working. I wanted to buy a new one, but my friend Tom, who works in IT, said, "Wait. Let me look at it first."

Tom found three problems. First, there were too many programs that started automatically when I turned on the computer. I did not need most of them. He switched them off.

Second, my browser had more than forty tabs open. Each tab uses memory. Tom told me to save important pages as bookmarks and close the rest.

Third, the hard disk was almost full of old photos and videos. We moved them to an external drive.

After one hour, my laptop worked much faster. It was not as fast as a new computer, but it was good enough. I saved a lot of money, and I bought Tom a pizza.`
  },
  {
    id: 'it-6', cat: 'it', level: 'B1',
    title: 'What Is the Cloud?',
    body: `People often say that their photos or documents are "in the cloud", as if their files were floating somewhere in the sky. In reality, the cloud is a very physical thing: thousands of computers called servers, stored in huge buildings known as data centres.

When you upload a photo to a cloud service, it is copied to one of these servers, and usually to several others as a backup. You can then open the photo from your phone, your laptop or a friend's computer, because all of them connect to the same server through the internet.

Businesses use the cloud in a similar way. Instead of buying and maintaining their own expensive servers, they rent computing power from a large provider and pay only for what they use. If an online shop expects many visitors before a holiday, it can rent extra capacity for a few days and then return it.

The cloud is convenient, but it has disadvantages too. Without an internet connection you may not be able to reach your files, and you have to trust the provider to protect your data. That is why many experts recommend keeping an extra copy of really important files at home.`
  },
  {
    id: 'it-7', cat: 'it', level: 'B1',
    title: 'Learning to Code as an Adult',
    body: `Three years ago, Marco was a restaurant manager with no technical background. Today he works as a junior web developer. His story is becoming increasingly common as more adults decide to change careers and move into the technology industry.

Marco began by following free online tutorials in the evenings after work. "At first I didn't understand anything," he admits. "I copied the examples, they didn't work, and I had no idea why." What helped him most was building small projects that he actually cared about, such as a website for his friend's bakery.

After a year of self-study, he joined an intensive course, which gave him structure and, more importantly, a group of people facing the same difficulties. He also started sharing his code publicly, which later helped him in job interviews.

Marco's advice to beginners is simple: be patient and be consistent. One hour every day is better than seven hours on Sunday. And do not worry about choosing the perfect programming language. "The first language is the hardest," he says. "After that, you're mostly learning new words for ideas you already understand."`
  },
  {
    id: 'it-8', cat: 'it', level: 'B1',
    title: 'Phishing: Don\u2019t Take the Bait',
    body: `One morning, an accountant at a medium-sized company received an email that looked as if it came from her director. It said that an urgent payment had to be made to a new supplier before the end of the day and asked her not to discuss it with anyone. The logo, the signature and even the writing style seemed correct.

Luckily, she noticed something strange: the sender's address contained one extra letter. She called the director, who knew nothing about the payment. The email was a phishing attack, a type of fraud in which criminals pretend to be someone you trust in order to steal money or information.

Phishing messages often share certain features. They create a sense of urgency, ask you to keep things secret, or contain a link to a page that looks like a real login form. Some are full of mistakes, but modern attacks can be very convincing.

Security specialists give the same basic advice. Check the sender's address carefully, do not click links in unexpected messages, and confirm unusual requests through a different channel, for example by phone. Most importantly, if you make a mistake, report it immediately. The sooner the IT department knows, the more damage it can prevent.`
  },
  {
    id: 'it-9', cat: 'it', level: 'B2',
    title: 'Technical Debt',
    body: `Imagine a team that needs to release a new feature by Friday. There are two ways to build it: a clean, well-structured solution that will take two weeks, or a quick workaround that can be finished in three days. The team chooses the workaround and promises to come back and fix it later. In software development, this kind of compromise is known as technical debt.

The metaphor is a useful one. Like financial debt, technical debt is not necessarily bad. Taking a shortcut can allow a startup to test an idea quickly or meet an important deadline. The problem is the interest. Every quick fix makes the code slightly harder to understand and change, so future features take longer to build and are more likely to introduce bugs.

If the debt is never repaid, a system can reach a point where even small changes become risky and expensive. Developers spend more time working around old problems than delivering new value, and morale suffers.

Experienced teams manage technical debt deliberately. They record shortcuts when they take them, estimate their cost, and reserve a regular portion of each development cycle, often around a fifth, for refactoring. Explaining technical debt in financial terms also helps managers understand why "invisible" work deserves time and budget.`
  },
  {
    id: 'it-10', cat: 'it', level: 'B2',
    title: 'Open Source: Who Builds the Internet for Free?',
    body: `A large part of the software that runs the modern internet was written by volunteers. Web servers, programming languages, databases and countless small libraries are released as open source, which means that anyone can read, use and modify the code, usually at no cost.

This model has been remarkably successful. Large companies rely on open-source components in almost every product they build, and many of them now employ developers to contribute back. For individual programmers, participating in open-source projects is a way to learn from experienced colleagues and to build a public portfolio.

However, the system has a well-known weakness. Some critical pieces of software are maintained by a single person in their spare time. When a serious security vulnerability is discovered in such a project, thousands of organisations suddenly realise how much they depend on someone they have never paid or even heard of. Maintainers, meanwhile, often describe burnout caused by endless bug reports and demands from users who contribute nothing in return.

Various initiatives are trying to address this imbalance, from foundations that fund essential projects to platforms that make it easy to sponsor individual developers. Whether these efforts will be enough remains an open question.`
  },
  {
    id: 'it-11', cat: 'it', level: 'C1',
    title: 'The Myth of the 10x Engineer',
    body: `Few ideas in the software industry are as persistent, or as divisive, as that of the "10x engineer": the notion that a select few programmers are ten times more productive than their average colleagues. The concept is often traced back to early studies that found striking differences in the time individual programmers needed to complete the same task, though critics note that those studies were small and measured performance under highly artificial conditions.

Proponents argue that the disparity is real and obvious to anyone who has worked in a team. Some developers grasp complex systems quickly, anticipate problems before they arise and write code that others can build upon for years. Hiring such people, they contend, is the single most important decision a technology company can make.

Detractors counter that the myth does considerable damage. Productivity in software is notoriously difficult to measure; lines of code are a poor proxy, and a developer who ships features rapidly may be leaving a trail of technical debt for others to clean up. Moreover, the image of the lone genius can be used to excuse behaviour that undermines collaboration, such as refusing to document work or dismissing colleagues' questions.

A more nuanced view holds that exceptional impact usually arises from context rather than innate brilliance. An engineer who unblocks others, improves tooling or makes a wise architectural decision may multiply the output of an entire team, which is arguably a more valuable form of productivity than any individual achievement.`
  },
  {
    id: 'it-12', cat: 'it', level: 'C1',
    title: 'When Algorithms Decide',
    body: `Automated decision-making systems now play a role in determining who is offered a loan, which job applicants are shortlisted and, in some jurisdictions, how much social support a household receives. Their appeal is easy to understand: algorithms can process vast quantities of data in seconds and, at least in theory, apply the same criteria consistently to everyone.

Yet consistency is not the same as fairness. Machine-learning models learn patterns from historical data, and if that data reflects past discrimination, the model may faithfully reproduce it. A recruitment tool trained on the CVs of a company's previous hires, for instance, might learn to downgrade applicants who resemble groups that were historically underrepresented, without anyone having explicitly instructed it to do so.

Compounding the problem is opacity. Complex models can be difficult even for their developers to interpret, which makes it hard for an affected individual to understand, let alone challenge, an adverse decision. This has prompted calls for a "right to explanation" and for independent audits of high-stakes systems.

Technical remedies exist, from removing sensitive variables to testing models for disparate outcomes across demographic groups, but none is a panacea. Ultimately, decisions about which trade-offs are acceptable are political and ethical rather than purely technical, and they arguably should not be delegated to engineers alone.`
  },
  {
    id: 'it-13', cat: 'it', level: 'C1',
    title: 'The Environmental Footprint of Data',
    body: `Digital activities are often perceived as weightless. Sending an email, streaming a film or storing photographs in the cloud feels immaterial, especially in comparison with driving a car or taking a flight. In reality, every byte is processed and stored on physical hardware that consumes electricity, requires cooling and must eventually be manufactured and disposed of.

Data centres already account for a noticeable share of global electricity demand, and the rapid expansion of artificial intelligence, whose models require enormous computational resources to train and run, is expected to increase that share substantially. In some regions, the construction of new facilities has raised concerns about pressure on local power grids and water supplies, since many data centres rely on evaporative cooling.

The industry has responded on several fronts. Large operators have invested heavily in renewable energy, improved the efficiency of their cooling systems and, in some cases, begun to reuse waste heat to warm nearby homes. Chip designers, meanwhile, continue to improve the amount of computation that can be performed per watt.

Critics caution, however, that efficiency gains can be offset by rising demand, a phenomenon economists refer to as the rebound effect. Cheaper, more efficient computing tends to encourage ever more computing. Genuine sustainability, they argue, will require not only cleaner infrastructure but also a more deliberate approach to which digital services are truly worth their environmental cost.`
  },
  {
    id: 'tech-3', cat: 'tech', level: 'A2',
    title: 'My Robot Vacuum Cleaner',
    body: `Last year my parents gave me a robot vacuum cleaner for my birthday. It is small and round, and it looks like a big black plate. I called it Bob.

Every morning at ten o'clock, when I am at work, Bob leaves his base and starts cleaning the flat. He moves slowly around the rooms and goes under the bed and the sofa. When his battery is low, he goes back to his base to charge.

Bob is not perfect. Once he got stuck under the kitchen chair and stayed there all day. Another time he ate one of my socks and stopped working. Now I always pick up things from the floor before I leave.

But I really like him. My floor is clean, and I have more free time. My cat was afraid of Bob at first. Now she sometimes sits on top of him and rides around the flat like a queen.`
  },
  {
    id: 'tech-4', cat: 'tech', level: 'A2',
    title: 'Smart Homes',
    body: `In a smart home, many things are connected to the internet. You can control the lights, the heating and even the coffee machine with your phone or your voice.

For example, on a cold winter evening you can turn on the heating from the bus, so your home is warm when you arrive. If you forget to turn off the lights, you can do it from the office. Some smart doorbells have a camera, so you can see who is at the door when you are not at home.

Smart homes can also save energy. A smart thermostat learns when you are usually at home and only heats the rooms when you need it.

But there are some problems too. Smart devices can be expensive, and they need a good internet connection. Some people also worry about privacy, because devices with microphones and cameras collect information about their lives.`
  },
  {
    id: 'tech-5', cat: 'tech', level: 'A2',
    title: 'Electric Scooters in the City',
    body: `In many cities, you can now see electric scooters on every street. You find one with an app on your phone, scan the code and ride. When you finish, you leave the scooter on the street and pay for the minutes you used.

Many young people love them. Scooters are fast, cheap for short trips and better for the air than cars. You don't need to look for a parking space, and you don't sit in traffic jams.

But not everyone is happy. Some riders go too fast on the pavement, and people walking there feel unsafe. Other riders leave scooters in the middle of the pavement, where people can fall over them. There are also many accidents, because riders often don't wear helmets.

Some cities now have new rules. Scooters can only go at twenty kilometres per hour, and you must leave them in special parking places.`
  },
  {
    id: 'tech-6', cat: 'tech', level: 'B1',
    title: 'How Does GPS Know Where You Are?',
    body: `When you open a map on your phone, a small blue dot shows your position, often to within a few metres. It feels like magic, but the system behind it is surprisingly simple in principle.

High above the Earth, around thirty satellites travel in carefully planned orbits. Each of them carries a very precise atomic clock and constantly sends out a signal that says, in effect, "I am this satellite, and this is the exact time."

Your phone receives these signals and calculates how long each one took to arrive. Because radio waves travel at a known speed, the time tells the phone how far away each satellite is. With the distances to at least four satellites, the phone can work out its position on the globe.

The clocks must be extremely accurate. An error of just one millionth of a second would move your blue dot about three hundred metres. Interestingly, engineers even have to correct for Einstein's theory of relativity, because time passes slightly differently for fast-moving satellites far above the Earth.`
  },
  {
    id: 'tech-7', cat: 'tech', level: 'B1',
    title: 'Vertical Farms',
    body: `Imagine a farm with no fields, no tractors and no sun. Instead, lettuce and herbs grow on shelves stacked from the floor to the ceiling of a large building, under pink and blue LED lights. This is a vertical farm, and such farms are appearing in and around many big cities.

Supporters say vertical farming has several advantages. Plants grow all year round, whatever the weather. They need much less water than traditional crops, because the water is collected and used again. No pesticides are necessary, since insects cannot get inside. And because the farms are close to the shops, vegetables reach customers within hours of being picked.

However, the business is not easy. The lights and air conditioning use a lot of electricity, which makes the vegetables more expensive. Several vertical farming companies have closed in recent years because they could not make enough money.

For now, vertical farms mostly grow leafy greens and strawberries, which are light and sell for a good price. Growing wheat or potatoes this way would still be far too expensive.`
  },
  {
    id: 'tech-8', cat: 'tech', level: 'B2',
    title: 'The Problem With Space Junk',
    body: `Since the first satellite was launched in 1957, humanity has sent thousands of objects into orbit. Many of them are still there long after they stopped working: dead satellites, discarded rocket stages and millions of tiny fragments created by explosions and collisions. Together, this material is known as space debris, or space junk.

The danger lies in speed. In low Earth orbit, objects travel at around 28,000 kilometres per hour, so even a fragment the size of a coin can hit with the force of a bullet. The International Space Station regularly adjusts its orbit to avoid larger pieces of debris, and astronauts have occasionally had to shelter in their spacecraft while a threat passed.

Scientists are particularly worried about a scenario known as the Kessler syndrome, in which collisions create more debris, which in turn causes more collisions, until certain orbits become effectively unusable. With companies now launching thousands of small satellites to provide internet access, the risk is growing.

Several solutions are being developed, from satellites designed to burn up in the atmosphere at the end of their lives to experimental missions that capture old debris with nets or robotic arms. Experts agree, however, that the most effective measure is international agreement on responsible behaviour in space.`
  },
  {
    id: 'tech-9', cat: 'tech', level: 'B2',
    title: 'Can Lab-Grown Meat Replace Farms?',
    body: `Cultivated meat, sometimes called lab-grown meat, is produced by taking a small number of cells from an animal and growing them in large steel tanks known as bioreactors. The cells are fed a nutrient-rich liquid and, over several weeks, multiply into a mass of tissue that can be turned into burgers, sausages or chicken nuggets. No animal needs to be slaughtered.

Advocates believe the technology could dramatically reduce the environmental impact of food production. Livestock farming uses vast amounts of land and water and is responsible for a significant share of greenhouse gas emissions. Producing meat directly from cells could, in theory, require far fewer resources.

The challenges, however, are considerable. Growing cells at scale remains very expensive, partly because the nutrient medium is costly and the process must take place under sterile conditions. Recreating the texture of a steak, with its fat and fibres, is much harder than producing minced meat. Independent studies have also questioned how much carbon would really be saved if bioreactors were powered by fossil fuels.

Regulation is another obstacle. A handful of countries have approved the sale of cultivated meat, while others have moved to ban it. Whether consumers will accept it is perhaps the biggest unknown of all.`
  },
  {
    id: 'tech-10', cat: 'tech', level: 'C1',
    title: 'Quantum Computing: Promise and Hype',
    body: `Few technologies have attracted as much excitement, or as much confusion, as quantum computing. Popular accounts often claim that quantum computers try every possible answer simultaneously, a description that physicists regard as misleading at best. The reality is subtler, and in some ways more interesting.

Classical computers process information as bits, each of which is either zero or one. Quantum computers use qubits, which can exist in a superposition of both states and can become entangled with one another. By carefully orchestrating interference between these states, certain algorithms can amplify the probability of correct answers and suppress incorrect ones. For a narrow class of problems, such as simulating molecules or factoring very large numbers, this could yield an advantage that no conceivable classical machine could match.

The obstacles, however, are formidable. Qubits are extraordinarily fragile; the slightest interaction with their environment causes errors, a phenomenon known as decoherence. Most current devices must be cooled to temperatures colder than outer space, and a practically useful machine would likely require millions of physical qubits to produce enough reliable, error-corrected ones.

Meanwhile, the prospect that a future quantum computer could break widely used encryption has already prompted governments and companies to adopt new "post-quantum" cryptographic standards. In that sense, quantum computing is reshaping the technology landscape well before anyone has built a machine capable of fulfilling its promise.`
  },
  {
    id: 'tech-11', cat: 'tech', level: 'C1',
    title: 'The Battle Over Rare Earths',
    body: `Rare earth elements rarely make headlines, yet modern technology would be almost unthinkable without them. These seventeen metals, with obscure names such as neodymium and dysprosium, are essential components of the powerful magnets found in electric vehicle motors, wind turbines, smartphones and guided missiles. Despite their name, most are not especially rare in the Earth's crust; what is rare is finding them in concentrations that can be mined economically.

Extracting and refining them is a complex, costly and environmentally damaging process, which generates large quantities of toxic and sometimes mildly radioactive waste. Partly for this reason, production has become concentrated in a small number of countries, with one nation dominating not only mining but, more importantly, the refining stage of the supply chain.

This concentration has turned rare earths into an instrument of geopolitical leverage. Export restrictions, or merely the threat of them, have sent prices soaring and prompted other governments to treat these metals as strategic resources. Initiatives to open new mines, rebuild domestic refining capacity and stockpile reserves have multiplied in recent years.

In parallel, researchers are pursuing alternatives: motors designed to use fewer rare earths or none at all, and technologies to recover the metals from discarded electronics. Recycling currently accounts for only a small fraction of supply, but as the first generation of electric vehicles reaches the end of its life, the so-called urban mine may become a significant source.`
  },
  {
    id: 'tech-12', cat: 'tech', level: 'C1',
    title: 'Brain-Computer Interfaces',
    body: `For decades, the idea of controlling a machine with thought alone belonged firmly to science fiction. Today, a small number of people with severe paralysis have used implanted brain-computer interfaces to move cursors, type messages and even operate robotic arms. These systems work by recording the electrical activity of neurons and using software to translate patterns of that activity into commands.

The most striking recent advances concern speech. Researchers have reported that patients who had lost the ability to speak were able to produce sentences on a screen, and in some cases through a synthetic voice, at speeds approaching those of natural conversation. For people who previously communicated by painstakingly selecting letters with their eyes, the difference is transformative.

Nevertheless, significant hurdles remain before such devices become widely available. Implants require brain surgery, which carries inherent risks, and the body's immune response can degrade the quality of the signal over time. Non-invasive alternatives, which read brain activity through the skull, are safer but far less precise.

The technology also raises novel ethical questions. Neural data is arguably the most intimate information imaginable, and some legal scholars have begun to argue for "neurorights" protecting mental privacy and cognitive liberty. As commercial companies enter a field long dominated by academic laboratories, questions about who owns, stores and may exploit such data are becoming increasingly urgent.`
  },
  {
    id: 'law-3', cat: 'law', level: 'A2',
    title: 'Returning Something to a Shop',
    body: `Last week I bought a pair of headphones in a big electronics shop. When I got home, I opened the box and tried them. The left side did not work at all.

The next day I went back to the shop with the headphones, the box and my receipt. The shop assistant was very polite. She tested the headphones and said, "Yes, they are broken. Would you like new ones or your money back?" I chose new ones.

In many countries, the law protects customers. If a product is broken or does not work properly, you have the right to a repair, a replacement or a refund. It is important to keep your receipt, because it shows when and where you bought the product.

Things are different if the product is fine and you just changed your mind. In a normal shop, they don't always have to take it back. When you buy online, however, you often have a few days to return it for any reason.`
  },
  {
    id: 'law-4', cat: 'law', level: 'A2',
    title: 'A Parking Ticket',
    body: `On Monday morning I was late for a meeting. I parked my car near the office and ran inside. I didn't see the sign that said "No parking 8–10 a.m."

When I came back, there was a yellow paper on the window. It was a parking ticket. I had to pay a fine of forty euros. I was angry, but it was my mistake.

The ticket said that I had twenty-one days to pay. If I paid in the first fourteen days, the fine was only twenty euros. So I paid online the same evening.

My friend got a parking ticket last year, but he thought it was unfair. The sign near his car was behind a tree, and nobody could see it. He took a photo of the sign and wrote a letter to the city. After a month, they cancelled his fine. So if you think a ticket is wrong, you can complain. Just remember to collect evidence.`
  },
  {
    id: 'law-5', cat: 'law', level: 'A2',
    title: 'Jury Duty',
    body: `In some countries, ordinary people help to decide court cases. They are called a jury. A jury usually has twelve people. They listen to everything in court and then decide if the person is guilty or not guilty.

Last spring my aunt got a letter: she had to be on a jury. She was nervous, because she knew nothing about the law. But the judge explained everything clearly.

The case lasted four days. My aunt listened to the lawyers, the witnesses and the police. She was not allowed to talk about the case with her family or read about it on the internet. At the end, the jury went into a private room to discuss the case. It took them six hours to agree.

My aunt says it was a very interesting experience. "I felt that my opinion was really important," she told me. Her boss had to give her the days off from work, because it is the law.`
  },
  {
    id: 'law-6', cat: 'law', level: 'B1',
    title: 'Your Rights at Work',
    body: `When you start a new job, you probably focus on your salary and your duties. However, it is also worth learning about your basic rights as an employee. They vary from country to country, but some principles are common in many places.

First, you should receive a written contract or statement explaining your job title, working hours, pay and holiday entitlement. Read it carefully before signing and keep a copy. If your employer later asks you to do something very different, you can check what you originally agreed.

Second, there are usually limits on working time. Many countries set a maximum number of hours per week and require employers to give rest breaks during the day and a minimum number of days of paid holiday per year.

Third, employees are generally protected against discrimination. An employer should not treat you unfairly because of your gender, age, religion, disability or ethnic background.

If you think your rights have been broken, try to solve the problem by talking to your manager or the human resources department first. If that does not help, a trade union or a labour inspection office can give you advice.`
  },
  {
    id: 'law-7', cat: 'law', level: 'B1',
    title: 'What Is a Will and Why You Need One',
    body: `Nobody likes thinking about their own death, so it is not surprising that many adults have never written a will. A will is a legal document in which a person explains what should happen to their property, money and possessions after they die. It can also name a guardian for young children.

If someone dies without a will, the law decides who inherits their property. These rules usually give everything to close relatives, such as a husband, wife or children. This may sound reasonable, but it can cause problems. An unmarried partner, for example, may receive nothing at all, and a favourite charity or close friend will certainly be left out.

Writing a will is usually simpler than people expect. In many countries, there are strict rules about how a will must be signed and how many witnesses must be present, so it is wise to ask a lawyer or notary for help.

It is also important to update your will when your life changes: after a marriage, a divorce or the birth of a child. A will that is twenty years old may no longer reflect your wishes.`
  },
  {
    id: 'law-8', cat: 'law', level: 'B2',
    title: 'Small Claims Court: Justice Without a Lawyer',
    body: `Suppose a builder takes your deposit and never returns to finish the job, or a former landlord refuses to give back your security deposit without good reason. The amount at stake may be significant to you, yet far too small to justify hiring a lawyer. For disputes like these, many legal systems offer a simplified procedure, often referred to as small claims court.

The idea is to make justice accessible to ordinary people. Forms are designed to be filled in without legal training, court fees are modest, and the hearing itself is usually informal: the judge asks each side to explain their position in plain language. In some countries, the whole process can be started online.

Preparation is nevertheless essential. Before going to court, the claimant is normally expected to have tried to resolve the dispute, for example by sending a formal letter giving the other party a deadline to pay. Judges also rely heavily on documentary evidence, so contracts, receipts, photographs and copies of correspondence can make all the difference.

Winning the case, however, is not always the end of the story. If the other party simply refuses to pay, the claimant may need to take further steps to enforce the judgment, such as asking a court officer to recover the money directly.`
  },
  {
    id: 'law-9', cat: 'law', level: 'B2',
    title: 'Your Data and the Right to Be Forgotten',
    body: `Every time we search the internet, shop online or use a social network, we leave behind a trail of personal data. For many years, users had little control over what happened to that information. Modern data protection laws, introduced in many parts of the world, have attempted to change the balance of power.

Under these rules, organisations usually need a valid legal basis, such as the user's consent, to collect and process personal data, and they must explain clearly what they are doing with it. Individuals, in turn, have a number of rights: they can ask a company for a copy of the data it holds about them, correct inaccurate information and, in certain circumstances, demand that their data be deleted.

This last right is often called the "right to be forgotten". It has been used, for instance, by people who wanted search engines to stop showing links to old newspaper articles about minor offences committed decades earlier. The right is not absolute, however; it must be balanced against freedom of expression and the public interest. A politician, for example, cannot simply erase reports about their past conduct.

Companies that break the rules can face substantial fines, which has made data protection a boardroom issue rather than a purely technical matter.`
  },
  {
    id: 'law-10', cat: 'law', level: 'C1',
    title: 'The Presumption of Innocence',
    body: `"Innocent until proven guilty" is among the most widely recognised principles of criminal justice, enshrined in international human rights instruments and in the constitutions of numerous states. At its core, the presumption of innocence allocates the burden of proof: it is for the prosecution to establish the defendant's guilt, rather than for the accused to demonstrate their innocence. In many systems, guilt must be proved beyond reasonable doubt, a deliberately demanding standard.

The rationale is partly moral and partly pragmatic. Wrongly convicting an innocent person is widely regarded as a graver injustice than allowing a guilty one to go free, a view famously captured in the maxim that it is better for ten guilty persons to escape than for one innocent to suffer. Moreover, the immense resources of the state would otherwise place individuals at a severe disadvantage.

In practice, however, the principle is under constant strain. Extended pre-trial detention, sensational media coverage and the rapid circulation of accusations on social media can all inflict lasting damage on a suspect's reputation long before any verdict is reached. Even an eventual acquittal may do little to undo the stigma.

Some legal scholars therefore argue that the presumption should be understood not merely as a rule of evidence in the courtroom but as a broader obligation on public authorities, who should refrain from statements that imply guilt before a court has ruled.`
  },
  {
    id: 'law-11', cat: 'law', level: 'C1',
    title: 'Contracts in the Age of Click-to-Accept',
    body: `Virtually every adult with a smartphone has entered into dozens of contracts without reading a single word of them. Terms of service, privacy policies and software licences are typically accepted with a single click, and studies estimate that reading all the agreements an average person encounters in a year would take weeks. This widespread practice poses a genuine puzzle for contract law, which traditionally rests on the notion of a meeting of minds between parties who freely consent to defined terms.

Courts in many jurisdictions have nonetheless generally upheld such agreements, reasoning that users had a reasonable opportunity to review the terms and signalled acceptance by clicking. Enforceability tends to be weaker, however, where the terms were effectively hidden, for instance behind an inconspicuous link that users were never required to open.

Consumer protection law offers a further safeguard. In a number of legal systems, contractual terms that create a significant imbalance between the parties to the detriment of the consumer may be declared unfair and therefore not binding, regardless of whether the consumer clicked "I agree". Clauses that allow a company to change prices unilaterally or that exclude liability for its own negligence have frequently been challenged on this basis.

Some commentators propose a more radical shift: concise, standardised summaries, akin to nutrition labels on food, that would allow users to grasp the essential terms at a glance.`
  },
  {
    id: 'law-12', cat: 'law', level: 'C1',
    title: 'Who Is Liable When a Self-Driving Car Crashes?',
    body: `Road traffic law has always been built around a fundamental assumption: a human being is in control of the vehicle. When an accident occurs, liability is usually determined by asking whether a driver acted carelessly. Automated driving systems unsettle this framework, because the decisions that lead to a collision may be made not by the person behind the wheel, but by software developed by a manufacturer or one of its suppliers.

For vehicles that merely assist the driver, the position remains relatively straightforward, as the human is still expected to supervise the system and intervene when necessary. The difficulties arise at higher levels of automation, where the occupant may legitimately be reading a book while the car drives itself. Holding such a person responsible for a crash they could neither foresee nor prevent would strike many as unjust.

Several jurisdictions have therefore begun to introduce specific legislation. One approach channels claims initially through the vehicle's insurer, which can then seek to recover costs from the manufacturer if the automated system was at fault. Another treats the company that authorises the system as the legally responsible entity whenever the car is in self-driving mode.

Thorny questions remain unresolved. Proving that software was defective may require access to proprietary data and code, which manufacturers are often reluctant to disclose. There is also the matter of updates: if a car's behaviour changes after a remote software update, determining which version of the system was responsible at the moment of impact may prove far from trivial.`
  },
  {
    id: 'travel-1', cat: 'travel', level: 'A2',
    title: 'At the Airport',
    body: `Last summer I flew alone for the first time. I arrived at the airport two and a half hours before my flight, because I was nervous.

First, I went to the check-in desk. The woman asked for my passport and weighed my suitcase. It was twenty-two kilograms, but the limit was twenty-three, so everything was fine. She gave me my boarding pass and told me the gate number.

Then I went through security. I put my bag, my jacket and my phone in a plastic box. I forgot a bottle of water in my bag, and the officer took it away. Liquids over one hundred millilitres are not allowed.

After that I had a coffee and watched the planes. Forty minutes before the flight, boarding started. I found my seat next to the window. When the plane took off, I wasn't nervous any more. I was excited.`
  },
  {
    id: 'travel-2', cat: 'travel', level: 'A2',
    title: 'A Room With a View',
    body: `We booked a small hotel by the sea for our holiday. On the website, the photos looked beautiful: a big bright room, a balcony and a view of the beach.

When we arrived, the receptionist gave us the key to room 12. We opened the door and stopped. The room was small and dark, and the window looked at a wall. There was no balcony.

I went back to reception and showed the woman the photos on my phone. "I'm sorry," she said. "There was a mistake with your booking." She called the manager. Ten minutes later we got a new room on the top floor. It had a balcony and a wonderful view of the sea. The manager also gave us free breakfast for the whole week.

The lesson? Always save a copy of your booking, and don't be afraid to ask politely.`
  },
  {
    id: 'travel-3', cat: 'travel', level: 'A2',
    title: 'Asking for Directions',
    body: `In Lisbon my phone battery died, and I couldn't use my map. I wanted to go to the old castle, but all the streets looked the same.

I saw an old man near a small shop and asked, "Excuse me, how do I get to the castle?" He smiled and said, "Go straight on, then turn left at the church. Go up the hill. It's about ten minutes." I said thank you and started walking.

At the church I turned left, but there were two streets going up the hill. I asked a young woman with a dog. She said, "Take the street with the yellow tram. Follow the tram lines." It was easy after that.

The view from the castle was amazing. I think getting lost was the best part of the day. I talked to local people, saw quiet little streets and found a great café on the way.`
  },
  {
    id: 'travel-4', cat: 'travel', level: 'B1',
    title: 'Travelling by Night Train',
    body: `A few years ago night trains seemed to be disappearing, replaced by cheap flights. Recently, however, they have returned to many routes, and more travellers are choosing to sleep their way across a country instead of flying.

The idea is simple. You get on the train in the evening, have dinner in the restaurant car or in your compartment, and go to bed. While you sleep, the train travels hundreds of kilometres, and in the morning you wake up in the centre of another city, ready to explore. You save a night in a hotel and avoid the long trip to and from the airport.

Many passengers say that the journey itself is part of the adventure. Watching the landscape change through the window and chatting with strangers in the corridor feels more relaxing than queuing at security.

Night trains are also better for the environment, since a train produces much less carbon dioxide per passenger than a plane. The disadvantages are price and comfort: a private sleeping compartment can cost more than a flight, and not everyone sleeps well on a moving train. Earplugs are highly recommended.`
  },
  {
    id: 'travel-5', cat: 'travel', level: 'B1',
    title: 'How to Pack Light',
    body: `Experienced travellers often say that you should take half the clothes and twice the money you think you need. Packing light has many advantages: you can avoid fees for checked luggage, move more easily on public transport and never wait at the baggage carousel.

The secret is planning. Choose clothes in two or three colours that all match each other, so that every top goes with every pair of trousers. Wear your heaviest shoes and jacket on the journey instead of putting them in your bag. Most hotels and many hostels have a laundry service, or you can wash small items in the sink.

Travel-size bottles of shampoo and toothpaste save a lot of space, and many things, such as sun cream, can simply be bought when you arrive. Roll your clothes rather than folding them; it saves space and causes fewer creases.

Before you close your bag, take everything out again and ask yourself about each item: will I definitely use this? If the answer is "maybe", leave it at home. In most places, if you really need something, you can find it in a local shop.`
  },
  {
    id: 'travel-6', cat: 'travel', level: 'B1',
    title: 'Culture Shock',
    body: `When Elena moved from Moscow to Tokyo for her studies, she expected the language to be difficult. What she did not expect was how tired she would feel after a few weeks. Simple tasks, such as buying a train ticket or sorting the rubbish, required enormous concentration. She missed her friends, felt irritated by small things and sometimes did not want to leave her room.

Elena was experiencing culture shock, a common reaction to living in an unfamiliar culture. Psychologists often describe it in stages. First comes the "honeymoon", when everything is new and exciting. Then frustration appears as the differences become annoying rather than charming. Gradually, people adjust, and finally many feel comfortable in both cultures.

There are several ways to make the process easier. Learning even basic phrases of the local language helps a lot. So does keeping some familiar routines, like cooking food from home once a week. Finding other international students or joining a club can reduce loneliness.

Six months later, Elena says Tokyo feels like home. "Now," she laughs, "I get culture shock when I go back to Moscow."`
  },
  {
    id: 'travel-7', cat: 'travel', level: 'B2',
    title: 'The Problem With Overtourism',
    body: `Venice, Barcelona, Amsterdam, the beaches of Thailand and the villages of Iceland have something in common: in recent years, local residents have protested against the number of tourists visiting their homes. The phenomenon has a name, overtourism, and it describes a situation in which visitors overwhelm a place to the point where it damages residents' quality of life and the very attractions that brought tourists there in the first place.

The causes are well known. Budget airlines, cruise ships and short-term rental platforms have made travel cheaper and more accessible than ever, while social media concentrates attention on a small number of "must-see" spots. A single photogenic viewpoint can suddenly attract thousands of visitors a day.

The consequences include crowded streets, rising rents, shops that sell only souvenirs and environmental damage to fragile landscapes. Some historic centres risk becoming theme parks with no permanent residents.

Authorities are experimenting with a range of responses: entry fees for day-trippers, limits on cruise ship arrivals, restrictions on new holiday rentals and campaigns promoting lesser-known destinations. Travellers can also play a part by visiting outside peak season, staying longer in one place and spending money in locally owned businesses.`
  },
  {
    id: 'travel-8', cat: 'travel', level: 'B2',
    title: 'Digital Nomads',
    body: `A laptop, a reliable internet connection and a passport: for a growing number of professionals, that is all they need to do their job. These so-called digital nomads work remotely while moving from country to country, spending a few months at a time in places such as Lisbon, Bali, Mexico City or Tbilisi.

The lifestyle looks glamorous on social media, with photos of laptops next to swimming pools. In reality, it requires considerable discipline. Nomads have to manage time zones, find workspaces with stable internet and stay productive in an environment full of distractions. Many admit that constant travel becomes exhausting and that friendships formed on the road tend to be short-lived.

Governments have noticed the trend. Dozens of countries now offer special visas that allow foreign remote workers to stay for a year or more, hoping they will spend money locally. Yet the presence of well-paid foreigners has also been blamed for pushing up rents in popular neighbourhoods, causing tension with residents.

There are legal complications too. Questions about where a nomad should pay taxes and which country's employment laws apply are often far from simple, and many nomads operate in a grey zone without fully realising it.`
  },
  {
    id: 'travel-9', cat: 'travel', level: 'B2',
    title: 'Slow Travel',
    body: `A typical package tour promises "seven countries in ten days". Slow travel is the opposite philosophy. Instead of rushing between famous sights and ticking them off a list, slow travellers spend weeks in a single region, rent a flat rather than a hotel room, shop at local markets and take the time to understand how people actually live.

Supporters argue that this approach leads to richer experiences. When you stay in one neighbourhood long enough, the baker starts to recognise you, you discover a favourite café that no guidebook mentions and you may even pick up some of the language. Without a strict schedule, there is room for unexpected invitations and detours.

Slow travel can also be more sustainable and, perhaps surprisingly, cheaper. Fewer flights mean lower emissions and lower transport costs, and many landlords offer generous discounts for monthly stays. Cooking some of your own meals saves money as well.

Of course, not everyone has weeks of holiday available. But the principles can be applied to a short trip too: choose one city instead of three, walk or cycle rather than taking taxis, and leave at least one day completely unplanned.`
  },
  {
    id: 'travel-10', cat: 'travel', level: 'C1',
    title: 'The Ethics of Volunteer Tourism',
    body: `Each year, large numbers of young people from wealthy countries pay substantial fees to spend a few weeks volunteering abroad: teaching English in village schools, helping to build classrooms or caring for children in orphanages. The appeal of such "voluntourism" is understandable. It promises adventure combined with the satisfying sense of making a difference.

Critics, however, contend that many of these programmes primarily benefit the volunteers rather than the communities they purport to serve. Unskilled foreigners may displace local workers who could have been paid to do the same construction work, often more competently. Short-term teaching placements can disrupt continuity of education, as pupils face an endless succession of well-meaning but inexperienced instructors.

The most serious concerns relate to orphanage tourism. Child protection organisations have documented cases in which demand from paying volunteers contributed to children being separated from families who could have cared for them, in order to fill institutions that attract donations. Moreover, a constant rotation of caregivers who form brief attachments and then disappear may be harmful to children's emotional development.

None of this means that international volunteering is inherently harmful. Responsible programmes tend to be led by local organisations, require relevant skills, involve longer commitments and avoid direct contact with vulnerable children. Prospective volunteers are well advised to ask a simple question: who actually benefits from my presence here?`
  },
  {
    id: 'travel-11', cat: 'travel', level: 'C1',
    title: 'Can Aviation Ever Be Green?',
    body: `Aviation occupies an awkward position in debates about climate change. Its share of global carbon emissions is relatively modest compared with sectors such as power generation or road transport, yet it is among the hardest to decarbonise, and demand for flights is projected to keep growing as incomes rise worldwide. Furthermore, emissions released at high altitude, including the condensation trails that can trap heat, are thought to amplify the industry's overall warming effect.

Airlines have pinned considerable hopes on sustainable aviation fuels, produced from sources such as used cooking oil, agricultural waste or, eventually, carbon captured from the air combined with green hydrogen. These fuels can be blended with conventional kerosene in existing engines. The difficulty is scale: they currently account for a tiny fraction of fuel consumption and cost several times as much.

More radical technologies are under development. Battery-powered aircraft may become viable for short regional routes, while hydrogen-powered planes could in principle serve medium distances, though they would require redesigned aircraft and an entirely new fuelling infrastructure. Neither is expected to make a significant contribution to long-haul travel for decades.

In the meantime, many environmental groups argue that technological solutions alone will not suffice and that demand must also be addressed, whether through frequent-flyer levies, the replacement of short flights with rail connections or simply a cultural shift in how often affluent travellers choose to fly.`
  },
  {
    id: 'travel-12', cat: 'travel', level: 'C1',
    title: 'Why We Love Guidebooks Less, and Need Them More',
    body: `For much of the twentieth century, the printed guidebook was the indispensable companion of the independent traveller. Its recommendations could make the fortune of a modest guesthouse overnight, and its maps, dog-eared and annotated, became souvenirs in their own right. The arrival of smartphones, review platforms and social media has eroded that authority, and sales of guidebooks have declined considerably.

The new sources of information have undeniable advantages. They are free, constantly updated and reflect the experiences of thousands of travellers rather than a single author. A restaurant that changed hands last month will already be reflected in its reviews.

Yet this abundance has its drawbacks. Ratings tend to cluster around the same handful of establishments, reinforcing overcrowding, and they are vulnerable to manipulation through fake reviews. Algorithmically curated feeds reward visually striking locations rather than historical or cultural significance, so that a travellers' itinerary may be shaped by what photographs well rather than what is genuinely worth understanding.

A good guidebook, by contrast, offers something that a stream of star ratings cannot: context. It explains why a cathedral was built where it stands, how a cuisine evolved or which political upheavals shaped a city's architecture. In an era of information overload, the curated perspective of a knowledgeable author may be less a relic than a scarce and valuable commodity.`
  },
  {
    id: 'travel-13', cat: 'travel', level: 'B1',
    title: 'Travel Insurance: Do You Really Need It?',
    body: `Many travellers think of travel insurance as an unnecessary extra cost, especially for short trips. After all, what could go wrong in a week by the sea? Unfortunately, quite a lot.

Imagine you break your leg while hiking abroad. Hospital treatment in some countries can cost thousands of euros, and if you need a special flight home, the bill can be even higher. A good insurance policy pays for medical treatment and often for transport back to your country.

Insurance can also protect you if you have to cancel your trip because of illness, if your luggage is lost or stolen, or if your flight is seriously delayed. Some policies even cover the cost of a new passport.

Before you buy, read the policy carefully. Check how much it pays for medical costs and what is not included. Many cheap policies do not cover dangerous sports such as skiing or diving, or existing health problems. Also keep the insurance company's emergency phone number on your phone and on paper. If something happens, call them before you pay for any treatment.`
  },
  {
    id: 'health-1', cat: 'health', level: 'A2',
    title: 'At the Doctor\u2019s',
    body: `On Tuesday I woke up with a sore throat and a headache. I felt hot and very tired, so I called the clinic and made an appointment.

The doctor was a friendly woman with glasses. She asked me, "What's the matter?" I told her about my throat and my headache. She looked in my mouth, listened to my chest and took my temperature. It was thirty-eight degrees.

"You have a cold, maybe the flu," she said. "It's not serious. You need to stay at home for three or four days. Drink a lot of warm water and tea, and sleep as much as you can." She gave me a note for my work and a prescription for some medicine.

I went to the chemist's next to the clinic and bought the medicine. Then I went home, made some tea with honey and lemon, and went to bed. After four days I felt much better.`
  },
  {
    id: 'health-2', cat: 'health', level: 'A2',
    title: 'Ten Thousand Steps',
    body: `Last year my doctor told me that I didn't move enough. I sat at my desk all day, then I sat on the sofa all evening. She told me to walk more.

I downloaded an app on my phone that counts steps. On the first day, I walked only three thousand steps. That was a surprise! I decided to try to walk ten thousand steps every day.

It was not easy. Now I get off the bus one stop early and walk to work. I use the stairs, not the lift. In the evening, I walk with my dog in the park for half an hour, and on Sundays I go for long walks with my friend.

After three months, I feel stronger and I sleep better. I lost four kilograms too. My dog is very happy about the new plan. The only problem is that I need new shoes!`
  },
  {
    id: 'health-3', cat: 'health', level: 'A2',
    title: 'Drink More Water',
    body: `Our bodies are more than half water. We lose water every day when we breathe, sweat and go to the toilet, so we need to drink to replace it.

Many people don't drink enough, especially in winter, when they don't feel thirsty. Not drinking enough water can give you a headache, make you feel tired and make it hard to concentrate.

How much should you drink? It depends on your size, the weather and how active you are. A simple test is the colour of your urine: if it is light yellow, you are probably drinking enough.

Here are some easy tips. Keep a bottle of water on your desk. Drink a glass of water with every meal. If you don't like plain water, add a slice of lemon or some mint. Fruit and vegetables like watermelon and cucumber also contain a lot of water. But be careful with sweet drinks: they have a lot of sugar.`
  },
  {
    id: 'health-4', cat: 'health', level: 'B1',
    title: 'Why Breakfast Is (Maybe) Not So Important',
    body: `"Breakfast is the most important meal of the day." Most of us heard this sentence many times as children. But is it really true? Recent research suggests that the answer is more complicated than our parents believed.

Some older studies found that people who ate breakfast were healthier and slimmer than those who skipped it. However, these studies could not prove that breakfast itself was the reason. People who eat breakfast regularly may also have other healthy habits: they sleep more, smoke less and exercise more often.

Later experiments, in which people were asked to either eat or skip breakfast for several weeks, found much smaller differences. For many adults, skipping breakfast did not lead to weight gain or less energy.

So what should you do? Nutritionists say the most important thing is what you eat during the whole day, not exactly when you eat it. If you feel hungry in the morning, have a healthy breakfast: eggs, porridge, yoghurt or fruit. If you are not hungry, there is probably no need to force yourself. Just avoid replacing breakfast with a sugary snack at eleven o'clock.`
  },
  {
    id: 'health-5', cat: 'health', level: 'B1',
    title: 'Stress and How to Handle It',
    body: `A little stress is not always bad. Before an exam or an important presentation, stress hormones give us energy and help us focus. Problems begin when stress continues for weeks or months without a break.

Long-term stress can affect both body and mind. People may suffer from headaches, poor sleep, stomach problems and frequent colds. They may also feel anxious, irritable or unable to enjoy things they used to like.

Doctors recommend several simple strategies. Regular physical activity is one of the most effective: even a twenty-minute walk can reduce tension. Breathing exercises help too; try breathing in slowly for four seconds and out for six, several times. Writing down your worries before bed can stop them from keeping you awake.

It also helps to look at the causes. Can you delegate some tasks, say no to extra work or ask for help? Talking to friends or family often makes problems seem smaller. And if stress becomes too much to manage alone, there is no shame in speaking to a doctor or a psychologist. Asking for help is a sign of strength, not weakness.`
  },
  {
    id: 'health-6', cat: 'health', level: 'B1',
    title: 'The Benefits of Learning a Language for Your Brain',
    body: `If you are reading this text, you are already doing something good for your brain. Scientists who study the effects of learning languages have found a number of interesting benefits, and not only for children.

Learning a new language forces the brain to work in new ways. You have to remember new words, notice patterns in grammar and switch between different systems of sounds. Brain scans have shown that this kind of training can increase activity in areas connected with memory and attention.

Some research suggests that people who speak two or more languages are better at multitasking and at ignoring distractions. Several studies have also found that, on average, bilingual people develop the symptoms of dementia a few years later than people who speak only one language, although scientists still debate why.

The good news is that it is never too late to start. Older learners may need more time to remember vocabulary, but they often have better strategies and more discipline than teenagers. The key is regular practice: fifteen minutes a day is better than two hours once a week.`
  },
  {
    id: 'health-7', cat: 'health', level: 'B1',
    title: 'Sitting Is the New Smoking?',
    body: `Office workers can spend more than ten hours a day sitting: at the desk, in the car, at the dinner table and on the sofa. Some health experts have even claimed that "sitting is the new smoking". That is an exaggeration, but long periods of sitting are clearly not good for us.

When we sit for hours without moving, our muscles burn very little energy, and blood flow slows down. Over time, this is linked to a higher risk of heart disease, type 2 diabetes and back pain. Interestingly, studies show that even people who go to the gym regularly can be affected if they sit for the rest of the day.

The solution is not complicated: move more often. Stand up and walk around for a few minutes every half an hour. Take phone calls while standing or walking. Use a printer that is on the other side of the office. Some people use standing desks, but standing still all day is not ideal either; the key is to change position.

Setting a reminder on your phone or computer can help you build the habit.`
  },
  {
    id: 'health-8', cat: 'health', level: 'B2',
    title: 'The Gut Microbiome',
    body: `The human digestive system is home to trillions of microorganisms, mainly bacteria, collectively known as the gut microbiome. For a long time they were regarded as little more than passengers. Over the past two decades, however, research has revealed that they play a surprisingly active role in our health.

Gut bacteria help us digest fibre that our own enzymes cannot break down, producing substances that nourish the cells lining the intestine. They train the immune system and compete with harmful microbes. Scientists have also found links between the composition of the microbiome and conditions ranging from obesity to allergies, and even some evidence that gut bacteria may influence mood through the so-called gut-brain axis.

It is important to be cautious, though. Many of these findings come from studies on mice or show correlations rather than cause and effect. The supplement industry has been quick to market probiotic products with bold claims that often go well beyond the evidence.

What does seem clear is that diet matters. A varied diet rich in fibre from vegetables, fruit, whole grains and legumes tends to support a more diverse microbiome, which is generally considered healthier. Fermented foods such as yoghurt, kefir and sauerkraut may also be beneficial.`
  },
  {
    id: 'health-9', cat: 'health', level: 'B2',
    title: 'Antibiotic Resistance',
    body: `The discovery of antibiotics in the twentieth century transformed medicine. Infections that had once been fatal, such as pneumonia or infected wounds, could suddenly be cured within days. Complex surgery, cancer treatment and organ transplants all depend on our ability to prevent and treat bacterial infections.

Today that ability is under threat. Bacteria evolve, and every time antibiotics are used, the bacteria that happen to survive can multiply and pass on their resistance. The more antibiotics are used, especially unnecessarily, the faster resistant strains spread. Health organisations warn that drug-resistant infections already cause a large number of deaths every year and could become one of the leading causes of death worldwide in the coming decades.

Part of the problem lies in how antibiotics are prescribed. They are often requested for colds and flu, which are caused by viruses and cannot be treated with antibiotics at all. In some countries they can be bought without a prescription. Large quantities are also used in farming to make animals grow faster.

Individuals can help by taking antibiotics only when a doctor prescribes them, finishing the course as instructed and never sharing leftover pills. Meanwhile, researchers are searching for new classes of drugs, a slow and expensive process.`
  },
  {
    id: 'health-10', cat: 'health', level: 'B2',
    title: 'Is Coffee Good for You?',
    body: `Few drinks have been the subject of as many contradictory headlines as coffee. One week it is said to protect against disease; the next, it supposedly raises blood pressure and ruins sleep. What does the evidence actually say?

Overall, the picture is fairly reassuring. Large studies following hundreds of thousands of people over many years have generally found that moderate coffee drinkers, typically those who have three to four cups a day, do not have a higher risk of heart disease than non-drinkers. Some studies even associate coffee with a slightly lower risk of type 2 diabetes, liver disease and Parkinson's disease, although such observational research cannot prove that coffee is the cause.

That said, coffee is not for everyone. Caffeine affects people very differently, partly because of genetic variations in how quickly it is processed. Slow metabolisers may feel anxious or have trouble sleeping even after a single cup in the afternoon. Pregnant women are usually advised to limit their caffeine intake.

It is also worth remembering that many popular coffee drinks contain large amounts of sugar, syrup and cream. In that case, any potential benefits of the coffee itself are likely to be outweighed by the extra calories.`
  },
  {
    id: 'health-11', cat: 'health', level: 'C1',
    title: 'The Placebo Effect',
    body: `In clinical trials, patients who receive an inert sugar pill frequently report genuine improvements in their symptoms, sometimes rivalling those observed in patients given the active drug. This phenomenon, known as the placebo effect, has long been treated as a nuisance to be controlled for. Increasingly, however, researchers regard it as a fascinating window onto the interaction between mind and body.

The placebo response appears to be driven largely by expectation and conditioning. When we anticipate relief, the brain can release its own pain-relieving chemicals, and imaging studies have documented measurable changes in neural activity. Contextual factors matter remarkably: placebo injections tend to outperform placebo pills, and expensive-looking tablets may be more effective than cheap ones. Even the warmth and attentiveness of a clinician can amplify the effect.

Its influence is not unlimited. Placebos are most effective for subjective symptoms such as pain, nausea and fatigue, and they cannot shrink tumours or cure infections. Its mirror image, the nocebo effect, is equally real: patients warned about possible side effects are more likely to experience them, which poses a delicate dilemma for doctors obliged to obtain informed consent.

Perhaps the most intriguing finding concerns so-called open-label placebos. In several small studies, patients who were told explicitly that they were taking a pill containing no active ingredient still reported improvement, suggesting that the ritual of treatment itself may carry therapeutic power.`
  },
  {
    id: 'health-12', cat: 'health', level: 'C1',
    title: 'Loneliness as a Public Health Issue',
    body: `Loneliness has traditionally been viewed as a private misfortune rather than a matter for health policy. That perception has shifted markedly in recent years, as a growing body of research has linked persistent social isolation to an elevated risk of cardiovascular disease, depression, cognitive decline and premature death. Some analyses have suggested that the health impact of chronic loneliness is comparable to that of well-established risk factors such as smoking or physical inactivity, though such comparisons remain contested.

Crucially, loneliness is not synonymous with being alone. It denotes the painful gap between the social connections a person has and those they desire. One can feel profoundly lonely in a crowded office or within a marriage, while some people who live alone experience little distress.

Its prevalence is shaped by broader social trends: smaller households, greater geographical mobility, the decline of traditional community institutions and, some argue, the substitution of online interaction for face-to-face contact. Although loneliness is frequently associated with old age, surveys in several countries indicate that young adults report it at comparable or even higher rates.

A number of governments have responded by appointing ministers or developing national strategies on the issue. Interventions range from "social prescribing", whereby doctors refer patients to community activities rather than medication, to urban design that fosters casual encounters. Evaluating which approaches genuinely work, however, remains a significant challenge.`
  },
  {
    id: 'health-13', cat: 'health', level: 'C1',
    title: 'The Promise and Perils of Wearable Health Tech',
    body: `Smartwatches and fitness bands have evolved from glorified pedometers into sophisticated health monitors. Many now track heart rate, blood oxygen levels and sleep stages, and some can record a simple electrocardiogram capable of detecting irregular heart rhythms such as atrial fibrillation, a condition that markedly increases the risk of stroke and often goes unnoticed.

Proponents envisage a shift from reactive to preventive medicine, in which continuous data streams alert users and their doctors to problems long before symptoms appear. There are documented cases in which a watch's warning prompted a user to seek medical attention that may well have saved their life.

The picture is, however, more ambiguous than marketing materials suggest. Consumer devices vary considerably in accuracy, and their algorithms are often validated on populations that may not reflect all users. Moreover, screening healthy people indiscriminately generates false alarms. Each one can trigger anxiety, additional tests and occasionally invasive procedures, consuming healthcare resources without necessarily improving outcomes.

There is also the question of data. Information about a person's heart rate, sleep patterns and menstrual cycle is extraordinarily revealing, yet it frequently falls outside the strict legal protections that govern medical records. Users may unwittingly share it with third parties, including advertisers and insurers. As these devices become ever more capable, the challenge will be to harness their potential without turning every wrist into a source of anxiety and surveillance.`
  },
  {
    id: 'biz-1', cat: 'biz', level: 'A2',
    title: 'My First Job',
    body: `When I was seventeen, I got my first job in a small café near my school. I worked there on Saturdays and Sundays from nine to three.

My boss, Mrs Green, showed me how to make coffee, clean the tables and use the cash register. At first I was very slow, and I often made mistakes with the change. Once I gave a customer ten euros too much. Mrs Green wasn't angry. She said, "Count twice, give once."

I earned eight euros an hour, and the customers sometimes gave me tips. After two months, I had enough money to buy a new phone. I was very proud, because it was my own money.

The job taught me many things: how to talk to people, how to work in a team and how to stay calm when the café is full. I still use these skills today.`
  },
  {
    id: 'biz-2', cat: 'biz', level: 'A2',
    title: 'Saving Money Every Month',
    body: `I always wanted to save money, but at the end of every month my bank account was empty. I didn't understand where my money went.

So I started to write down everything I spent. After one month I looked at the list and was surprised. I spent a lot of money on coffee, taxis and food delivery. These were small things, but together they were almost a quarter of my salary.

I made a simple plan. On the day I get my salary, I move ten percent of it to a savings account. I don't touch this money. Now I make coffee at home, I take the bus more often, and I cook dinner four times a week.

After one year I had enough money for a holiday in Spain. It is not a lot, but it is a good start. Next year I want to save fifteen percent.`
  },
  {
    id: 'biz-3', cat: 'biz', level: 'A2',
    title: 'A Job Interview',
    body: `Yesterday I had a job interview at a travel company. I wanted to make a good impression, so I prepared carefully.

The day before, I read about the company on its website. I also thought about possible questions, like "Why do you want this job?" and "What are your strengths?", and I practised my answers with my sister.

In the morning I put on a clean shirt and a dark jacket. I arrived ten minutes early. Two people interviewed me: a manager and a woman from the HR department. They were friendly and asked about my last job and my English. I answered calmly and asked some questions too, for example, "What does a normal day look like?"

The interview lasted forty minutes. At the end, the manager said, "Thank you. We will call you next week." I'm waiting now and checking my phone every hour!`
  },
  {
    id: 'biz-4', cat: 'biz', level: 'B1',
    title: 'What Is Inflation?',
    body: `Your grandparents probably remember when a loaf of bread or a bus ticket cost a tiny fraction of today's price. The general rise in prices over time is called inflation, and it means that the same amount of money buys less than before.

A small amount of inflation, around two percent a year, is considered normal and even healthy by most central banks. It encourages people and companies to spend and invest rather than keep cash under the mattress. Problems start when inflation becomes high. If prices rise by ten or twenty percent a year, people's savings lose value quickly, and families with low incomes find it hard to pay for food and energy.

Inflation can have different causes. Sometimes demand grows faster than the economy can produce goods. Sometimes the cost of important resources, like oil or gas, rises sharply and pushes up the price of almost everything else.

To fight high inflation, central banks usually raise interest rates. This makes loans more expensive, so people and businesses borrow and spend less, and price growth slows down. The difficult part is doing this without causing a recession.`
  },
  {
    id: 'biz-5', cat: 'biz', level: 'B1',
    title: 'Starting a Small Business',
    body: `Two years ago, Lena left her office job and opened a small shop selling handmade candles. Today she has three employees and sells her products online across the country. She says her success came from a few simple rules.

First, start small. Lena didn't rent a shop immediately. She made candles in her kitchen in the evenings and sold them at weekend markets. This allowed her to test which products people liked and to learn from customers' comments without risking much money.

Second, know your numbers. Many new businesses fail not because the product is bad but because the owners don't control their costs. Lena calculated the exact cost of every candle, including wax, jars, labels, packaging and her own time.

Third, look after your customers. Lena answers every message personally and includes a handwritten thank-you note in each order. Many customers return and recommend her shop to friends.

Finally, be ready for hard work. "In the first year I worked more than ever before," she says. "But it was my work, and that made all the difference."`
  },
  {
    id: 'biz-6', cat: 'biz', level: 'B1',
    title: 'Cash or Card?',
    body: `In many countries, cash is quickly disappearing. People pay for coffee with their phones, transfer money to friends with a few taps and may not touch a banknote for weeks. In some cities, small cafés now display signs that say "card only".

Digital payments have clear advantages. They are fast and convenient, and you don't need to worry about having the right change. Shops don't have to count money at the end of the day or take it to the bank. Every payment is recorded, which makes it easier to track spending and harder to avoid taxes.

However, not everyone is happy about a cashless society. Older people and those without a bank account may find it difficult to pay for basic things. Technical problems, such as a power cut or a bank's system failure, can suddenly make payment impossible. Some people also worry about privacy, because every digital payment leaves information about where they were and what they bought.

For these reasons, several governments have introduced rules requiring shops to continue accepting cash, at least for essential goods.`
  },
  {
    id: 'biz-7', cat: 'biz', level: 'B2',
    title: 'The Four-Day Week',
    body: `In a growing number of companies, employees now work four days a week for the same salary they previously earned in five. What once sounded like a utopian idea has been tested in pilot programmes involving hundreds of organisations in several countries.

The results have been encouraging for supporters. Many participating firms reported that productivity remained stable or even increased, while employees described lower stress, better sleep and more time for family and hobbies. Staff turnover and sick leave tended to fall, which saves employers considerable money on recruitment and training. Most of the companies involved chose to continue with the new schedule after the trial ended.

Achieving this is not simply a matter of closing the office on Fridays. Successful companies redesigned how they work: shorter and fewer meetings, fewer interruptions and clearer priorities. Some employees admitted that the compressed week could feel intense.

Sceptics point out that the trials mostly involved office-based companies that volunteered to participate, so the results may not apply to hospitals, factories or shops, where work cannot easily be compressed. Nevertheless, the experiments have reopened a debate about working time that has been largely dormant since the five-day week became standard a century ago.`
  },
  {
    id: 'biz-8', cat: 'biz', level: 'B2',
    title: 'Why Do Prices End in 99?',
    body: `Walk into almost any shop and you will see prices such as 9.99, 49.90 or 1,999. This practice, known as charm pricing, is so common that we barely notice it. Yet retailers use it for a reason: it works.

The explanation lies in how we read numbers. We process them from left to right, and the first digit makes the strongest impression. A product priced at 2.99 therefore feels closer to two than to three, even though the difference from 3.00 is just one cent. Several experiments have found that prices ending in 9 can increase sales compared with slightly lower round prices.

Interestingly, luxury brands often do the opposite. Round numbers such as 200 or 1,000 suggest quality and confidence, while a price ending in 99 can make a product seem cheap or discounted. Restaurants aiming for an elegant image sometimes remove currency symbols from their menus altogether, because research suggests that symbols remind customers of the pain of paying.

Charm pricing is only one of many psychological techniques used in retail. Others include placing an extremely expensive item next to the one the shop really wants to sell, so that the latter looks reasonable by comparison, a strategy known as anchoring.`
  },
  {
    id: 'biz-9', cat: 'biz', level: 'B2',
    title: 'The Gig Economy',
    body: `Delivering food on a bicycle, driving passengers through a smartphone app or completing small online tasks for a few dollars each: millions of people now earn some or all of their income through what is known as the gig economy. Instead of a permanent job with a fixed salary, gig workers take on individual tasks, or gigs, often arranged and paid through digital platforms.

For some, this arrangement offers welcome flexibility. Students, parents and people with other jobs can choose when and how much they work. Platforms argue that they create opportunities for people who might otherwise struggle to find employment.

For others, the reality is less attractive. Because gig workers are usually classified as self-employed, they often have no right to a minimum wage, paid holidays, sick pay or pension contributions. Their income can vary dramatically from week to week, and the algorithms that assign jobs and ratings may feel opaque and unfair.

This tension has led to court cases and new legislation in several countries. Some courts have ruled that drivers or couriers should be treated as employees or as an intermediate category with certain rights. Platforms warn that such changes will raise prices and reduce flexibility, and the debate is far from over.`
  },
  {
    id: 'biz-10', cat: 'biz', level: 'C1',
    title: 'Behavioural Economics and the Myth of the Rational Consumer',
    body: `Classical economic theory has long been built upon a convenient abstraction: the rational agent who weighs costs and benefits, possesses complete information and consistently acts in their own best interest. Behavioural economics, which draws heavily on psychology, has spent several decades documenting the many ways in which real human beings deviate from this model.

Among its best-known findings is loss aversion, the tendency for losses to loom larger than equivalent gains, so that losing a hundred euros causes more distress than winning a hundred euros brings pleasure. Related is the endowment effect, whereby people value an object more highly simply because they own it. Present bias, meanwhile, helps explain why so many people fail to save adequately for retirement despite fully intending to: the rewards of saving lie in a distant future, while the sacrifice is felt immediately.

These insights have had considerable practical influence. Governments have established units dedicated to applying them to policy, most famously through the use of default options. When employees are automatically enrolled in a pension scheme and must actively opt out, participation rates rise dramatically compared with schemes requiring them to opt in.

Such "nudges" are not without critics. Some regard them as paternalistic manipulation, however benign the intent; others question whether their effects are as large and durable as early studies suggested, particularly in light of difficulties in replicating some of the field's celebrated experiments.`
  },
  {
    id: 'biz-11', cat: 'biz', level: 'C1',
    title: 'The Attention Economy',
    body: `In an age of information abundance, the scarce resource is not information but the attention required to consume it. This observation, made by economists decades before the advent of smartphones, has become the organising principle of much of the digital economy. Many of the world's most valuable companies offer their core services free of charge and generate revenue by capturing users' attention and selling access to it to advertisers.

This business model creates powerful incentives. Platforms are designed to maximise engagement, measured in time spent, clicks and interactions, and their algorithms learn to prioritise whatever content keeps users scrolling. Features such as infinite feeds, autoplaying videos and intermittent notifications borrow, critics argue, from the techniques used in slot machines, where unpredictable rewards prove especially compelling.

The consequences extend beyond individual distraction. Content that provokes strong emotions, particularly outrage, tends to spread more widely, which some researchers link to political polarisation and the circulation of misinformation. Publishers, in turn, may feel pressure to tailor journalism to the demands of the algorithm.

Responses have ranged from regulatory proposals that would restrict manipulative design, especially for children, to subscription models that free platforms from dependence on advertising. Individual users, for their part, increasingly turn to "digital minimalism", deliberately curating their technology use. Whether such measures can counterbalance the commercial forces at play remains uncertain.`
  },
  {
    id: 'biz-12', cat: 'biz', level: 'C1',
    title: 'Why Startups Fail',
    body: `Popular culture celebrates the founders whose ventures grew from a garage into global corporations. Far less attention is paid to the overwhelming majority of startups that never reach that point. Estimates vary depending on definitions, but it is commonly accepted that most venture-backed companies fail to return their investors' capital, and many disappear entirely within a few years.

Post-mortem analyses compiled by investors and founders point to recurring patterns. The most frequently cited cause is the absence of genuine market demand: teams invest years building sophisticated products that solve problems customers do not actually have, or not acutely enough to pay for a solution. Running out of cash is another prominent factor, although this is often a symptom rather than a root cause. Disagreements between co-founders, poorly timed expansion and being outcompeted by better-funded rivals complete the list.

This has given rise to methodologies emphasising experimentation over grand planning. Founders are encouraged to release a minimal version of their product early, gather evidence about customer behaviour and be prepared to change direction, or "pivot", when the data contradict their assumptions.

Some observers argue that a high failure rate is not a flaw but a feature of a healthy innovation ecosystem. Investors expect most bets to fail and rely on a few extraordinary successes to compensate. For individual founders, though, failure carries real personal and financial costs, and the rhetoric of "failing fast" can obscure them.`
  },
  {
    id: 'sci-1', cat: 'sci', level: 'A2',
    title: 'Why Do Cats Sleep So Much?',
    body: `My cat, Mila, sleeps on the sofa, on my bed, on my clothes and sometimes in a cardboard box. I think she sleeps more than she is awake. And I'm right: most cats sleep between twelve and sixteen hours a day.

Why? Cats are hunters. In the wild, they need a lot of energy to run fast and catch mice and birds. Sleeping helps them save this energy for hunting.

Cats are also most active early in the morning and in the evening, when their food is active too. That is why Mila often runs around the flat at five o'clock in the morning and wakes me up.

But a cat is not always in deep sleep. Often it is only resting, and its ears still move when it hears a sound. If you open a bag of cat food in the kitchen, even a "sleeping" cat arrives very quickly!`
  },
  {
    id: 'sci-2', cat: 'sci', level: 'A2',
    title: 'The Moon',
    body: `The Moon is our closest neighbour in space. It is about 384,000 kilometres from the Earth. If you could drive there by car, the trip would take about six months.

The Moon doesn't make its own light. We see it because the Sun shines on it. As the Moon travels around the Earth, we see different parts of it in sunlight. That is why it changes shape: from a thin line to a full circle and back again. This takes about twenty-nine days.

There is no air and no water to drink on the Moon, and the temperature changes a lot: it is very hot in the day and very cold at night.

In 1969, two American astronauts walked on the Moon for the first time. Their footprints are still there, because there is no wind to blow them away. Today, several countries are planning new trips to the Moon.`
  },
  {
    id: 'sci-3', cat: 'sci', level: 'A2',
    title: 'Bees Are Important',
    body: `Bees are small, but they are very important for people. When a bee visits a flower to drink its sweet juice, called nectar, it carries pollen from one flower to another. This helps plants make fruit and seeds.

Many of the foods we eat need bees and other insects: apples, strawberries, cherries, tomatoes, almonds and many more. Without bees, our supermarkets would have much less fruit and vegetables.

Unfortunately, in many countries there are fewer bees than before. There are several reasons: chemicals used on farms, illnesses and the loss of wild flowers.

Everyone can help bees. If you have a garden or a balcony, grow flowers like lavender or sunflowers. Don't use chemicals against insects. You can even build a small "bee hotel" from wood and bamboo. And buy honey from local beekeepers.`
  },
  {
    id: 'sci-4', cat: 'sci', level: 'B1',
    title: 'Why Is the Sky Blue?',
    body: `It is one of the first scientific questions many children ask, and many adults cannot answer it. Why is the sky blue and not white, like the light of the Sun?

Sunlight looks white, but it is actually a mixture of all the colours of the rainbow. Each colour has a different wavelength: red light has long waves, while blue and violet light have short waves.

When sunlight enters the atmosphere, it hits tiny molecules of gas, mainly nitrogen and oxygen. These molecules scatter short waves much more strongly than long ones. So blue light is bounced around in all directions across the sky, and whichever way we look, some of it reaches our eyes.

But violet light has even shorter waves. Why isn't the sky violet? Partly because the Sun produces less violet light, and partly because our eyes are more sensitive to blue.

The same process explains red sunsets. In the evening, sunlight passes through much more air before it reaches us. Most of the blue is scattered away on the journey, leaving the warm reds and oranges.`
  },
  {
    id: 'sci-5', cat: 'sci', level: 'B1',
    title: 'The Clever Octopus',
    body: `If you were asked to name an intelligent animal, you would probably think of a dolphin, a chimpanzee or perhaps a crow. Few people would mention the octopus. Yet scientists who study these sea creatures are regularly amazed by what they can do.

Octopuses can open jars to reach the food inside, find their way through mazes and remember solutions to problems. In aquariums, some have escaped from their tanks at night, visited neighbouring tanks to eat fish and then returned home before morning. Some octopuses carry coconut shells along the sea floor and use them as portable shelters.

Their intelligence is unusual because their brain is organised very differently from ours. About two thirds of an octopus's neurons are not in its head but in its eight arms. Each arm can taste, touch and react on its own, almost as if it had a mind of its own.

Octopuses are also masters of disguise. In less than a second, they can change the colour and texture of their skin to match rocks, sand or coral.`
  },
  {
    id: 'sci-6', cat: 'sci', level: 'B1',
    title: 'Volcanoes',
    body: `Deep under our feet, the Earth is extremely hot. In some places, rock melts and becomes magma. Because magma is lighter than the solid rock around it, it slowly rises towards the surface. When it finally escapes through an opening in the Earth's crust, we call it a volcanic eruption, and the magma becomes lava.

Not all volcanoes behave in the same way. Some, like those in Hawaii, produce rivers of runny lava that flow slowly and rarely kill people. Others explode violently, throwing out clouds of ash and gas that can travel high into the atmosphere. Large eruptions can even cool the climate of the whole planet for a year or two.

Today, scientists watch active volcanoes carefully. They measure small earthquakes, changes in the shape of the ground and the gases coming out of the volcano. These signs can warn that an eruption may be coming, giving people time to leave.

Despite the danger, millions of people live near volcanoes. Volcanic soil is very rich, which makes it excellent for farming.`
  },
  {
    id: 'sci-7', cat: 'sci', level: 'B2',
    title: 'The Secret Life of Trees',
    body: `A forest may look like a collection of individual trees competing for light, water and nutrients. Research over the past few decades suggests that the reality is more complex and, in some ways, more cooperative.

Beneath the soil, the roots of many trees are connected to vast networks of fungal threads called mycorrhizae. The relationship is mutually beneficial: the fungi help trees absorb water and minerals, and in return the trees provide them with sugars produced by photosynthesis. Some experiments have suggested that carbon and other substances can travel between trees through these networks, a phenomenon popularly described as the "wood wide web".

Trees also communicate in other ways. When attacked by insects, some species release chemical signals into the air that appear to prompt neighbouring trees to produce defensive compounds.

It is worth noting that some of the more dramatic claims, for example that "mother trees" deliberately nurture their offspring, have been challenged by other scientists, who argue that the evidence is limited and sometimes overinterpreted. What is not in dispute is that forests are deeply interconnected systems, and that removing their oldest trees or disturbing the soil can have consequences far beyond a single trunk.`
  },
  {
    id: 'sci-8', cat: 'sci', level: 'B2',
    title: 'Coral Reefs in Hot Water',
    body: `Coral reefs cover a tiny fraction of the ocean floor, yet they are home to roughly a quarter of all marine species. They protect coastlines from storms, support fisheries that feed hundreds of millions of people and attract tourists from around the world.

A reef is built by tiny animals called coral polyps, which live in partnership with microscopic algae. The algae live inside the coral's tissue, produce food through photosynthesis and give corals their brilliant colours. When the water becomes too warm for too long, however, this partnership breaks down. The stressed corals expel the algae and turn white, a process known as bleaching. Bleached corals are not yet dead, but if high temperatures continue, many of them starve.

As ocean temperatures have risen, mass bleaching events have become more frequent and more severe, affecting reefs in every major ocean. Scientists warn that most of the world's reefs could suffer serious decline this century unless global warming is limited.

Researchers are exploring ways to help, from breeding heat-tolerant corals to growing fragments in underwater nurseries and replanting them. These projects are valuable, but scientists stress that they can only buy time; reducing emissions remains essential.`
  },
  {
    id: 'sci-9', cat: 'sci', level: 'B2',
    title: 'Why We Dream',
    body: `Every night, most of us spend around two hours dreaming, mainly during a stage of sleep called REM, which stands for rapid eye movement. During this stage, the brain is almost as active as when we are awake, while the muscles of the body are temporarily paralysed, which prevents us from acting out our dreams.

Why we dream remains one of the great open questions in science. One influential theory suggests that dreams help process emotions. By replaying emotional experiences in a safe environment, the brain may reduce their intensity, which could explain why things often seem less upsetting "after sleeping on it".

Another theory links dreaming to memory. Studies show that people who learn a new task and then sleep perform better the next day, and that the brain appears to replay recent experiences during sleep, strengthening some memories and discarding others.

A third view proposes that dreams are a kind of rehearsal, allowing us to practise responses to threatening situations. This could explain why so many dreams involve being chased or failing an exam.

These theories are not necessarily mutually exclusive. Dreams may serve several functions, or they may simply be a side effect of a brain busy with its nightly maintenance.`
  },
  {
    id: 'sci-10', cat: 'sci', level: 'C1',
    title: 'The Search for Life Beyond Earth',
    body: `For most of human history, the question of whether we are alone in the universe belonged to philosophy and speculation. Today it is a legitimate scientific enterprise, pursued with telescopes, spacecraft and laboratory experiments. Thousands of planets have now been detected orbiting other stars, and statistical estimates suggest that rocky worlds within their star's habitable zone, where liquid water could exist on the surface, are far from rare.

Closer to home, attention has shifted from Mars, where any life would probably be microbial and possibly extinct, to the icy moons of the outer solar system. Beneath their frozen crusts, moons such as Europa and Enceladus are thought to harbour vast oceans of liquid water, kept warm by tidal forces. Plumes of water vapour erupting from Enceladus have been found to contain organic molecules, and dedicated missions aim to investigate these environments in greater detail.

For distant exoplanets, the most promising strategy involves analysing the light that passes through their atmospheres to identify so-called biosignatures, gases whose presence would be difficult to explain without biology. The challenge is that virtually every candidate biosignature could, under some circumstances, also be produced by geological or chemical processes, making any claim of discovery fraught with ambiguity.

Scientists therefore stress that the detection of extraterrestrial life is unlikely to arrive as a single dramatic announcement. It is more likely to emerge gradually, as converging lines of evidence render alternative explanations increasingly implausible.`
  },
  {
    id: 'sci-11', cat: 'sci', level: 'C1',
    title: 'The Replication Crisis',
    body: `Science is often portrayed as a steady accumulation of reliable knowledge. Over the past fifteen years or so, however, researchers in several disciplines have confronted an uncomfortable realisation: a substantial proportion of published findings cannot be reproduced when other scientists repeat the experiments. Large-scale replication projects in psychology, for example, found that only around half of the studies examined yielded similar results the second time, and comparable concerns have surfaced in fields such as medicine and economics.

The causes are largely structural rather than a matter of deliberate fraud. Academic careers depend on publishing, and journals have historically favoured novel, positive and striking results over null findings or replications. This creates incentives, often unconscious, to analyse data in multiple ways until a statistically significant result emerges, a practice known as p-hacking. Small sample sizes further increase the likelihood that impressive effects are merely statistical flukes.

The scientific community has responded with a range of reforms. Pre-registration requires researchers to specify their hypotheses and analysis plans before collecting data, limiting the scope for post hoc adjustments. Some journals now accept papers on the basis of their methodology before results are known. Sharing data and code openly allows others to scrutinise and verify findings.

Paradoxically, the crisis can be read as evidence of science functioning as intended. The mechanisms of self-correction, though slower and more painful than many would wish, ultimately exposed the problem.`
  },
  {
    id: 'sci-12', cat: 'sci', level: 'C1',
    title: 'Rewilding',
    body: `Conventional conservation has typically focused on protecting particular species or preserving landscapes in a specific, carefully managed state. Rewilding proposes a different philosophy: rather than micromanaging nature, it seeks to restore natural processes and then, to a considerable degree, let ecosystems find their own way.

A central idea is the reintroduction of keystone species, animals whose influence on their environment is disproportionate to their numbers. The return of wolves to a famous national park in North America is frequently cited as an example. By altering the behaviour of grazing deer, the wolves are said to have allowed riverside vegetation to recover, with cascading benefits for birds, beavers and even the shape of the rivers themselves. Ecologists continue to debate how strong these effects really were, but the case captured public imagination. In Europe, beavers, bison and wild horses have been reintroduced to various sites, often with striking results for wetlands and grasslands.

Rewilding is not without controversy. Farmers may fear for their livestock when predators return, and some rural communities perceive the movement as an imposition by urban elites with little stake in the consequences. There are also scientific questions about which historical baseline should serve as the goal, given that landscapes have been shaped by humans for millennia.

Proponents increasingly emphasise approaches developed in partnership with local communities, including compensation schemes and nature-based tourism that can provide alternative sources of income.`
  },
  {
    id: 'home-14', cat: 'home', level: 'A2',
    title: 'Moving to a New Flat',
    body: `Last month I moved to a new flat. It is smaller than my old one, but it is closer to my work and it has a big kitchen.

Moving was hard work. I put all my things in forty boxes. My friends helped me carry them down the stairs and into a van. My old flat was on the fifth floor, and there was no lift!

The new flat is on the first floor. We carried the boxes inside in only one hour. Then we ordered pizza and sat on the floor, because I didn't have a table yet.

It took me two weeks to open all the boxes. I found things I forgot I had: old letters, photos and a guitar with no strings. Now everything has its place, and I love my new home. Next week I want to invite my new neighbours for tea.`
  },
  {
    id: 'home-15', cat: 'home', level: 'A2',
    title: 'A Birthday Party for Grandma',
    body: `Last Sunday my grandmother was eighty years old. The whole family decided to have a surprise party for her.

My mother cooked her famous chicken soup, my aunt made a big chocolate cake, and my brother and I decorated the living room with balloons and flowers. We also made a photo album with old pictures of Grandma when she was young.

At two o'clock my uncle brought Grandma to our house. She thought it was a normal family lunch. When she opened the door, everyone shouted, "Happy birthday!" She was so surprised that she laughed and cried at the same time.

We ate, talked and sang songs all afternoon. Grandma looked at the photo album for a long time and told us funny stories about every picture. In the evening she said, "This is the best birthday of my life." We all felt very happy.`
  },
  {
    id: 'home-16', cat: 'home', level: 'A2',
    title: 'My Neighbour\u2019s Garden',
    body: `My neighbour, Mr Novak, is seventy-two years old, and he has the most beautiful garden in our street. Every morning he is outside with his watering can.

In spring he plants tomatoes, cucumbers and potatoes. In summer his garden is full of roses and sunflowers. In autumn he collects apples from his old tree and gives bags of them to everyone in the street.

Last year I asked him, "How do you do it?" He smiled and said, "It's easy. A little work every day." Then he gave me some small tomato plants for my balcony.

I didn't know anything about plants, but Mr Novak helped me. He showed me how much water they need and when to give them food. In August I picked my first red tomatoes. They were small, but they were the best tomatoes I have ever eaten.`
  },
  {
    id: 'home-17', cat: 'home', level: 'B1',
    title: 'Living With Flatmates',
    body: `Sharing a flat is a common way for students and young professionals to save money. It can also be a great way to make friends. However, living with other people can quickly lead to arguments if nobody discusses the rules.

The most common problems are surprisingly small: dirty dishes left in the sink, food that disappears from the fridge, loud music late at night and guests who stay too long. Each problem on its own seems minor, but together they can create a tense atmosphere.

Experienced flatmates recommend agreeing on a few basic rules from the start. A cleaning schedule on the fridge, for example, makes it clear who is responsible for the bathroom and the kitchen each week. Some flats share the cost of basic items like toilet paper and washing-up liquid through a simple app.

Most importantly, talk about problems early and calmly. A friendly conversation over a cup of tea works much better than a passive-aggressive note on the fridge.`
  },
  {
    id: 'home-18', cat: 'home', level: 'B1',
    title: 'Adopting a Dog',
    body: `When my family decided to get a dog, my parents insisted that we should adopt one from an animal shelter instead of buying a puppy. At first I was disappointed, because I wanted a tiny, fluffy puppy. Now I think it was the best decision we ever made.

At the shelter, the staff asked us lots of questions about our home, our working hours and our experience with animals. They wanted to find the right dog for us, not just any dog. Eventually they introduced us to Max, a three-year-old mixed breed who had been abandoned by his previous owners.

The first weeks were not easy. Max was nervous, barked at strangers and chewed one of my father's shoes. We took him to a training class, where we learned that most of his problems came from fear, not bad behaviour.

Today Max is calm, friendly and completely part of the family. Adult dogs from shelters are often already house-trained, and their personality is easier to predict than a puppy's.`
  },
  {
    id: 'home-19', cat: 'home', level: 'B1',
    title: 'The Joy of Second-Hand Shopping',
    body: `A few years ago, buying second-hand clothes was something many people did only when they had no money. Today, charity shops, flea markets and resale apps are popular with all kinds of shoppers, including those who could easily afford new clothes.

There are several reasons for this change. The first is price: a good-quality wool coat that costs hundreds of euros in a shop can be found second-hand for a fraction of that amount. The second is the environment. The fashion industry produces huge amounts of waste and uses large quantities of water and energy. Every second-hand item we buy means one less new item needs to be produced.

Many people also enjoy the hunt itself. Unlike in big shops, where everyone buys the same things, in a second-hand shop you never know what you will find: a vintage jacket, an unusual lamp or a rare book.

The main disadvantage is time. Finding the right size and style can take several visits, so patience is essential.`
  },
  {
    id: 'home-20', cat: 'home', level: 'B1',
    title: 'Why Do We Celebrate the New Year?',
    body: `In most parts of the world, people celebrate the arrival of the New Year with fireworks, special food and parties that last until the early morning. But the date and the traditions vary a great deal from culture to culture.

In many countries, the celebration takes place on the night of the thirty-first of December. In others, the New Year is based on the moon and falls on a different date each year, often in January or February. Some cultures celebrate it in spring, when nature comes back to life.

Traditions are also very different. In Spain, people eat twelve grapes at midnight, one for each stroke of the clock, to bring good luck for every month. In some countries people wear red or new clothes, while in others they clean the whole house to sweep away bad luck.

What these celebrations have in common is the idea of a fresh start. Many people make resolutions, such as doing more sport or learning a language. Unfortunately, research shows that most of them are forgotten by February.`
  },
  {
    id: 'home-21', cat: 'home', level: 'B2',
    title: 'The Psychology of Habits',
    body: `Around forty percent of our daily actions, according to some estimates, are performed not because of conscious decisions but out of habit. We brush our teeth, take the same route to work and check our phones without really thinking about it. Understanding how habits form can help us build better ones and break those we would rather lose.

Researchers often describe habits as a loop with three elements: a cue, a routine and a reward. The cue might be a time of day, a place or an emotion; the routine is the behaviour itself; and the reward is the pleasant feeling that makes the brain want to repeat it. Feeling bored at work (cue) leads to scrolling through social media (routine), which brings a brief sense of distraction (reward).

To change a habit, it is usually more effective to replace the routine than to rely on willpower. If you keep the same cue and reward but change the action in between, for instance by taking a short walk instead of scrolling, the new behaviour has a better chance of sticking.

Patience is essential. One frequently cited study found that forming a new habit took on average more than two months, with large differences between individuals.`
  },
  {
    id: 'home-22', cat: 'home', level: 'B2',
    title: 'Why Couples Argue About Money',
    body: `Surveys regularly identify money as one of the most common sources of conflict between couples, often ahead of household chores or relatives. Interestingly, these arguments are rarely about the numbers themselves. Instead, they tend to reflect deeper differences in values, upbringing and expectations.

One partner may have grown up in a family where money was always short and saving was a matter of survival. For them, an unexpected purchase can feel threatening. The other may associate money with freedom and enjoyment, and see constant budgeting as a joyless restriction. Neither attitude is wrong, but without discussion, each partner may interpret the other's behaviour as irresponsible or controlling.

Financial advisers suggest that couples talk about money early and regularly, ideally before problems arise. Questions worth discussing include how expenses should be shared, how much each person can spend without consulting the other and what their long-term goals are.

Many couples find a hybrid system works best: a joint account for shared costs such as rent and groceries, and separate accounts that give each partner some independence.`
  },
  {
    id: 'home-23', cat: 'home', level: 'B2',
    title: 'The Return of Board Games',
    body: `In an era dominated by smartphones and streaming services, one might expect board games to be fading into obscurity. In fact, the opposite has happened. The board game industry has grown considerably over the past two decades, with thousands of new titles released every year and board game cafés opening in cities across the world.

Part of the appeal lies precisely in the contrast with digital entertainment. Sitting around a table with friends, rolling dice and negotiating face to face offers a type of social interaction that online games struggle to replicate. Many players describe it as a welcome break from screens.

The games themselves have also changed. Modern designs often move away from pure luck and player elimination, which can leave some participants bored for most of the evening. Instead, many emphasise strategy, cooperation and short playing times. In cooperative games, players work together against the game itself, which makes them particularly popular with families.

Crowdfunding platforms have played an important role, allowing small independent designers to finance the production of their games and build a community of enthusiastic supporters before the first copy is printed.`
  },
  {
    id: 'home-24', cat: 'home', level: 'C1',
    title: 'The Myth of Multitasking',
    body: `Few skills are more frequently listed on CVs, or more widely admired, than the ability to multitask. Answering emails during a meeting, listening to a podcast while writing a report or texting while walking have become such ordinary features of modern life that many people consider themselves adept at juggling several activities at once. Cognitive science, however, paints a rather less flattering picture.

For tasks that demand conscious attention, the brain does not genuinely perform them in parallel. Rather, it switches rapidly between them, and each switch carries a cost: time is lost as the mind reorients itself, and errors become more likely. Studies have found that people who habitually engage in heavy media multitasking tend to perform worse on tests of attention and are more easily distracted by irrelevant information, although the direction of causality remains debated.

The exception concerns tasks that have become automatic. An experienced driver can hold a conversation on an empty motorway, because driving under those conditions requires little conscious effort. As soon as the situation becomes demanding, though, performance in at least one of the tasks deteriorates sharply.

The practical implication is that deep, concentrated work benefits from deliberately protected time. Techniques such as batching emails into specific periods or disabling notifications may appear modest, but they can substantially improve both productivity and the quality of thought.`
  },
  {
    id: 'home-25', cat: 'home', level: 'C1',
    title: 'The Ethics of Pet Ownership',
    body: `In many households, pets have acquired a status close to that of family members. Spending on premium food, veterinary care, insurance and accessories has grown substantially, and it is no longer unusual for dogs to have their own birthday parties. Yet this intense affection coexists with practices that, on closer inspection, raise awkward ethical questions.

Selective breeding is perhaps the most prominent example. Some popular breeds have been bred for exaggerated physical features, such as flattened faces or extremely short legs, that are associated with chronic health problems, including breathing difficulties and spinal disorders. Veterinary organisations in several countries have urged prospective owners to avoid such breeds, and a few jurisdictions have begun to restrict their breeding.

Exotic pets present different dilemmas. Reptiles, parrots and other wild species often have complex needs that are difficult to meet in a domestic environment, and the trade can contribute to the depletion of wild populations. Even conventional pets may suffer when kept in conditions that ignore their nature, such as a highly social animal left alone for most of the day.

None of this suggests that keeping animals is inherently wrong. It does, however, imply that responsible ownership begins well before an animal arrives, with an honest assessment of whether one's lifestyle can genuinely accommodate its needs for the whole of its life.`
  },
  {
    id: 'home-26', cat: 'home', level: 'C1',
    title: 'Nostalgia: A Bittersweet Emotion',
    body: `For centuries, nostalgia was regarded as a malady. The term was coined in the seventeenth century by a Swiss physician to describe the debilitating homesickness suffered by soldiers serving far from home, and for a long time it was associated with melancholy and even depression. Contemporary psychology, however, has largely rehabilitated this complex emotion.

Research conducted over the past two decades suggests that nostalgia is a predominantly positive experience, albeit tinged with a sense of loss. Recalling cherished memories, typically involving close relationships and significant life events, tends to boost mood, strengthen feelings of social connectedness and lend a sense of continuity and meaning to one's life. Notably, people are more likely to engage in nostalgic reflection when they feel lonely, anxious or uncertain, which implies that it may serve as a psychological resource for coping with adversity.

Nostalgia is also a powerful commercial and political force. Advertisers routinely evoke the aesthetics of past decades to create an emotional bond with consumers, and the entertainment industry relies heavily on remakes and sequels of beloved franchises. In politics, appeals to a supposedly better past can be potent, though critics caution that they frequently idealise periods that were far from golden for many people.

The challenge, it seems, lies in drawing comfort from the past without allowing an idealised version of it to diminish the present.`
  },
  {
    id: 'it-14', cat: 'it', level: 'A2',
    title: 'My First Website',
    body: `Last winter I decided to make my own website. I wanted to show my photos of birds. I didn't know anything about websites, so I watched some videos for beginners.

First, I learned a little HTML. It is the language that tells the browser what is on the page: titles, text and pictures. Then I learned some CSS. CSS makes the page beautiful: it changes the colours, the fonts and the position of things.

My first page was very simple. It had a big title, "Birds of My City", and ten photos. The colours were terrible, bright green and orange! My daughter laughed and helped me choose better ones.

Now my website has fifty photos and a short text about every bird. I put it on the internet for free. Last week a man from Canada wrote to me. He liked my photos of owls. I was so happy!`
  },
  {
    id: 'it-15', cat: 'it', level: 'A2',
    title: 'Backing Up Your Photos',
    body: `Last year my friend Maria lost her phone on a train. She was sad about the phone, but she was much sadder about her photos. Three years of pictures of her children were on it, and she didn't have a copy.

A copy of your files is called a backup. It is very easy to make one, but many people forget.

There are two simple ways. The first way is the cloud. You can turn on automatic backup on your phone, and your photos go to the internet every night. The second way is an external hard drive. Once a month, you connect your phone or computer to the drive and copy your files.

The best idea is to use both ways. Then, if one copy is lost, you still have the other. Do it today, not tomorrow. Maria does it every week now.`
  },
  {
    id: 'it-16', cat: 'it', level: 'A2',
    title: 'Video Calls With Grandpa',
    body: `My grandfather is eighty-one and lives in a small village far from the city. Last year I gave him a tablet, so we can have video calls.

At first it was difficult. He didn't know how to answer a call, and he always held the tablet too close to his face. We only saw his nose! Sometimes he forgot to turn on the sound.

I wrote simple instructions on a big piece of paper: "1. Press the green button. 2. Hold the tablet far from your face. 3. Smile!" He put the paper next to his chair.

Now we talk every Sunday. He shows me his garden and his chickens, and I show him my new flat. Last month he even learned to send photos. Yesterday he sent me a picture of a very big pumpkin with the message: "Look what I grew!"`
  },
  {
    id: 'it-17', cat: 'it', level: 'B1',
    title: 'What Does a Tester Do?',
    body: `Many people think that working in IT means writing code all day. In fact, software teams include many different roles, and one of the most important is the software tester, also called a quality assurance or QA engineer.

A tester's job is to find problems before customers do. They check that new features work as expected, but they also try to break the program in creative ways. What happens if a user enters a very long name, clicks the same button ten times or loses the internet connection in the middle of a payment?

When testers find a bug, they write a report that describes the steps needed to reproduce it, what they expected to happen and what actually happened. A clear report saves developers a lot of time.

Testers also write automated tests: small programs that check the main functions of an application every time the code changes. This allows the team to release new versions quickly without breaking old features.

Good testers are curious, patient and pay attention to detail. Many people start their IT career in testing and later move into development or management.`
  },
  {
    id: 'it-18', cat: 'it', level: 'B1',
    title: 'Why Software Updates Matter',
    body: `"A new update is available." Many people see this message and press "Remind me later" again and again. Updates can feel annoying, especially when they take a long time or change the way a familiar app looks. However, ignoring them can be risky.

The most important reason to update is security. Software often contains mistakes that criminals can use to get into your device, steal your data or install harmful programs. When developers discover such a weakness, they release an update that fixes it. Unfortunately, once the problem becomes public, attackers also know about it and target users who have not updated yet.

Updates also fix bugs that make programs crash or run slowly, and they sometimes add useful new features.

The easiest solution is to turn on automatic updates for your operating system, browser and apps. If you are worried about an update causing problems, wait a few days and read what other users say, but do not wait for months. And remember that very old devices may no longer receive updates at all, which is a good reason to replace them.`
  },
  {
    id: 'it-19', cat: 'it', level: 'B1',
    title: 'Agile in Plain English',
    body: `If you work in an IT company, you will probably hear the word "agile" many times a day. But what does it actually mean?

In the past, software was often built like a bridge. A team spent months writing a detailed plan, then months building the whole product, and only at the end showed it to the customer. Too often, the customer said, "This isn't what we need," and much of the work was wasted.

Agile is a different approach. The team works in short cycles, often two weeks long, called sprints. At the end of each sprint, they show a small working part of the product to users and collect feedback. Then they adjust their plans for the next sprint.

Agile teams usually have short daily meetings, called stand-ups, where everyone shares progress and problems. They also hold regular retrospectives to discuss what went well and what could be improved.

The main idea is simple: it is better to learn and change direction early than to follow a perfect plan to the wrong destination.`
  },
  {
    id: 'it-20', cat: 'it', level: 'B2',
    title: 'How Search Engines Work',
    body: `Typing a question into a search engine and receiving relevant results in a fraction of a second feels effortless. Behind this simple experience lies one of the most complex systems ever built.

The process begins with crawling. Automated programs, known as crawlers or spiders, constantly travel across the web, following links from page to page and downloading their content. The information they collect is then processed and stored in a giant index, which works a bit like the index at the back of a book: for every word, it records which pages contain it and where.

When you enter a query, the search engine does not search the live web. Instead, it consults its index and identifies millions of potentially relevant pages. The real challenge is ranking them. Hundreds of factors are taken into account, including how well the content matches the meaning of the query, how many other reputable sites link to the page, how recent it is and how fast it loads on a phone.

Increasingly, search engines also try to answer questions directly, displaying summaries at the top of the results. This is convenient for users but has worried publishers, who fear that fewer people will click through to their websites.`
  },
  {
    id: 'it-21', cat: 'it', level: 'B2',
    title: 'Ransomware: Digital Kidnapping',
    body: `Imagine arriving at work to find that every computer in the building displays the same message: your files have been encrypted, and you must pay a large sum in cryptocurrency to get them back. This is a ransomware attack, and it has become one of the most damaging forms of cybercrime.

Ransomware usually enters an organisation through a phishing email, a stolen password or an unpatched security weakness. Once inside, the attackers often spend days or weeks exploring the network quietly, identifying valuable data and disabling backups before they launch the encryption. Increasingly, they also steal sensitive information and threaten to publish it, adding pressure on victims to pay.

The consequences can be severe. Hospitals have been forced to postpone operations, factories have stopped production and city governments have been unable to provide basic services for weeks.

Experts generally advise against paying, because payment funds further crime and offers no guarantee that data will be restored. The best defence is preparation: regular backups stored offline, prompt installation of security updates, multi-factor authentication and staff training. Organisations should also rehearse their response in advance, so that everyone knows what to do if the worst happens.`
  },
  {
    id: 'it-22', cat: 'it', level: 'B2',
    title: 'Programming With an AI Assistant',
    body: `Only a few years ago, the idea of describing a task in plain language and having a computer write the code seemed like science fiction. Today, AI coding assistants are a routine part of many developers' work. They suggest the next lines of code, explain unfamiliar functions, write tests and can even build simple applications from a short description.

Many developers report that these tools save them considerable time, especially on repetitive tasks and when working with technologies they know less well. Beginners, in particular, can use them as patient tutors who answer questions at any hour.

However, experienced engineers warn against blind trust. AI assistants can produce code that looks convincing but contains subtle bugs or security vulnerabilities, and they sometimes refer to functions that do not exist. Because the output appears so fluent, it can be tempting to accept it without careful review.

There are also broader debates. Some worry that junior developers who rely heavily on AI may never develop a deep understanding of the fundamentals. Others argue that the nature of programming is simply shifting, from typing code towards defining problems clearly, reviewing solutions and making architectural decisions, skills that remain distinctly human, at least for now.`
  },
  {
    id: 'it-23', cat: 'it', level: 'C1',
    title: 'The Fragility of Software Supply Chains',
    body: `Modern applications are rarely written from scratch. A typical web project may depend, directly or indirectly, on hundreds or even thousands of third-party packages, each maintained by different individuals or organisations. This modularity has dramatically accelerated development, but it has also created a sprawling and largely invisible attack surface.

Several high-profile incidents have demonstrated the risks. In some cases, attackers compromised the build system of a widely used product, inserting malicious code into legitimate updates that were then distributed to thousands of customers, including government agencies. In others, a patient adversary spent years gaining the trust of an overworked volunteer maintainer of an obscure but critical library, eventually obtaining the access needed to plant a backdoor, which was discovered almost by accident shortly before it could spread widely.

Even without malicious intent, the dependency web can prove brittle. There have been episodes in which the removal of a tiny package, consisting of just a few lines of code, caused builds to fail across a large part of the ecosystem.

The industry's response includes software bills of materials, which document every component in a product, cryptographic signing of packages and builds, and tools that automatically flag known vulnerabilities. Yet many experts contend that technical measures alone are insufficient without sustained investment in the people who maintain the commons on which so much depends.`
  },
  {
    id: 'it-24', cat: 'it', level: 'C1',
    title: 'Legacy Systems: The Code That Runs the World',
    body: `Behind the sleek interfaces of online banking and government portals, a surprising amount of critical infrastructure still relies on software written decades ago, often in languages such as COBOL that are seldom taught today. Such legacy systems process a considerable share of the world's financial transactions and administer pensions, tax collection and benefit payments in numerous countries.

Their longevity is, in a sense, a testament to their reliability. They were built to handle enormous volumes of transactions with remarkable stability, and they have been refined over years of continuous operation. Replacing them is fraught with risk: the original developers have often retired, documentation may be incomplete, and decades of undocumented business rules may be embedded in the code.

The perils of neglect became apparent during periods of sudden demand, when some public agencies found their ageing systems overwhelmed and struggled to locate programmers capable of modifying them. Conversely, ambitious attempts at wholesale replacement have a notorious track record of delays, cost overruns and outright failure.

Consequently, many organisations now favour incremental modernisation: gradually wrapping legacy components in modern interfaces and replacing them piece by piece, an approach sometimes likened to a strangler fig slowly enveloping its host tree. It is less dramatic than a grand rewrite, but considerably less likely to end in catastrophe.`
  },
  {
    id: 'it-25', cat: 'it', level: 'C1',
    title: 'Remote Work and the Future of Tech Hubs',
    body: `For decades, the geography of the technology industry was defined by concentration. Talent, capital and companies clustered in a handful of hubs, where proximity was thought to foster the serendipitous exchange of ideas that drives innovation. The widespread adoption of remote work has challenged this model, prompting a debate about whether physical clusters still matter.

Advocates of distributed work point to tangible benefits. Companies can recruit from a far wider talent pool, employees escape punishing housing costs and long commutes, and smaller cities have attracted skilled workers who might previously have felt obliged to relocate. Some studies suggest that productivity for individual, focused tasks is maintained or even improved outside the office.

Sceptics counter that the less tangible advantages of co-location are easily underestimated. Mentoring of junior staff, informal knowledge transfer and the spontaneous conversations that spark new projects are harder to sustain over video calls. Research on collaboration networks within large firms has found that remote work tends to make communication more siloed, with fewer interactions across team boundaries.

The outcome so far has been a messy compromise. Many firms have settled on hybrid arrangements, while some prominent companies have mandated a return to the office, occasionally provoking considerable resistance. The established hubs have proved more resilient than some predicted, yet the assumption that one must live there to participate in the industry has been irreversibly weakened.`
  },
  {
    id: 'it-26', cat: 'it', level: 'B1',
    title: 'What Is an API?',
    body: `When you check the weather on your phone, book a taxi or pay for something online, different computer systems talk to each other in the background. Very often, they do this through an API, which stands for Application Programming Interface.

A good way to understand an API is to imagine a waiter in a restaurant. You, the customer, do not go into the kitchen to cook your own meal. Instead, you look at the menu, tell the waiter what you want, and the waiter brings your food from the kitchen. The API is the waiter: it takes a request from one program, delivers it to another system and brings back the answer.

For example, a travel website does not have its own information about every flight in the world. It sends a request to the airlines' APIs, which reply with prices and available seats.

APIs allow developers to build new services quickly by combining existing ones. A small company can add maps, payments or translation to its app without building these complex systems itself.`
  },
  {
    id: 'tech-13', cat: 'tech', level: 'A2',
    title: 'My New Phone',
    body: `Last week I bought a new phone. My old phone was five years old. The battery was very bad, and the camera was not good.

My new phone is bigger and much faster. It has three cameras on the back. Now my photos are really beautiful, even at night. The battery lasts two days, so I don't need to charge it every evening.

The first day was a little difficult. I had to move all my contacts, photos and apps from the old phone. My son helped me. It took about one hour.

There are many new functions that I don't understand yet. For example, the phone can translate text from a photo. Yesterday I took a picture of a menu in a Chinese restaurant, and the phone translated it into English. That was amazing! I want to learn one new function every week.`
  },
  {
    id: 'tech-14', cat: 'tech', level: 'A2',
    title: 'Solar Panels on Our Roof',
    body: `Two years ago, my parents put solar panels on the roof of our house. The panels use light from the sun to make electricity.

On sunny days, the panels make more electricity than we need. We use it for the fridge, the washing machine and the computers. The extra electricity goes to the city network, and the electricity company pays us a little money for it.

At night and on very cloudy days, the panels don't work, so we use normal electricity. Last year my father also bought a big battery. Now we can keep the extra energy from the day and use it in the evening.

The panels were expensive. But our electricity bills are now much smaller, and my father says the panels will pay for themselves in about eight years. And we are happy because our energy is clean.`
  },
  {
    id: 'tech-15', cat: 'tech', level: 'A2',
    title: 'Drones',
    body: `A drone is a small flying machine without a pilot inside. A person controls it from the ground with a remote control or a phone.

Many people use drones for fun. They fly them in parks and take beautiful photos and videos from the sky. But drones are also very useful for work.

Farmers use drones to look at their fields and see where plants need more water. Builders use them to check roofs and bridges, so they don't need to climb. In some countries, drones bring medicine to villages that are far from hospitals. Rescue teams use them to look for lost people in the mountains.

But there are rules. In many countries, you can't fly a drone near airports or over big groups of people. Sometimes you need to register your drone. And remember: people don't like drones flying near their windows!`
  },
  {
    id: 'tech-16', cat: 'tech', level: 'B1',
    title: 'How Does a Microwave Oven Work?',
    body: `Almost every kitchen has a microwave oven, but few people know how it actually heats food. The answer has to do with water.

Inside the oven, a device called a magnetron produces microwaves, a type of invisible radio wave. These waves bounce off the metal walls of the oven and pass into the food. Most food contains water, and water molecules are very sensitive to microwaves. The waves make the molecules turn back and forth billions of times every second. This movement creates friction, and friction produces heat.

This explains several things you may have noticed. Food with a lot of water, like soup, heats quickly, while dry bread does not heat well. Food sometimes heats unevenly, with cold spots in the middle, which is why the plate turns around and why instructions often tell you to stir food halfway through.

There are also some important safety rules. Never put metal objects in a microwave, because they can produce sparks. And be careful with liquids: water can sometimes become hotter than boiling point without bubbling and then suddenly boil over when you move the cup.`
  },
  {
    id: 'tech-17', cat: 'tech', level: 'B1',
    title: 'The History of the Bicycle',
    body: `The bicycle is so simple that it seems it must have always existed. In fact, it took almost a hundred years of experiments to reach the shape we know today.

The first version, built in Germany in 1817, had no pedals at all. Riders sat on a wooden frame between two wheels and pushed themselves along with their feet. Later, pedals were attached directly to the front wheel. To go faster, makers made the front wheel bigger and bigger, which led to the famous "penny-farthing", with a huge front wheel and a tiny back one. It was fast but extremely dangerous: falling from it often meant landing on your head.

The real revolution came in the 1880s with the "safety bicycle". It had two wheels of the same size and a chain that connected the pedals to the back wheel. Soon after, air-filled rubber tyres made the ride much more comfortable.

Bicycles changed society. They gave ordinary people, and especially women, a new freedom to travel independently. Today, as cities look for cleaner ways to move, the bicycle is more popular than ever.`
  },
  {
    id: 'tech-18', cat: 'tech', level: 'B1',
    title: '3D Printing at Home',
    body: `Imagine that a small plastic part of your washing machine breaks. Instead of waiting weeks for a replacement, you download a design from the internet and print a new part on your desk in a couple of hours. For many owners of home 3D printers, this is already reality.

Most home printers work by melting a thin plastic thread and putting it down layer by layer, following a digital design. Each layer is thinner than a millimetre, so even a small object can take hours to print.

People use them for many things: spare parts, phone stands, toys, garden tools and models. Teachers use them to help students understand geometry and engineering, and designers use them to test ideas quickly before producing them in a factory.

However, 3D printers are not magic machines. Printing takes patience, and the first results are often disappointing. Prints can fail halfway through, and the printer needs regular cleaning and adjustment. Plastic objects are also not as strong as metal ones. Still, for people who like making things, a 3D printer can be a wonderful hobby.`
  },
  {
    id: 'tech-19', cat: 'tech', level: 'B2',
    title: 'Hydrogen: Fuel of the Future?',
    body: `Hydrogen is the most abundant element in the universe, and when it is used as a fuel, the only by-product is water. It is easy to see why it has often been described as the clean energy source of the future. Yet decades after the first predictions, hydrogen still plays only a minor role in the energy system.

The main problem is that hydrogen does not exist on its own in nature; it must be produced. Most of today's hydrogen is made from natural gas in a process that releases large amounts of carbon dioxide. A cleaner method is electrolysis, which splits water into hydrogen and oxygen using electricity. If that electricity comes from wind or solar power, the result is called green hydrogen. Unfortunately, it is still considerably more expensive.

Hydrogen is also difficult to store and transport. It must be compressed to very high pressures or cooled to extremely low temperatures, and it can leak through tiny gaps.

For these reasons, many experts now believe hydrogen will not be used in private cars, where batteries are more efficient. Instead, it may be most valuable in sectors that are hard to electrify, such as steel production, fertiliser manufacturing and possibly shipping.`
  },
  {
    id: 'tech-20', cat: 'tech', level: 'B2',
    title: 'Deepfakes',
    body: `A video shows a famous politician saying something outrageous. It looks and sounds completely real, but the politician never said it. Such videos, created with the help of artificial intelligence, are known as deepfakes, and they have become increasingly easy to produce.

The technology itself is not necessarily harmful. Film studios use similar techniques to make actors look younger or to dub films into other languages with matching lip movements. Museums have used them to bring historical figures to life.

The dangers, however, are obvious. Deepfakes can be used to spread political disinformation, damage people's reputations or create non-consensual explicit images. Criminals have used cloned voices to impersonate company executives on the phone and order fraudulent payments. There are also cases of people receiving calls that seemed to come from a relative in trouble asking for money.

Paradoxically, one of the biggest risks may be that people stop believing genuine evidence. A politician caught on camera can simply claim that a real video is fake. To counter this, technology companies are developing ways to label AI-generated content and to verify the origin of authentic photos and videos, while many governments are introducing laws against harmful deepfakes.`
  },
  {
    id: 'tech-21', cat: 'tech', level: 'B2',
    title: 'The Internet Under the Sea',
    body: `When you send a message to a friend on another continent, it is tempting to imagine it travelling through space via satellites. In reality, the overwhelming majority of international internet traffic travels along cables lying on the ocean floor.

Hundreds of these submarine cables connect the continents, stretching for well over a million kilometres in total. Inside each one are thin glass fibres that carry data as pulses of light, protected by layers of steel, copper and plastic. Near the coast, where the risk of damage is higher, cables are thicker and often buried beneath the seabed; in the deep ocean, they can be as thin as a garden hose.

Cables break more often than you might think, usually because of fishing boats, ship anchors or underwater landslides. Specialised repair ships must locate the damaged section, lift it to the surface and join the fibres together, a task that can take days or weeks.

Because so much of the global economy depends on these cables, governments increasingly regard them as critical infrastructure. Concerns about sabotage and espionage have grown, and countries are paying closer attention to who builds, owns and repairs them.`
  },
  {
    id: 'tech-22', cat: 'tech', level: 'C1',
    title: 'Nuclear Fusion: Always Thirty Years Away?',
    body: `Nuclear fusion, the process that powers the Sun, has long been regarded as the ultimate energy source. By fusing light atomic nuclei, typically isotopes of hydrogen, it releases enormous quantities of energy without emitting carbon dioxide and without producing the long-lived radioactive waste associated with conventional nuclear fission. The fuel, derived in part from seawater, is virtually inexhaustible. The difficulty lies in recreating the conditions of a star on Earth.

To fuse, nuclei must overcome their mutual electrical repulsion, which requires temperatures of over a hundred million degrees. At such temperatures, matter becomes plasma, which cannot touch any material container. The predominant approach confines it using powerful magnetic fields within a doughnut-shaped device called a tokamak; an alternative compresses tiny fuel pellets using extraordinarily intense lasers.

Recent years have brought genuine milestones. A laser facility reported experiments in which the fusion reactions released more energy than the lasers delivered to the target, a long-awaited threshold. Critics noted, however, that the facility as a whole consumed vastly more energy than was produced. Meanwhile, privately funded start-ups have attracted billions of dollars, promising commercial reactors on ambitious timelines.

The old joke that fusion is always thirty years away has thus acquired a more hopeful tone. Even optimists concede, though, that substantial engineering challenges, from materials capable of withstanding intense neutron bombardment to the economics of power plants, remain to be resolved.`
  },
  {
    id: 'tech-23', cat: 'tech', level: 'C1',
    title: 'The Right to Disconnect From Technology',
    body: `Technological progress has customarily been measured by expanding capability: faster processors, ubiquitous connectivity and ever more features. A countervailing movement now asks whether the relentless spread of connected devices into every corner of life carries costs that are insufficiently acknowledged, and whether individuals should retain a meaningful option to opt out.

The concern is partly practical. As public services, banking and even parking increasingly require a smartphone app, those without one, or unwilling to use one, find themselves effectively excluded. Older people, individuals with certain disabilities and those on low incomes are disproportionately affected. Several countries have consequently witnessed campaigns demanding that analogue alternatives, such as cash payments or in-person counters, be preserved by law.

There is also a more philosophical dimension. Critics contend that "smart" devices, from televisions to vehicles, frequently collect data whose value accrues primarily to manufacturers, and that consumers are offered scant genuine choice. A refrigerator that ceases to function properly without an internet connection, or a car whose features are unlocked by subscription, exemplifies a shift from ownership to perpetual dependence on a vendor.

Proponents of technological progress argue that such concerns, while legitimate, should not impede innovations that bring convenience and efficiency to the majority. The emerging consensus, insofar as one exists, is that digitalisation should be inclusive by design, with the burden placed on providers to ensure that no one is left behind.`
  },
  {
    id: 'tech-24', cat: 'tech', level: 'C1',
    title: 'Planned Obsolescence: Myth or Reality?',
    body: `The suspicion that manufacturers deliberately design products to fail shortly after their warranty expires is widespread and enduring. It draws on a genuine historical precedent: in the 1920s, leading light bulb manufacturers formed a cartel that agreed to limit the lifespan of their bulbs, imposing fines on members whose products lasted too long. The episode has since become the archetypal illustration of what is known as planned obsolescence.

In the contemporary context, evidence of deliberate sabotage is harder to establish. Notably, at least one major smartphone manufacturer faced fines and legal settlements after it emerged that software updates had throttled the performance of older devices with degraded batteries. The company maintained that the measure prevented unexpected shutdowns, but regulators objected to the lack of transparency.

Many economists argue that the more pervasive phenomenon is subtler. Products may become obsolete not because they break but because new software no longer supports them, because repairs are uneconomical relative to replacement, or because fashion and marketing render perfectly functional items undesirable. Consumers themselves bear some responsibility, often favouring low prices and slim designs over durability.

Policy responses increasingly focus on these structural factors: mandatory durability and repairability information, minimum periods of software support and the right to obtain spare parts. Whether such measures will meaningfully extend product lifespans remains to be seen, but they reflect a growing recognition that disposability carries environmental costs that the market alone does not price.`
  },
  {
    id: 'law-13', cat: 'law', level: 'A2',
    title: 'Crossing the Road',
    body: `When I visited Germany for the first time, I noticed something strange. It was late at night, and the street was completely empty. There were no cars. But people were standing at the red light and waiting.

I crossed the road. An old woman looked at me and said something angry in German. My friend explained: "Here, many people never cross at a red light, even when there are no cars. Children might see you and copy you."

In some countries crossing the road in the wrong place or at a red light is against the law. The police can give you a fine. In other countries, people do it all the time, and nobody cares.

Now, when I travel, I watch what local people do. And at night in Germany, I always wait for the green light.`
  },
  {
    id: 'law-14', cat: 'law', level: 'A2',
    title: 'Getting a Driving Licence',
    body: `Last year I finally got my driving licence. It took me eight months.

First, I went to a driving school. There were theory lessons twice a week. We learned the road signs and the traffic rules. At the end, I took a theory test on a computer. There were forty questions, and I made only two mistakes.

Then I started driving lessons with an instructor. His name was Pavel, and he was very calm. At first I was terrible. I drove too slowly and forgot to look in the mirrors. Parking was the most difficult thing for me.

After thirty lessons I took my practical test. An examiner sat next to me and gave instructions. I was very nervous, but I passed the first time! Now I drive to work every day. I still don't like parking, though.`
  },
  {
    id: 'law-15', cat: 'law', level: 'A2',
    title: 'Witness to an Accident',
    body: `Last Friday I was waiting at the bus stop when I saw an accident. A white car didn't stop at the red light and hit a blue car. Nobody was hurt, but both drivers were very angry.

The driver of the white car said, "The light was green!" But I saw that it was red. A police officer arrived after ten minutes. She asked, "Did anyone see the accident?" I said, "Yes, I did."

The officer wrote down my name and phone number. She asked me questions: What time was it? Where were the cars? What colour was the traffic light? I answered and she wrote everything in her notebook.

Two weeks later, the insurance company of the blue car called me. I told them the same story. The driver of the blue car sent me a nice message to say thank you. I'm glad I helped.`
  },
  {
    id: 'law-16', cat: 'law', level: 'B1',
    title: 'Who Owns a Song?',
    body: `When you listen to a song on a streaming service, several different people may have rights to it. Understanding who owns what can help explain why artists sometimes complain about how little they earn.

Usually there are two separate copyrights. The first protects the composition: the melody and the lyrics. It normally belongs to the songwriters and their music publisher. The second protects the recording itself, the specific performance that you hear, and it often belongs to the record label that paid for it.

Every time a song is played on the radio, streamed online or used in a film, money is collected and divided between these different owners. Streaming services pay a very small amount per play, often a fraction of a cent, and after the label and other parties take their share, the artist may receive only a small part of it.

For this reason, some musicians have started to keep the rights to their recordings, or to re-record their old albums so that they own the new versions. Copyright usually lasts for many decades, often until seventy years after the author's death.`
  },
  {
    id: 'law-17', cat: 'law', level: 'B1',
    title: 'Neighbour Disputes',
    body: `A tree that blocks the sunlight, a dog that barks all day, a fence built a little too far onto someone else's land: disagreements between neighbours are among the most common legal problems people face. They can also be surprisingly stressful, because you cannot simply walk away from someone who lives next door.

Lawyers usually advise starting with a friendly conversation. Your neighbour may not realise that their music is so loud or that the roots of their tree are damaging your wall. Many disputes can be solved over a cup of coffee.

If that doesn't work, keep a written record of the problem, with dates, times and photos. Then you could send a polite letter. Many towns also offer free mediation services, where a neutral person helps both sides find a compromise.

Going to court should be the last option. It is often expensive and slow, and even if you win, you will still have to live next to someone who is angry with you. In some countries, if you sell your house, you may also have to tell the buyer about any serious ongoing dispute.`
  },
  {
    id: 'law-18', cat: 'law', level: 'B1',
    title: 'What Does a Notary Do?',
    body: `In many countries, important documents must be signed in front of a notary. But what exactly does a notary do, and why is it necessary?

A notary is a legal professional whose main job is to make sure that documents are genuine and that people sign them freely and with full understanding. When you buy a flat, create a company, write a will or give someone power of attorney, a notary checks your identity, explains the content of the document and confirms that you agree to it.

This helps prevent fraud and later disputes. If someone claims years later that a signature was forged or that they did not understand what they were signing, the notary's record serves as strong evidence.

The role of notaries differs between legal systems. In many European and Latin American countries, notaries are highly trained lawyers who prepare important contracts themselves. In countries like the United States, a notary public usually has a much more limited role: they mainly confirm the identity of the person signing.

Notary fees can be significant, especially for property transactions, so it is worth asking about the cost in advance.`
  },
  {
    id: 'law-19', cat: 'law', level: 'B2',
    title: 'Freedom of Speech and Its Limits',
    body: `Freedom of expression is regarded as a cornerstone of democracy. It allows citizens to criticise those in power, exchange ideas and participate in public debate. Yet virtually every legal system recognises that this freedom is not unlimited.

Typical restrictions include defamation, meaning false statements that damage someone's reputation; incitement to violence; threats; and the disclosure of certain confidential information. Many countries also prohibit hate speech directed at people because of their ethnicity, religion or other characteristics, although the precise definition varies considerably.

The balance between protecting speech and preventing harm differs between countries. In the United States, constitutional protection is particularly broad, and even highly offensive opinions are generally protected unless they are likely to provoke immediate violence. Many European countries, by contrast, place greater emphasis on protecting human dignity and have stricter rules on hate speech and denial of historical atrocities.

The rise of social media has made these questions more urgent and more complex. Private platforms now make millions of decisions every day about what content to remove, effectively setting the boundaries of public debate. Critics accuse them of both censoring too much and doing too little, and governments are increasingly introducing laws to regulate how they moderate content.`
  },
  {
    id: 'law-20', cat: 'law', level: 'B2',
    title: 'Plea Bargaining',
    body: `Courtroom dramas give the impression that criminal cases are usually decided by a jury after a long and dramatic trial. In several legal systems, the reality is very different. In the United States, for example, the vast majority of criminal convictions result not from trials but from plea bargains.

In a plea bargain, the defendant agrees to plead guilty, usually in exchange for a lighter sentence or reduced charges. For prosecutors, this saves time and resources and guarantees a conviction. For courts, it prevents an overwhelming backlog of cases. For defendants, it offers certainty and often a significantly shorter sentence than they might receive if convicted at trial.

Critics, however, argue that the system creates troubling pressures. When the difference between the sentence offered in a deal and the possible sentence after trial is very large, even innocent defendants may decide that pleading guilty is the safer option. This risk is especially high for people who cannot afford a good lawyer or who are held in custody while awaiting trial.

Many other countries have introduced forms of negotiated justice, though often with stricter judicial supervision. The debate centres on how to balance efficiency with the fundamental right to a fair trial.`
  },
  {
    id: 'law-21', cat: 'law', level: 'B2',
    title: 'Intellectual Property and Fashion',
    body: `Every season, designs shown on the catwalks of major fashion houses appear within weeks in the shops of fast-fashion retailers, often at a fraction of the price. Many people are surprised to learn that, in some countries, copying a clothing design is not necessarily illegal.

The reason is that intellectual property law treats fashion in an unusual way. In the United States, for example, clothing is generally considered a "useful article", and the overall cut of a dress or jacket is not protected by copyright. Specific elements, such as an original printed pattern or a distinctive decorative feature, may be protected, and brand names and logos are covered by trademark law. That is why counterfeit handbags with famous logos are illegal, while a similar bag without the logo may not be.

The European Union offers stronger protection through design rights, which can protect the appearance of a product, including clothing, for a limited period, even if it has not been registered.

Interestingly, some scholars argue that weak protection may actually benefit the fashion industry. Rapid copying spreads trends quickly, which makes them go out of style faster and encourages consumers to buy new designs, a phenomenon called the piracy paradox.`
  },
  {
    id: 'law-22', cat: 'law', level: 'C1',
    title: 'The International Criminal Court',
    body: `Established by a treaty adopted in Rome in 1998, the International Criminal Court was conceived as a permanent institution to prosecute individuals for the gravest crimes of concern to the international community: genocide, crimes against humanity, war crimes and the crime of aggression. Its creation was hailed as a landmark in the long effort to end impunity for atrocities, building on the precedents of the post-war tribunals and the ad hoc courts established for specific conflicts.

The Court operates on the principle of complementarity. It is designed as a court of last resort, intervening only when national authorities are unwilling or genuinely unable to investigate and prosecute. Its jurisdiction extends to crimes committed on the territory of member states or by their nationals, or to situations referred by the United Nations Security Council.

From the outset, the institution has faced formidable obstacles. Several major powers have declined to join, and the Court has no police force of its own, depending entirely on states to arrest suspects. Consequently, a number of individuals subject to arrest warrants, including sitting heads of state, have travelled abroad without being detained. The Court has also been criticised for an early focus on African situations, which some governments characterised as selective justice.

Defenders respond that, despite its limitations, the Court has secured convictions, given victims a formal voice in proceedings and contributed to a normative shift whereby leaders can no longer assume that power guarantees immunity.`
  },
  {
    id: 'law-23', cat: 'law', level: 'C1',
    title: 'Whistleblowers and the Law',
    body: `Some of the most consequential revelations of corporate and governmental misconduct have come not from regulators or journalists but from insiders who chose to speak out. Whistleblowers have exposed fraudulent accounting, unsafe products, environmental violations and abuses of state power. Yet the personal cost of doing so has frequently been severe, ranging from dismissal and blacklisting to prosecution.

Recognising the public interest served by such disclosures, numerous jurisdictions have enacted legislation to protect whistleblowers. A recent directive in the European Union, for instance, requires organisations above a certain size to establish confidential internal reporting channels and prohibits retaliation in the form of dismissal, demotion or intimidation. In some systems, whistleblowers who report financial fraud to regulators may even be entitled to a share of the resulting penalties.

The protection afforded is, however, far from absolute. Legal frameworks typically specify which types of wrongdoing qualify and through which channels disclosures should be made, with reporting to the media often protected only once internal or official routes have been exhausted or would clearly be futile. Disclosures concerning national security remain particularly fraught, as the line between exposing illegality and endangering legitimate state secrets is contested.

Moreover, legal remedies frequently arrive too late. A whistleblower vindicated after years of litigation may have lost a career, savings and health in the interim, which suggests that cultural change within organisations matters at least as much as formal protection.`
  },
  {
    id: 'law-24', cat: 'law', level: 'C1',
    title: 'Common Law and Civil Law',
    body: `The world's legal systems are commonly divided into two great traditions. The common law, originating in medieval England, prevails in the United Kingdom, the United States and many former British territories. The civil law tradition, rooted in Roman law and shaped decisively by the great codifications of the nineteenth century, predominates in continental Europe, Latin America and large parts of Asia and Africa.

The most frequently cited distinction concerns the sources of law. In civil law systems, the primary source is a comprehensive written code, and judges are conceived as applying its provisions to the facts before them. In common law systems, judicial decisions themselves constitute a binding source of law: under the doctrine of precedent, courts are bound to follow the rulings of higher courts in comparable cases, so that the law develops incrementally through litigation.

Procedural differences are equally significant. Common law trials are typically adversarial, with opposing lawyers presenting evidence and examining witnesses before a relatively passive judge or jury. Civil law proceedings tend towards an inquisitorial model in which the judge plays a more active role in investigating the facts.

In practice, however, the traditions have converged considerably. Common law jurisdictions now rely extensively on statutes, while courts in civil law countries pay close attention to previous decisions, particularly those of supreme courts. The distinction is better understood as a difference in emphasis and legal culture than as a rigid dichotomy.`
  },
  {
    id: 'travel-14', cat: 'travel', level: 'A2',
    title: 'Camping by the Lake',
    body: `Last August my friends and I went camping for three days. We put a tent, sleeping bags, a small cooker and lots of food in the car and drove to a beautiful lake in the forest.

The first evening was difficult. We didn't know how to put up the tent, and it started to rain. We were wet and hungry, but we laughed a lot. Finally, at ten o'clock, we had our tent and some hot soup.

The next days were wonderful. We swam in the lake, went fishing and walked in the forest. In the evenings we made a fire, cooked sausages and sang songs. At night the sky was full of stars. In the city you can't see so many.

The only problem was the mosquitoes. There were hundreds of them! Next time I will take more insect spray.`
  },
  {
    id: 'travel-15', cat: 'travel', level: 'A2',
    title: 'A Day in Rome',
    body: `I had only one day in Rome, so I got up very early. At seven o'clock I was already at the Colosseum. There weren't many tourists yet, and the old stones looked golden in the morning sun.

Then I walked to the Roman Forum, where people lived and worked two thousand years ago. It was amazing to walk on the same streets.

For lunch I had pizza in a small restaurant. It was thin and simple, with just tomatoes, cheese and basil, but it was the best pizza of my life.

In the afternoon I visited the Trevi Fountain. It was very crowded. I threw a coin into the water. People say that if you do this, you will come back to Rome one day. In the evening, my feet hurt a lot. I walked twenty-five thousand steps! But I was very happy.`
  },
  {
    id: 'travel-16', cat: 'travel', level: 'A2',
    title: 'Hostel or Hotel?',
    body: `When I travel, I usually stay in hostels, not hotels. Many people ask me why.

The first reason is the price. A bed in a hostel room often costs three or four times less than a hotel room. With the money I save, I can travel for longer.

The second reason is people. In a hostel you share a room with other travellers, and there is a big kitchen where everyone cooks and talks. I have met friends from Brazil, Japan and Australia in hostels. Sometimes we travelled together for a few days.

But hostels are not for everyone. Rooms can be noisy, and sometimes someone snores all night. You need to lock your things in a locker. When I am very tired, I book a private room. Many hostels have them, and they are still cheaper than a hotel.`
  },
  {
    id: 'travel-17', cat: 'travel', level: 'B1',
    title: 'Learning the Local Phrases',
    body: `Before every trip, I learn about twenty words and phrases in the local language. It takes only an hour or two, but it changes my whole journey.

The most useful phrases are the simplest: hello, goodbye, please, thank you, excuse me and sorry. Then I learn how to say "How much is it?", "Where is the toilet?", "The bill, please" and "I don't understand". Numbers from one to ten are also very helpful in markets.

Of course, in many places people speak English. So why bother? Because local people usually react very warmly when a foreigner makes an effort, even if the pronunciation is terrible. A simple "thank you" in their language often brings a smile, better service and sometimes a free coffee.

I write the phrases on a small card and practise them on the plane. Translation apps are great, but they cannot replace that moment of human connection when you say something yourself, however badly.`
  },
  {
    id: 'travel-18', cat: 'travel', level: 'B1',
    title: 'Jet Lag',
    body: `You arrive in New York after a long flight from Europe. It's afternoon there, but your body thinks it's almost midnight. You feel tired, hungry at strange times and unable to concentrate. That night, you lie awake until three in the morning. This is jet lag.

Jet lag happens because our body has an internal clock that controls when we feel sleepy and awake. This clock is mainly set by daylight. When we cross several time zones quickly, the clock falls out of step with the local time, and it needs several days to adjust, usually about one day for every time zone crossed.

There are some ways to make it easier. Before the trip, try to move your bedtime an hour earlier or later, depending on your direction. On the plane, drink plenty of water and avoid too much alcohol. When you arrive, spend time outside in daylight, especially in the morning, and try to eat and sleep at local times.

Interestingly, most people find flying east more difficult than flying west, because it is easier for the body to stay up later than to go to sleep earlier.`
  },
  {
    id: 'travel-19', cat: 'travel', level: 'B1',
    title: 'Street Food Around the World',
    body: `For many travellers, the best meals are not found in expensive restaurants but at small stalls on the street. Street food is cheap and fast, and it offers a direct taste of local life.

Every country has its specialities. In Thailand you can watch a cook prepare pad thai in a hot wok in less than two minutes. In Mexico, tacos with spicy sauce are sold on almost every corner. In Turkey, people buy fresh bread covered with sesame seeds from street sellers for breakfast. In Vietnam, families sit on tiny plastic chairs on the pavement and eat bowls of noodle soup.

Some travellers worry about hygiene. A few simple rules can help. Choose stalls with long queues of local people: they know where the food is good and fresh. Look for food that is cooked in front of you and served hot. Be more careful with raw salads, fruit that is already cut and ice in drinks.

Most importantly, be adventurous. Some of the most memorable moments of a trip happen while pointing at something unknown and saying, "One of those, please."`
  },
  {
    id: 'travel-20', cat: 'travel', level: 'B2',
    title: 'The Silent Revolution of Budget Airlines',
    body: `Within a generation, budget airlines have transformed the way people travel. Flights that once cost a week's wages can now be bought for less than a train ticket between neighbouring cities, and weekend trips abroad have become ordinary for millions of people.

The business model relies on relentless cost-cutting. Budget carriers usually operate a single type of aircraft, which simplifies maintenance and training. Planes spend as little time on the ground as possible, often just twenty-five minutes between landing and the next take-off. Many airlines fly to secondary airports, which charge lower fees but are often located far from the city they claim to serve.

The low headline fare is only part of the story. Revenue increasingly comes from extras: checked luggage, seat selection, priority boarding, food and even printing a boarding pass at the airport. Passengers who do not read the conditions carefully may end up paying significantly more than they expected.

Budget aviation has brought undeniable benefits, opening up travel to people who previously could not afford it and revitalising some regional economies. Yet it has also contributed to overtourism and rising emissions, and labour unions have criticised the working conditions of pilots and cabin crew.`
  },
  {
    id: 'travel-21', cat: 'travel', level: 'B2',
    title: 'Dark Tourism',
    body: `Each year, millions of people visit places associated with death, tragedy and suffering: former concentration camps, battlefields, the exclusion zone around Chernobyl and memorials to victims of terrorist attacks. This phenomenon, known as dark tourism, raises interesting questions about why we travel and how such sites should be presented.

For many visitors, the motivation is a desire to understand history and to pay respect to the victims. Standing in the place where events actually happened can create a deeper emotional connection than reading about them in a book. Educational trips to memorial sites are an important part of the school curriculum in some countries.

However, critics worry that some forms of dark tourism turn tragedy into entertainment. Selfies taken with smiling faces at sites of mass murder have caused public outrage, and the sale of souvenirs at such places can seem inappropriate. There are also concerns about the feelings of survivors and local communities.

Site managers face a delicate balance. They must make history accessible and engaging without trivialising it, generate enough income to maintain the site and educate visitors about appropriate behaviour.`
  },
  {
    id: 'travel-22', cat: 'travel', level: 'B2',
    title: 'Travelling Solo',
    body: `Travelling alone was once regarded as unusual, even a little sad. Today, solo travel is one of the fastest-growing segments of the tourism industry, popular with people of all ages, and particularly with women.

The advantages are considerable. Travelling alone means complete freedom: you can change your plans on a whim, spend three hours in a museum or skip it entirely without negotiating with anyone. Many solo travellers say they become more confident and resourceful, because they must solve problems themselves. Paradoxically, travelling alone often leads to meeting more people, since solo travellers are more approachable and more likely to start conversations.

There are also challenges. Single rooms are often expensive, and some tour operators still charge a "single supplement". Eating alone in a restaurant can feel awkward at first, and moments of loneliness are almost inevitable.

Safety deserves attention as well. Experienced solo travellers recommend sharing your itinerary with someone at home, arriving in a new city during daylight, keeping copies of important documents and trusting your instincts. Choosing accommodation with good reviews from other solo travellers can also help.`
  },
  {
    id: 'travel-23', cat: 'travel', level: 'C1',
    title: 'The Invention of the Holiday',
    body: `The notion that ordinary working people are entitled to a period of leisure away from home is, historically speaking, a remarkably recent one. For most of human history, travel was undertaken out of necessity, for trade, war or pilgrimage, while leisure travel remained the privilege of a narrow elite. The eighteenth-century Grand Tour, on which young aristocrats spent months or years touring the cultural centres of Europe, was as much an educational rite of passage as a pleasure trip.

The transformation came with industrialisation. Railways made travel faster and cheaper, and entrepreneurs began organising excursions for the working and middle classes, inventing the package tour in the process. Seaside resorts flourished, and sea air and bathing were promoted, often with dubious medical justification, as remedies for the ills of urban life.

The decisive shift, however, was legislative. In the twentieth century, several countries enshrined paid annual leave in law, and the right to rest and leisure was subsequently included in the Universal Declaration of Human Rights. After the Second World War, rising prosperity, car ownership and, later, the jet engine made mass tourism a defining feature of modern life.

Today, tourism is among the largest industries in the world. Its very success has generated the environmental and social pressures that now dominate debates about the future of travel, prompting the question of whether a practice once associated with emancipation can remain sustainable at its current scale.`
  },
  {
    id: 'travel-24', cat: 'travel', level: 'C1',
    title: 'Authenticity and the Tourist Gaze',
    body: `Few complaints are as common among travellers as the lament that a destination has become "too touristy". The implicit ideal is an authentic experience: an encounter with the real life of a place, untainted by the commercial machinery of tourism. Sociologists, however, have long questioned whether such authenticity is attainable, or even coherent.

One influential analysis suggested that tourist settings are characterised by "staged authenticity": spaces deliberately designed to appear as the genuine backstage of local life, such as a restaurant decorated to resemble a traditional family kitchen. The tourist's quest for authenticity thus generates an industry dedicated to supplying its convincing simulation. Another line of thought, built around the concept of the "tourist gaze", emphasises how expectations shaped by guidebooks, advertising and, more recently, social media determine what visitors look for and therefore what destinations choose to display.

This raises uncomfortable questions. Local communities may find themselves pressured to preserve picturesque customs or modes of dress that they would otherwise have abandoned, effectively performing their own culture for outsiders. On the other hand, tourism can provide economic incentives to sustain traditional crafts and festivals that might otherwise disappear.

Perhaps the very dichotomy between authentic and inauthentic is misleading. Cultures have always evolved through contact and exchange, and tourism is now itself part of the lived reality of many places. A more productive question might be whether tourism is shaped in ways that local people themselves endorse.`
  },
  {
    id: 'travel-25', cat: 'travel', level: 'C1',
    title: 'Borders, Passports and Unequal Mobility',
    body: `For citizens of certain wealthy nations, international travel involves little more than booking a ticket: their passports grant visa-free access to the vast majority of countries. For citizens of many other nations, the same journey may require lengthy and costly visa applications, proof of income, invitation letters and interviews, with no guarantee of success. Annual rankings of passport "strength" illustrate a stark global hierarchy of mobility.

The passport as we know it is a relatively modern invention. Although travel documents existed for centuries, standardised passports became common only after the First World War, when states sought greater control over movement across their borders. Before then, it was often possible to cross much of Europe without any identity papers at all.

Today's visa regimes reflect a complex mixture of considerations: concerns about irregular migration and overstaying, security, reciprocity between states and diplomatic relationships. Critics argue that the cumulative effect is a form of inequality determined by an accident of birth, restricting opportunities for education, business and family reunion for billions of people.

Some regions have moved in the opposite direction, establishing zones of free movement between member states. Such arrangements are widely valued by their beneficiaries, though they have also been politically contested in periods of crisis. The tension between the aspiration to open borders and the prerogative of states to control entry seems unlikely to be resolved soon.`
  },
  {
    id: 'travel-26', cat: 'travel', level: 'B1',
    title: 'A Train Across Siberia',
    body: `The Trans-Siberian Railway is one of the most famous train journeys in the world. The classic route goes from Moscow to Vladivostok, a distance of more than nine thousand kilometres, and takes about seven days without stopping.

Most passengers travel in sleeping compartments with four beds. During the long days, the train becomes a small village. People share food, play cards and drink tea from the large hot water machine at the end of each carriage. Even if you don't speak Russian, it is almost impossible not to make friends.

Outside the window, the landscape changes slowly: birch forests, endless fields, small wooden villages and wide rivers. One of the highlights is Lake Baikal, the deepest lake in the world, which the train follows for several hours.

At stations, the train often stops for twenty or thirty minutes, and local people sell fresh bread, smoked fish and pies on the platform. Many travellers break the journey into parts, spending a few days in cities along the way, such as Kazan, Yekaterinburg or Irkutsk.`
  },
  {
    id: 'health-14', cat: 'health', level: 'A2',
    title: 'At the Dentist',
    body: `I don't like going to the dentist. When I was a child, I was always afraid. But last month I had a bad toothache, so I made an appointment.

The dentist was a young man with a friendly smile. He asked me to sit in the big chair and open my mouth. He looked at my teeth with a small mirror and said, "You have a hole in this tooth. I need to fill it."

He gave me an injection, so I didn't feel any pain. The filling took only twenty minutes. After that, my mouth felt strange for two hours, and I couldn't eat.

The dentist gave me some advice: brush your teeth twice a day for two minutes, eat less sugar and come for a check-up every six months. Now I have a new toothbrush, and I'm not so afraid of the dentist any more.`
  },
  {
    id: 'health-15', cat: 'health', level: 'A2',
    title: 'Yoga for Beginners',
    body: `My friend Kate told me about her yoga class for many months. Finally, I decided to try it.

The first lesson was difficult. The teacher showed us different positions. Some were easy, but in others I almost fell over. Everyone else in the class could touch their toes. I could only touch my knees!

The teacher said, "Don't worry. Don't look at other people. Listen to your body." We also learned to breathe slowly and deeply. At the end of the class, we lay on the floor with our eyes closed for five minutes. I almost fell asleep.

Now I go to yoga twice a week. After three months, I can touch my toes. My back doesn't hurt after work any more, and I feel calmer. I'm very happy that I listened to Kate.`
  },
  {
    id: 'health-16', cat: 'health', level: 'A2',
    title: 'Fruit and Vegetables',
    body: `Doctors say we should eat at least five portions of fruit and vegetables every day. One portion is, for example, one apple, one banana, a small bowl of salad or three spoons of cooked vegetables.

Fruit and vegetables have a lot of vitamins and minerals. They also have fibre, which is good for our stomach. People who eat a lot of them are often healthier.

But five portions a day can be difficult. Here are some easy ideas. Put a banana or some berries in your breakfast. Take an apple or a carrot to work for a snack. Add vegetables to soups, pasta and pizza. Make a smoothie with fruit and yoghurt.

Frozen fruit and vegetables are good too. They are often cheaper, and they have almost the same vitamins as fresh ones. Try to eat different colours: red, orange, green and purple. Every colour has different vitamins.`
  },
  {
    id: 'health-17', cat: 'health', level: 'B1',
    title: 'Running Your First 5K',
    body: `Running is one of the simplest ways to get fit. You don't need expensive equipment or a gym membership, just a pair of good shoes. Yet many beginners give up after a few weeks because they start too fast and get injured or discouraged.

Popular training programmes for beginners suggest a gentle approach. In the first week, you alternate between one minute of running and one and a half minutes of walking, for about twenty minutes, three times a week. Each week, the running periods get a little longer and the walking periods shorter. After eight or nine weeks, most people can run five kilometres without stopping.

Some tips can make the process easier. Run at a speed that still allows you to talk; if you are out of breath, slow down. Rest days are important, because the body becomes stronger while it recovers. Running with a friend or joining a local group helps with motivation.

Many towns now organise free weekly 5K events in parks, where runners, walkers and even people with dogs take part. Finishing your first one can be a surprisingly emotional experience.`
  },
  {
    id: 'health-18', cat: 'health', level: 'B1',
    title: 'Allergies',
    body: `Every spring, when the trees begin to flower, millions of people start sneezing. Their eyes become red and itchy, and their noses run all day. They suffer from hay fever, one of the most common allergies in the world.

An allergy happens when the immune system, which normally protects us from viruses and bacteria, reacts strongly to something harmless, such as pollen, dust, animal hair or certain foods. The body treats the substance as an enemy and releases chemicals, including histamine, that cause the typical symptoms.

Most allergies are unpleasant but not dangerous. However, some reactions, especially to nuts, shellfish or insect stings, can be severe. In rare cases, a person may have difficulty breathing and need emergency treatment immediately. People with serious allergies often carry special injections with them.

Interestingly, allergies have become much more common in recent decades, especially in developed countries. One theory suggests that because children grow up in very clean environments, their immune systems have less contact with microbes and are more likely to overreact. Scientists are still investigating this idea.`
  },
  {
    id: 'health-19', cat: 'health', level: 'B1',
    title: 'The Power of a Short Nap',
    body: `In some cultures, an afternoon nap is a normal part of the day. In others, sleeping during working hours is seen as a sign of laziness. Science suggests that a short nap can actually be very good for us.

Studies show that a nap of ten to twenty minutes can improve alertness, mood and performance for several hours. Pilots who were allowed a short rest during long flights, for example, made fewer mistakes than those who stayed awake. Some companies now even provide special rooms where employees can rest.

The length of the nap is important. If you sleep for more than about thirty minutes, you may enter deep sleep. Waking up from deep sleep can leave you feeling confused and more tired than before. The best time for a nap for most people is early afternoon, when energy naturally falls after lunch.

One popular trick is the "coffee nap": drink a cup of coffee and immediately lie down for fifteen to twenty minutes. Caffeine takes about that long to start working, so you wake up just as it begins to take effect.`
  },
  {
    id: 'health-20', cat: 'health', level: 'B2',
    title: 'Sugar: The Sweet Problem',
    body: `For decades, dietary fat was regarded as the main enemy of a healthy diet. Supermarket shelves filled with low-fat products, many of which compensated for the loss of flavour by adding sugar. Today, many nutrition experts believe that excessive sugar consumption deserves at least as much attention.

The problem is not the natural sugar found in whole fruit, which comes packaged with fibre, water and vitamins. It is the "free sugar" added to food and drinks, along with that found in honey, syrups and fruit juice. High consumption is linked to tooth decay, weight gain and an increased risk of type 2 diabetes. Health organisations recommend that free sugars make up no more than ten percent of daily energy intake, and ideally less than five.

Much of the sugar we eat is hidden. A single can of soft drink can contain more than the recommended daily limit, and sugar appears in unexpected products such as bread, sauces, soups and "healthy" breakfast cereals, often under names like glucose syrup or dextrose.

Several countries have introduced taxes on sugary drinks. In some cases, manufacturers responded by reducing the sugar content of their products, suggesting that such policies can change the market as well as consumer behaviour.`
  },
  {
    id: 'health-21', cat: 'health', level: 'B2',
    title: 'How Vaccines Train the Immune System',
    body: `Vaccines are among the most successful medical interventions in history. They have eliminated smallpox, brought polio close to eradication and dramatically reduced deaths from diseases such as measles, diphtheria and whooping cough.

The principle behind them is elegant. When a virus or bacterium infects the body, the immune system must learn to recognise it before it can fight it effectively, which takes time. During that time, a person may become seriously ill. A vaccine allows the immune system to learn this lesson in advance, without the danger of the real disease. It contains a weakened or inactivated form of the microbe, a harmless piece of it, or instructions that allow the body's own cells to produce such a piece. The immune system responds by producing antibodies and memory cells, so that if the real infection comes, it can react quickly.

Vaccines also protect people who cannot be vaccinated themselves, such as newborn babies or patients with weakened immune systems. When enough people in a community are immune, a disease has difficulty spreading, a phenomenon known as herd immunity.

Like all medicines, vaccines can cause side effects, usually mild ones such as a sore arm or a slight fever. Serious reactions are rare and are carefully monitored.`
  },
  {
    id: 'health-22', cat: 'health', level: 'B2',
    title: 'Burnout',
    body: `Burnout has become one of the defining words of modern working life. It describes a state of chronic exhaustion caused by prolonged stress at work, and it is now officially recognised by the World Health Organization as an occupational phenomenon, though not as a medical condition in its own right.

Three dimensions are usually described. The first is exhaustion: feeling drained of energy, even after rest. The second is cynicism or emotional distance from one's work, often accompanied by irritability towards colleagues or clients. The third is a sense of reduced effectiveness, a feeling that nothing one does makes a difference.

Burnout is particularly common in professions involving intense emotional demands, such as healthcare, teaching and social work, but it can affect anyone. Research suggests that the causes lie more in working conditions than in individual weakness: excessive workload, lack of control, insufficient recognition, unfair treatment and a mismatch between personal values and the organisation's demands.

Individual strategies, such as better sleep, exercise and setting boundaries, can help. However, experts stress that lasting solutions usually require changes in the workplace itself. Telling exhausted employees to practise mindfulness while increasing their workload is unlikely to be effective.`
  },
  {
    id: 'health-23', cat: 'health', level: 'C1',
    title: 'The Ageing Brain',
    body: `Popular wisdom has long held that the brain inevitably deteriorates with age, losing neurons steadily from early adulthood onwards. Contemporary neuroscience presents a more nuanced and, on the whole, more encouraging picture.

Certain cognitive abilities do decline gradually from middle age. Processing speed slows, the capacity to hold and manipulate information in working memory diminishes, and retrieving names can become frustratingly elusive. Yet other faculties remain stable or even improve well into later life. Vocabulary, general knowledge and what psychologists term crystallised intelligence, the accumulated capacity to apply experience, often peak in the sixties or beyond. Older adults also tend to exhibit superior emotional regulation, a finding that may help explain why measures of wellbeing frequently rise in later decades.

Crucially, the brain retains a degree of plasticity throughout life, forming new connections in response to learning and experience. The concept of cognitive reserve suggests that education, intellectually demanding work and rich social engagement may enable individuals to withstand considerable neurological damage before symptoms become apparent.

Large-scale studies have identified a range of modifiable risk factors for dementia, including hypertension, hearing loss, physical inactivity, smoking, social isolation and diabetes. Researchers estimate that addressing them could prevent or delay a substantial proportion of cases, which makes brain health as much a matter of public policy as of individual luck.`
  },
  {
    id: 'health-24', cat: 'health', level: 'C1',
    title: 'Medical Misinformation in the Digital Age',
    body: `Health information has never been more accessible. A search engine can supply in seconds what once required a visit to a medical library, and patient communities online offer invaluable support to people living with rare or chronic conditions. Yet the same channels have also proved remarkably efficient at disseminating claims that range from the dubious to the dangerous.

Several features make medical misinformation particularly potent. Health decisions are emotionally charged, especially where children or serious illness are concerned, and personal testimonies tend to be more persuasive than statistical evidence, however robust. Misleading content often presents itself in the language of empowerment, encouraging people to "do their own research" and to distrust institutions perceived as remote or self-interested. Algorithms that reward engagement can amplify sensational claims at the expense of cautious, qualified ones.

The consequences can be tangible: declining vaccination rates and outbreaks of preventable diseases, patients abandoning effective treatments in favour of unproven alternatives, and harmful self-medication.

Efforts to counter the problem take various forms. Platforms label or demote misleading content, though such interventions provoke disputes about censorship and about who should adjudicate scientific questions that are sometimes genuinely uncertain. Researchers have explored "prebunking", which exposes people to weakened forms of manipulative techniques in advance, with promising results. Ultimately, many experts conclude, restoring trust requires institutions to communicate with greater transparency, including candour about what remains unknown.`
  },
  {
    id: 'health-25', cat: 'health', level: 'C1',
    title: 'The Economics of Healthcare',
    body: `Healthcare systems around the world wrestle with a fundamental dilemma: demand for medical care is potentially limitless, while resources are not. Medical advances, ageing populations and rising expectations push costs upwards relentlessly, and every system must decide, explicitly or implicitly, how care is to be rationed.

The approaches differ markedly. Some countries finance healthcare predominantly through general taxation, providing services that are largely free at the point of use; others rely on mandatory social insurance funded by employers and employees; still others depend to a considerable extent on private insurance, with public programmes covering particular groups. Each model involves trade-offs between universality, choice, waiting times and cost control.

Economists note that healthcare markets diverge from textbook markets in important ways. Patients typically lack the expertise to evaluate the services they purchase, demand is often urgent and unpredictable, and insurance arrangements weaken the link between price and consumption. These characteristics help explain why largely market-based systems have not necessarily delivered lower costs.

A growing number of countries employ health technology assessment agencies, which evaluate new treatments by comparing their clinical benefits with their costs, frequently expressed in terms of quality-adjusted life years. Such assessments are indispensable for allocating finite budgets, yet decisions to deny coverage for an expensive drug that might extend a patient's life inevitably provoke anguish and controversy.`
  },
  {
    id: 'health-26', cat: 'health', level: 'B2',
    title: 'Noise and Your Health',
    body: `Traffic, aircraft, construction work and loud neighbours are often treated as mere annoyances. However, a growing body of research suggests that chronic exposure to noise can have serious effects on health, well beyond the risk of hearing damage.

When we hear a sudden or persistent loud sound, the body reacts as it would to a threat, releasing stress hormones and raising the heart rate and blood pressure. This happens even during sleep, when we may not consciously wake up. Over years, such repeated stress responses are associated with an increased risk of high blood pressure and heart disease. Environmental agencies estimate that long-term exposure to traffic noise contributes to a significant number of cases of heart disease every year.

Noise also affects children's learning. Studies of schools located near busy airports have found that pupils tend to have poorer reading skills and memory than those in quieter areas.

Solutions exist at different levels. Cities can reduce speed limits, use quieter road surfaces and plant trees as natural barriers. Building regulations can require better sound insulation. Individuals can use earplugs or white noise to protect their sleep, though these are only partial solutions to a problem that is largely environmental.`
  },
  {
    id: 'biz-13', cat: 'biz', level: 'A2',
    title: 'My Sister\u2019s Bakery',
    body: `My sister Olga always loved baking. When she was a child, she made cakes for every family birthday. Two years ago she opened her own small bakery.

Her day starts very early. She gets up at four o'clock and starts making bread at five. At seven the bakery opens, and people come to buy fresh bread and croissants before work.

At first, it was difficult. She didn't have many customers, and she worked fourteen hours a day. But people liked her bread and told their friends. Now there is often a queue outside in the morning.

Olga has two workers now. She also sells cakes for weddings and birthdays. She is always tired, but she is happy. "It's hard work," she says, "but I love it. And the bakery always smells wonderful."`
  },
  {
    id: 'biz-14', cat: 'biz', level: 'A2',
    title: 'Online Shopping',
    body: `Ten years ago, I bought everything in shops. Now I buy most things online: clothes, books, electronics and even food.

Online shopping has many advantages. I can shop at any time, even at midnight in my pyjamas. I can compare prices on different websites in a few minutes. And the shopping comes to my door, so I don't need to carry heavy bags.

But there are some problems too. Sometimes clothes look different in real life, or they are the wrong size, so I have to send them back. Once I ordered a blue jacket and got a pink one! Delivery can also be slow.

I still like going to real shops sometimes, especially bookshops. I like to touch the books and talk to the people who work there. And I want small local shops to stay open in my town.`
  },
  {
    id: 'biz-15', cat: 'biz', level: 'A2',
    title: 'Pocket Money',
    body: `When I was a child, my parents gave me a little money every week. It was called pocket money. I got five euros every Saturday.

At first, I spent it all on sweets on the same day. Then I had nothing for the rest of the week. My father said, "If you want something bigger, you need to save."

I wanted a new football. It cost thirty euros. So I put my money in a box and didn't buy sweets. After six weeks I had enough money. I went to the shop with my father and bought the football myself. I was very proud.

Now I'm a father, and I give my daughter pocket money too. She has three boxes: one for spending, one for saving and one for giving to other people. I think it's a good way to learn about money.`
  },
  {
    id: 'biz-16', cat: 'biz', level: 'B1',
    title: 'How to Ask for a Pay Rise',
    body: `Many employees feel that they deserve a higher salary but never ask for one. They feel uncomfortable, fear rejection or hope that their manager will notice their hard work without being told. Unfortunately, this rarely happens.

Preparation is the key to a successful conversation. Before the meeting, make a list of your achievements over the past year: projects you completed, problems you solved, money you saved the company and new responsibilities you took on. Specific numbers are more convincing than general statements.

It is also important to research how much people in similar positions earn. Job websites and professional networks can give you a realistic idea of the market rate.

Choose the right moment. Asking during an annual review or after a successful project is better than during a stressful period or just after the company has announced bad financial results.

During the meeting, be calm and confident, and focus on your value to the company rather than your personal needs. If the answer is no, ask what you would need to achieve to get a raise in the future, and agree on a date to discuss it again.`
  },
  {
    id: 'biz-17', cat: 'biz', level: 'B1',
    title: 'Credit Cards: Friend or Enemy?',
    body: `A credit card can be a very useful tool. It allows you to pay for things online, book hotels and rent cars, and many cards offer extra benefits such as travel insurance or cashback. However, it can also become a dangerous trap.

When you pay with a credit card, you are borrowing money from the bank. If you pay back the full amount by the due date each month, you usually pay no interest at all. The problem starts when you only pay the minimum amount. Then the bank charges interest on the rest, often at a very high rate. Because interest is added to the debt, it can grow surprisingly quickly.

For example, if you owe a thousand euros and pay only a small minimum amount each month, it may take years to pay it back, and you might pay hundreds of euros in interest.

Financial advisers recommend a few simple rules. Use a credit card only for things you could afford to pay for with cash. Set up an automatic payment of the full balance every month. And never use a credit card to withdraw cash from an ATM, because the fees are usually very high.`
  },
  {
    id: 'biz-18', cat: 'biz', level: 'B1',
    title: 'The Power of Compound Interest',
    body: `Albert Einstein is often quoted as saying that compound interest is the eighth wonder of the world. There is no evidence that he ever said it, but the idea behind the quote is true: compound interest is one of the most powerful forces in personal finance.

Simple interest is paid only on the money you originally put in. Compound interest is paid on your original money plus the interest you have already earned. In other words, your interest starts earning its own interest.

Imagine two friends. Anna starts saving one hundred euros a month at the age of twenty-five and stops at thirty-five. Boris starts at thirty-five and saves the same amount every month until he is sixty-five. If both earn an average return of seven percent per year, Anna, who saved for only ten years, may end up with a similar or even larger amount at sixty-five than Boris, who saved for thirty years. The reason is time: her money had many more years to grow.

The lesson is simple: start saving as early as possible, even if the amounts are small.`
  },
  {
    id: 'biz-19', cat: 'biz', level: 'B2',
    title: 'What Do Central Banks Do?',
    body: `Central banks rarely attract public attention, yet their decisions affect the price of a mortgage, the value of savings and even the likelihood of losing one's job. Understanding their role helps make sense of economic news.

The main task of most central banks is to keep prices stable, which usually means keeping inflation close to a target, typically around two percent. Their principal tool is the interest rate at which commercial banks can borrow money from them. When inflation is too high, the central bank raises this rate. Loans become more expensive, people and businesses borrow and spend less, and price growth slows. When the economy is weak, the bank lowers rates to encourage borrowing and investment.

During severe crises, central banks have also used less conventional tools, such as buying large quantities of government bonds to inject money into the financial system, a policy known as quantitative easing.

Most modern central banks are independent from the government. The idea is that decisions about interest rates should be based on economic data, not on political pressure before elections. This independence is sometimes criticised, however, because unelected officials make decisions with enormous consequences for ordinary people.`
  },
  {
    id: 'biz-20', cat: 'biz', level: 'B2',
    title: 'The Subscription Economy',
    body: `Music, films, software, cloud storage, meal kits, razors, cars and even socks: it sometimes seems that almost everything can now be bought as a monthly subscription. Businesses have embraced this model enthusiastically, and for understandable reasons.

From a company's point of view, subscriptions provide a predictable, recurring income instead of unpredictable one-off sales. They also create a long-term relationship with customers, generating valuable data about their preferences. Investors tend to value subscription businesses highly for exactly these reasons.

For consumers, subscriptions offer convenience and lower upfront costs. Instead of paying a large sum for software, you pay a small amount each month and always have the latest version.

However, the model has a darker side. Small monthly payments are easy to forget, and many people pay for services they rarely use. Some companies make cancellation deliberately difficult, hiding the option deep in their websites or requiring a phone call. Regulators in several countries have responded with rules requiring that cancelling a subscription be as easy as signing up. Consumer advisers recommend reviewing bank statements every few months and cancelling anything you no longer need.`
  },
  {
    id: 'biz-21', cat: 'biz', level: 'B2',
    title: 'Negotiation Basics',
    body: `Whether you are buying a car, discussing a salary or agreeing a contract with a supplier, negotiation is an everyday skill. Many people think of it as a battle in which one side wins and the other loses, but experienced negotiators often see it differently.

One influential approach recommends focusing on interests rather than positions. A position is what someone says they want; an interest is the reason behind it. Two people arguing over an orange may each demand the whole fruit, but if one wants the juice and the other the peel for baking, both can get exactly what they need. Asking "why?" often reveals such opportunities.

Another key concept is the best alternative to a negotiated agreement, sometimes abbreviated as BATNA. Before negotiating, you should know what you will do if no agreement is reached. If you have a good alternative, such as another job offer, you can negotiate with confidence and walk away from a bad deal.

Anchoring also plays an important role. The first number mentioned tends to influence the rest of the discussion, so it is often advantageous to make the first offer, provided you have done your research and the offer is ambitious but realistic.`
  },
  {
    id: 'biz-22', cat: 'biz', level: 'C1',
    title: 'The Rise and Risks of Cryptocurrencies',
    body: `When an anonymous developer published the design for a peer-to-peer electronic cash system in 2008, few could have predicted that it would spawn an industry valued, at its peaks, in trillions of dollars. The underlying innovation, a distributed ledger known as a blockchain, allowed participants who did not trust one another to agree on a shared record of transactions without relying on a central authority such as a bank.

Advocates regard cryptocurrencies as a technological and political breakthrough: a form of money resistant to censorship and government manipulation, capable of providing financial services to people excluded from conventional banking and of enabling new forms of decentralised organisation. In countries experiencing hyperinflation or capital controls, some citizens have indeed turned to digital assets as a store of value or means of transferring funds abroad.

Sceptics point to a less flattering record. Prices have proved extraordinarily volatile, undermining the case for cryptocurrencies as everyday money. The sector has been marred by spectacular collapses of exchanges and lending platforms, often exposing customers to devastating losses, alongside frauds and thefts. The energy consumption of certain blockchains, though reduced by technical changes in some networks, has drawn environmental criticism, and anonymity has facilitated ransomware payments and money laundering.

Regulators have gradually moved from bewilderment to engagement, introducing licensing regimes and consumer protection rules. Meanwhile, numerous central banks are exploring digital currencies of their own, which would adopt some of the technology while discarding its founding anti-establishment ethos.`
  },
  {
    id: 'biz-23', cat: 'biz', level: 'C1',
    title: 'Corporate Greenwashing',
    body: `As consumers and investors have become increasingly concerned about climate change and environmental degradation, companies have rushed to present themselves as sustainable. Advertisements feature verdant landscapes, packaging proclaims products to be "eco-friendly" or "carbon neutral", and corporate reports are replete with ambitious pledges. Not all of these claims withstand scrutiny, and the practice of exaggerating or misrepresenting environmental credentials has acquired a name: greenwashing.

Greenwashing takes many forms. Vague terms such as "natural" or "green" may carry no defined meaning. A company may highlight a single sustainable product line while its core business remains highly polluting. Claims of carbon neutrality have frequently relied on the purchase of offsets, such as credits for forest protection, whose genuine climate benefit investigations have called into question. Long-term "net zero" targets may be announced without credible interim milestones.

Regulators have begun to respond. Advertising authorities in several countries have banned misleading environmental claims, and new rules in some jurisdictions require that such claims be substantiated by evidence and prohibit generic statements that cannot be verified. Investment funds marketed as sustainable face increasing scrutiny over whether their holdings justify the label.

Some observers warn of an unintended consequence, sometimes called "greenhushing": companies that fear accusations may choose to say nothing about genuine environmental efforts, depriving consumers and investors of useful information.`
  },
  {
    id: 'biz-24', cat: 'biz', level: 'C1',
    title: 'Globalisation in Retreat?',
    body: `For several decades following the end of the Cold War, the trajectory of the world economy appeared clear. Trade barriers fell, supply chains stretched across continents, and the share of global output traded across borders rose steadily. Manufacturers located each stage of production wherever it could be performed most cheaply, and consumers benefited from falling prices for a vast array of goods.

A succession of shocks has since prompted a reassessment. The global financial crisis dented the growth of trade; a pandemic exposed the fragility of supply chains when shortages of everything from masks to semiconductors disrupted production worldwide; and rising geopolitical tensions have led governments to treat economic interdependence as a vulnerability rather than a source of stability. Terms such as "reshoring", "nearshoring" and "friend-shoring" have entered the business lexicon, describing efforts to move production home, closer to home or to politically aligned countries.

Whether this amounts to deglobalisation is debated. Aggregate trade volumes have proved more resilient than many predicted, and services and data flows continue to expand rapidly. What seems to be emerging is less a retreat than a reconfiguration, with supply chains reorganised around considerations of security and resilience as well as cost.

Economists caution that this shift carries a price. Redundant capacity and diversified suppliers are more expensive than lean, concentrated production, and those costs are likely to be borne, at least in part, by consumers.`
  },
  {
    id: 'sci-13', cat: 'sci', level: 'A2',
    title: 'Penguins',
    body: `Penguins are birds, but they can't fly. Their wings are short and strong, like flippers. They use them to swim very fast under the water. Some penguins can swim at thirty kilometres per hour!

Most penguins live in the south of the world. The biggest penguin is the emperor penguin. It lives in Antarctica, the coldest place on Earth. It can be more than one metre tall.

Emperor penguins have a very interesting family life. The mother lays one egg and goes to the sea to eat. The father stays and keeps the egg warm on his feet for about two months. In this time, he doesn't eat anything! The fathers stand together in big groups to stay warm in the terrible wind.

When the baby comes out of the egg, the mother comes back with food. Then the father can finally go to the sea and eat.`
  },
  {
    id: 'sci-14', cat: 'sci', level: 'A2',
    title: 'Rain and Clouds',
    body: `Where does rain come from? The answer is the sun and the sea.

When the sun shines, it warms the water in seas, rivers and lakes. Some of the water becomes a gas called water vapour and goes up into the air. We can't see it.

High in the sky, the air is cold. There, the water vapour becomes very small drops of water. Millions of these drops together make a cloud.

In the cloud, the small drops join together and become bigger and heavier. When they are too heavy, they fall to the ground as rain. If the air is very cold, they fall as snow.

The rain goes into rivers and back to the sea. Then the sun warms the water again, and everything starts again. Scientists call this the water cycle. The water you drink today is millions of years old!`
  },
  {
    id: 'sci-15', cat: 'sci', level: 'A2',
    title: 'The Biggest Animal in the World',
    body: `What is the biggest animal in the world? It is not an elephant or a dinosaur. It is the blue whale.

A blue whale can be thirty metres long. That's as long as three buses! It can weigh more than one hundred and fifty tonnes. Its heart is as big as a small car.

But this giant eats very small animals. Its favourite food is krill, small animals that look like little shrimps. A blue whale can eat about four tonnes of krill every day.

Blue whales are also very loud. They "sing" to each other, and other whales can hear them hundreds of kilometres away.

In the past, people hunted blue whales, and there were very few left. Now hunting them is illegal in most of the world, and slowly there are more blue whales in the oceans again.`
  },
  {
    id: 'sci-16', cat: 'sci', level: 'B1',
    title: 'How Birds Find Their Way',
    body: `Every autumn, billions of birds leave their summer homes and fly thousands of kilometres to warmer places. In spring, many of them return to exactly the same place, sometimes even the same tree. How do they find their way without maps?

Scientists believe that birds use several different "compasses". Many birds that fly during the day use the position of the sun. Birds that fly at night can navigate by the stars; experiments in planetariums showed that young birds learn the pattern of stars around the North Star.

Perhaps the most amazing ability is that many birds can sense the Earth's magnetic field. Researchers are still studying exactly how this works. One theory suggests that special molecules in birds' eyes allow them to "see" magnetic lines.

Birds also use landmarks such as coastlines, rivers and mountains, and some species may even use smells.

Migration is extremely dangerous. Birds must cross deserts and seas, avoid storms and find food on the way. Light pollution in cities is a growing problem, because bright lights can confuse birds flying at night.`
  },
  {
    id: 'sci-17', cat: 'sci', level: 'B1',
    title: 'Earthquakes',
    body: `The surface of the Earth is not one solid piece. It is broken into huge plates, like a cracked eggshell, which move very slowly, a few centimetres a year, about as fast as your fingernails grow.

In some places, plates push against each other, pull apart or slide past each other. Usually, the rocks at the edges are stuck. Pressure builds up over many years until, suddenly, the rocks break and move. This releases enormous energy in waves that shake the ground. That is an earthquake.

Most earthquakes are too small for people to feel. But strong ones can destroy buildings, bridges and roads. When an earthquake happens under the sea, it can cause a tsunami, a series of giant waves that can travel across an entire ocean.

Scientists cannot yet predict exactly when an earthquake will happen. However, they know which regions are at risk. In countries such as Japan and Chile, buildings are designed to move with the ground instead of breaking, and children practise what to do during an earthquake at school: drop to the ground, take cover under a table and hold on.`
  },
  {
    id: 'sci-18', cat: 'sci', level: 'B1',
    title: 'Why Do Leaves Change Colour?',
    body: `Every autumn, forests in many parts of the world turn yellow, orange and red. It is one of the most beautiful natural shows on Earth. But why does it happen?

During spring and summer, leaves are green because they contain a lot of chlorophyll. This substance helps plants use sunlight to make food from water and carbon dioxide. Leaves also contain yellow and orange substances, but there is so much green chlorophyll that we cannot see them.

In autumn, the days become shorter and colder. Trees prepare for winter by stopping food production. The chlorophyll breaks down, and the green colour disappears. Suddenly, the yellow and orange colours that were hidden all summer become visible.

Red colours are different. Some trees, such as certain maples, actually produce new red substances in autumn. Scientists think they may protect the leaves from strong sunlight while the tree takes back useful nutrients.

The weather affects how bright the colours are. Sunny days and cool, but not freezing, nights usually produce the most spectacular autumn colours.`
  },
  {
    id: 'sci-19', cat: 'sci', level: 'B2',
    title: 'Black Holes',
    body: `A black hole is a region of space where gravity is so strong that nothing, not even light, can escape. The idea sounds like science fiction, yet black holes are now among the most intensively studied objects in astronomy.

Most black holes form when very massive stars reach the end of their lives. When such a star runs out of fuel, it can no longer support itself against its own gravity and collapses. If enough mass is squeezed into a small enough space, a black hole is born. The boundary beyond which escape is impossible is called the event horizon.

Black holes cannot be seen directly, but they reveal themselves through their effects on their surroundings. Gas falling towards a black hole heats up and emits powerful radiation. Stars orbiting an invisible object at tremendous speed betray its presence. At the centre of our own galaxy, astronomers have tracked stars orbiting a supermassive black hole about four million times the mass of the Sun.

In recent years, two remarkable achievements have transformed the field: the detection of gravitational waves from colliding black holes and the first images showing the shadow of a black hole against glowing gas around it.`
  },
  {
    id: 'sci-20', cat: 'sci', level: 'B2',
    title: 'The Mystery of Sleep in Animals',
    body: `Almost every animal that scientists have studied sleeps in some form, from elephants to fruit flies and even jellyfish, which do not have a brain at all. This suggests that sleep is an extremely ancient and essential function, even though it leaves animals vulnerable to predators.

The ways in which animals sleep vary enormously. Giraffes may sleep for less than two hours a day, often in short naps, while some bats sleep for around twenty hours. Dolphins and some birds can sleep with one half of their brain at a time, keeping the other half awake to breathe, watch for danger or continue flying. Frigatebirds, which spend weeks over the ocean, have been recorded sleeping in flight for a few seconds at a time.

Why sleep is so important remains a subject of intense research. Leading theories suggest that it helps the brain consolidate memories, clear away waste products that build up during waking hours, save energy and repair tissues. It may serve different purposes in different species.

Studying animals can help scientists understand human sleep disorders, and the humble fruit fly has been particularly useful in identifying genes that control sleep patterns.`
  },
  {
    id: 'sci-21', cat: 'sci', level: 'B2',
    title: 'Plastic in the Ocean',
    body: `Every year, millions of tonnes of plastic waste end up in the world's oceans. Some of it is visible: bottles on beaches, abandoned fishing nets and floating bags. Much of the problem, however, is invisible.

Over time, sunlight, waves and salt break plastic objects into ever smaller pieces. Fragments smaller than five millimetres are known as microplastics. They have been found everywhere scientists have looked: in deep ocean trenches, in Arctic ice, in the stomachs of fish and seabirds, and even in human blood and drinking water.

The effects on wildlife are well documented. Turtles mistake plastic bags for jellyfish, seabirds feed plastic fragments to their chicks, and marine mammals become entangled in discarded nets. The consequences of microplastics for human health are still being investigated, and researchers caution against drawing conclusions too early.

Cleaning up the oceans is extremely difficult, because most plastic is spread over vast areas or has sunk below the surface. Experts therefore emphasise prevention: reducing single-use plastic, improving waste collection in countries where much plastic currently enters rivers, and designing products that are easier to recycle. Negotiations on an international agreement to limit plastic pollution have been taking place, though reaching consensus has proved difficult.`
  },
  {
    id: 'sci-22', cat: 'sci', level: 'C1',
    title: 'The Mystery of Dark Matter',
    body: `One of the most humbling discoveries of modern cosmology is that the ordinary matter making up stars, planets and people accounts for only a small fraction of the universe's contents. The remainder appears to consist of two mysterious components: dark energy, thought to drive the accelerating expansion of the cosmos, and dark matter, which seems to outweigh ordinary matter by a factor of roughly five.

The evidence for dark matter is indirect but compelling. In the 1970s, astronomers measuring the rotation of galaxies found that stars at their outer edges orbit far faster than the visible mass could account for; without additional, unseen mass, these galaxies should fly apart. Further support comes from gravitational lensing, the bending of light by massive objects, and from detailed measurements of the faint radiation left over from the early universe.

What dark matter actually is remains unknown. The leading hypothesis has long held that it consists of as yet undiscovered particles that interact with ordinary matter through gravity but scarcely, if at all, through other forces. Extraordinarily sensitive detectors, installed deep underground to shield them from cosmic radiation, have spent years waiting for the rare collision that would reveal such a particle. So far, they have found nothing.

This persistent silence has encouraged some physicists to explore alternative explanations, including modifications to the laws of gravity at very large scales. Most cosmologists, however, still consider dark matter the more successful framework.`
  },
  {
    id: 'sci-23', cat: 'sci', level: 'C1',
    title: 'Gene Editing and the Limits of Intervention',
    body: `The development of CRISPR-based gene editing in the early 2010s placed in scientists' hands a tool of unprecedented precision and accessibility. Adapted from a defence mechanism that bacteria use against viruses, the technique allows researchers to cut DNA at a chosen location and to disable, correct or insert genes with an ease that earlier methods could not approach. Its inventors were awarded a Nobel Prize within a decade.

Medical applications have advanced rapidly. A therapy for sickle cell disease, in which patients' own blood stem cells are edited and then reinfused, has received regulatory approval in several countries, offering a potential cure for a painful inherited disorder. Researchers are investigating treatments for a range of other genetic conditions, as well as certain cancers.

These somatic therapies, which affect only the treated individual, are broadly accepted in principle. Far more contentious is germline editing, which alters embryos, eggs or sperm so that changes are inherited by future generations. When a researcher announced the birth of twins whose genomes had been edited as embryos, the scientific community reacted with near-universal condemnation, and the researcher was subsequently imprisoned. Critics objected not only to the unknown safety risks but also to the absence of genuine medical need and meaningful consent.

The episode intensified debate about whether, and under what conditions, heritable editing could ever be justified, and about the prospect that therapeutic applications might shade gradually into enhancement.`
  },
  {
    id: 'sci-24', cat: 'sci', level: 'C1',
    title: 'Tipping Points in the Climate System',
    body: `Much public discussion of climate change implicitly assumes a gradual, roughly proportional relationship between emissions and their consequences: each additional tonne of carbon dioxide adds a little more warming and a little more damage. Climate scientists have increasingly drawn attention to a more unsettling possibility, namely that parts of the Earth system may respond abruptly and irreversibly once certain thresholds are crossed.

Several such tipping elements have been identified. The ice sheets of Greenland and West Antarctica could pass a point beyond which their disintegration becomes self-sustaining, committing the world to metres of sea-level rise over coming centuries. The Amazon rainforest, already stressed by deforestation and drought, might shift towards a drier savannah-like state, releasing vast quantities of stored carbon. Thawing permafrost could emit methane and carbon dioxide accumulated over millennia, and a major system of ocean currents in the Atlantic shows signs of weakening, with potentially dramatic consequences for regional climates.

Considerable uncertainty surrounds the precise thresholds and timescales involved, and some scientists caution against framing that might foster fatalism. Nevertheless, there is concern that some thresholds could lie within the range of warming the world is currently on course to reach, and that tipping elements may interact, with one cascade triggering another.

The concept underscores a basic asymmetry: whereas emissions can, in principle, be reduced at any time, some of the changes they set in motion may be impossible to reverse on any timescale relevant to human civilisation.`
  }
];
