'use strict';
// Each stop links to an indexed event. Prompts, diagrams and links across novels are editorial.
const threads=[
 {
  name:['机器人法则','Robot laws'],
  question:['速必敌为什么一直绕圈？','Why does Speedy run in circles?'],
  intro:['水星采矿站的光电池快撑不住了。工程师多诺凡派机器人速必敌去采硒。地图上，速必敌离硒矿池始终一样远。','The solar cells at a Mercury mining station are failing. Donovan sends the robot Speedy for selenium. The tracking dots all lie at the same distance from the pool.'],
  ask:['如果把矿池附近变得更危险，它会怎样？','What would happen if the pool became more dangerous?'],
  options:[['往外挪，继续绕圈','Move outward and keep circling'],['直接回到基地','Return to the station']],
  answer:0,
  feedback:['避险的冲动把它推远，可采硒的命令仍在。走远一点，危险减弱，命令又把它拉回来。试着调节图中的危险范围。','Self-preservation pushes it away, but its order still stands. Farther out the danger fades and the order draws it back. Try the hazard control in the diagram.'],
  steps:[
   ['08-07','信号还在移动','A moving signal','多诺凡只是随口交代了一句。速必敌必须服从，可它也有保护自己的义务。离矿池越近，腐蚀性气体对它越危险。','Donovan gave the order casually. Speedy must obey, but it must also protect itself. The closer it gets to the pool, the greater the danger from corrosive gas.'],
   ['08-08','两条法则相持','Two rules pull against each other','第二法则让它靠近，第三法则让它退后。它停在两种冲动相抵的距离上，却仍能沿圆周奔跑。工程师们试过加大危险，结果只改变了它绕圈的位置。','The Second Law draws it in and the Third pushes it back. At the balance point it can still move sideways. The engineers increase the danger and merely shift the circle.'],
   ['08-08','鲍尔走出阴影','Powell steps into the sun','鲍尔冒险走到烈日下。现在有一个人需要救援，第一法则压倒了另两条，速必敌直奔鲍尔。后来，多诺凡改用严厉的命令，派它去另一个矿池取回了硒。','Powell risks his life in full sunlight. The First Law takes priority when a person is in danger. Speedy runs to Powell. Later a firm order sends it to another pool, and it returns with selenium.']
  ]
 },
 {
  name:['贝莱的三桩案子','Baley’s cases'],
  question:['一个怕见天空的警探，怎样帮人类走出地球？','How does a detective afraid of the sky help Earth reach the stars?'],
  intro:['地球人挤在封闭的大城里。早期移民的后代住在五十个外世界，掌握着先进技术。现在，一位来自外世界的科学家在地球遇害了。','Earth’s people live packed into enclosed Cities. Fifty long-settled worlds command advanced technology. Now one of their scientists has been killed on Earth.'],
  ask:['贝莱破案之外，地球最怕失去什么？','Besides solving a murder, what is at stake for Earth?'],
  options:[['独占机器人技术的地位','A monopoly on robots'],['与外世界谈判的机会','A chance to negotiate']],
  answer:1,
  feedback:['技术优势在太空族一边。案件若被解释成地球人的敌意，地球更难争取自己向外移民的机会。','The Spacers have the technological advantage. If the murder signals hostility from Earth, Earth’s chances of negotiating its own expansion shrink.'],
  steps:[
   ['09-02','地球 · 被迫搭档','Earth · An unwanted partner','警探贝莱被要求同丹尼尔一起查案。这个搭档看上去和人一模一样，名字前的“机”却提醒贝莱，他得信任一台机器。','Baley must investigate with Daneel. His partner looks human, but the R. in his name tells Baley that he will have to trust a robot.'],
   ['09-07','谁来开拓下一个世界？','Who will settle the next world?','太空族科学家法斯陀夫想让地球人自己开拓新家园。他们有足够的人手，却得先敢于走出大城，还要愿意同机器人合作。','Fastolfe wants Earth to found its own colonies. It has enough people, but they must first brave the open air and learn to work with robots.'],
   ['10-13','索拉利 · 走到室外','Solaria · Out in the open','第二桩命案把贝莱带到一个人们互不见面、由机器人打理一切的世界。他得克服自己对户外的恐惧才能调查。回到地球，他决定带别人一起练习。','A second murder takes Baley to a world where people avoid meeting and robots handle the work. He must face the outdoors to investigate. Back on Earth he decides to help others do the same.'],
   ['11-12','奥罗拉 · 争到出发权','Aurora · Permission to leave','第三桩案件威胁到支持地球移民的法斯陀夫。贝莱在听证会上扭转局势，地球终于有机会自行殖民，还能得到技术帮助。','The third case threatens Fastolfe, the advocate for Earth’s settlers. Baley turns the hearing around, securing the possibility of independent settlement with technical support.'],
   ['12-01','地球 · 缺的是船了','Earth · Now they need ships','移民计划起初无人问津，后来想出发的人多得来不及造船。从第一起命案到移民潮，贝莱争取的是让普通人也能做这个选择。','Few take up the offer at first. Eventually ships cannot be built fast enough. Across three cases Baley has helped put a choice within reach of ordinary people.']
  ]
 },
 {
  name:['帝国的形成','Rise of Empire'],
  question:['地球怎样从人类的家乡变成帝国的边陲？','How does humanity’s home become an imperial backwater?'],
  intro:['帝国三部曲的主角彼此并不认识。把三本书放在一起看，每次都问同一个问题，谁有权决定一颗行星的命运？','The Empire novels have different protagonists. Read them side by side and ask the same question each time. Who decides the fate of a planet?'],
  ask:['要看出权力的转移，最值得追踪什么？','Which clue best traces the shift in power?'],
  options:[['谁能调动资源和军队','Control of resources and fleets'],['谁最早住在地球上','Who lived on Earth first']],
  answer:0,feedback:['起源能留下文化记忆，调动其他星球的能力却会改变。下面的连线比较三个时期，不表示三场危机彼此引发。','Origins leave cultural memories. The power to mobilize other worlds changes hands. The links compare periods, without implying that one crisis caused the next.'],
  steps:[
   ['13-02','众王国 · 一次逃亡','Kingdoms · A fugitive','拜伦在地球读书，父亲却在遥远的星云众王国被捕。他能否回家，要看占领故乡的太暴人。此时银河各地还有各自的统治者。','Biron studies on Earth, but his father is arrested in the distant Nebular Kingdoms. The Tyranni occupying his homeland control whether he can return. Different regions still answer to different powers.'],
   ['14-11','川陀 · 一笔交易','Trantor · A bargain','萨克靠弗罗伦纳出产的珍贵纤维发财。一旦当地太阳爆发，种植园和居民都会毁灭。科学家提议由正在扩张的川陀接手，因为疏散整颗星球需要巨大的运输能力。','Sark grows rich from Florina’s fiber. A stellar eruption would destroy the fields and the people. A scientist suggests bringing in the expanding Trantorian state. Moving a planet’s population requires enormous transport capacity.'],
   ['15-03','地球 · 一个待证的假说','Earth · A disputed origin','银河已经有了统一帝国，地球由帝国行政官监管。考古学家艾伐丹相信这里是所有人的故乡，同行却把它当成还需要证据的假说。','The Galaxy now has an empire, and Earth has an imperial procurator. Archaeologist Arvardan believes this is everyone’s home world. His colleagues still need convincing.'],
   ['15-12','谁能替地球作决定？','Who decides for Earth?','地球人不愿集体迁走，选择修复遭到污染的土地。洁净的土壤从银河各处运来。曾经输送移民的星球，如今靠移民后代的援助重建。','Earth’s people choose reclamation over evacuation. Clean soil arrives from across the Galaxy. The world that once sent out settlers now rebuilds with help from their descendants.']
  ]
 },
 {
  name:['谢顿计划','Seldon’s plan'],
  question:['谢顿为什么要把一群学者送到银河边缘？','Why send scholars to the edge of the Galaxy?'],
  intro:['这条线按故事时间走。先读第 4、5 卷，再跳到第 1 卷《基地》开篇的审判，最后回到第 5 卷《迈向基地》的尾声。','Follow the story in time. Start with volumes 4 and 5, jump to the trial that opens volume 1, Foundation, then return to the epilogue of volume 5, Forward the Foundation.'],
  ask:['心理史学首先能回答哪道题？','Which question can psychohistory tackle?'],
  options:[['明天谁会刺杀皇帝？','Who will attack the Emperor tomorrow?'],['长期动荡会怎样影响帝国？','How could prolonged unrest affect the Empire?']],
  answer:1,feedback:['谢顿计算的是庞大人群的反应。个体难以预测，不等于几万亿人的行为没有规律。','Seldon studies vast populations. One unpredictable individual need not erase the patterns in the behavior of trillions.'],
  steps:[
   ['04-01','能算出未来吗？','Can the future be calculated?','谢顿在川陀提出了心理史学。人群足够大，社会发展就可能有可计算的趋势。但银河有数千万颗有人居住的星球，他从哪里取得足够的数据？','Seldon proposes psychohistory on Trantor. Vast populations may follow predictable trends. But how can he study tens of millions of inhabited worlds?'],
   ['04-13','把首都当成小银河','A galaxy in miniature','谢顿逃亡时走遍川陀风俗迥异的行政区。这些地区共享一颗行星，又各有自己的规则。他终于有了能亲自观察和检验理论的样本。','In flight, Seldon moves between districts with radically different customs. They share a planet but follow different rules. Here is a sample he can study in person.'],
   ['05-10','两座基地的分工','Two different tasks','到了晚年，谢顿要解决的新问题是自己去世以后谁来纠正计划的偏差。他设想由一群人保存科学知识，另一群人暗中监测历史。','Aging, Seldon asks who can correct the plan after he dies. He imagines one group preserving scientific knowledge and another quietly monitoring history.'],
   ['01-03','庭审 · 三万年与一千年','Trial · 30,000 years or 1,000','谢顿在庭上承认帝国会衰亡。他想改变的是衰亡以后。若有人保住知识，重建文明也许只需一千年，原本可能需要三万年。','At his trial Seldon concedes that the Empire will fall. He wants to change what follows. Preserving knowledge could shorten the recovery from thirty thousand years to one thousand.'],
   ['01-04','流放也是一次部署','Exile as a strategy','帝国不愿让危言耸听的学者留在首都，决定把他们送去端点星。谢顿早已选好那里。远离川陀，学者们才能避开旧政权中心的争斗。','The government wants the alarming scholars out of the capital and sends them to Terminus. Seldon has already chosen it, far from the struggles at the old center of power.'],
   ['05-14','两年后 · 盖尔带来录像','Two years later · Gaal delivers the recordings','故事又接回《迈向基地》。盖尔把谢顿预录的影像装进穹窿。未来的人见到的是老人事先留下的判断，他不能听到现场的问题。','The story returns to Forward the Foundation. Gaal installs the recordings in the Vault. Its future audiences will hear an earlier prediction from a man who cannot hear their questions.']
  ]
 },
 {
  name:['基地的生存','Survival'],
  question:['一颗连金属都缺的星球，怎么挡住四个王国？','How can a world without metal stand up to four kingdoms?'],
  intro:['端点星上的学者专心编百科全书。邻国想来驻军，理事会还在等皇帝保护。市长哈定先看了一眼地图。','The scholars on Terminus are writing an encyclopedia. A neighbor wants to station troops there. The Board waits for imperial protection. Mayor Hardin studies the map.'],
  ask:['如果一个王国独占基地的技术，谁最担心？','Who most fears one kingdom taking the Foundation’s technology?'],
  options:[['其余三个王国','The other three kingdoms'],['遥远的帝国首都','The distant imperial capital']],
  answer:0,feedback:['邻国彼此竞争。任何一国独占基地的技术，其余三国都会吃亏。哈定可以利用这种顾虑。','The kingdoms compete. If one monopolizes the technology, the other three lose ground. That concern gives Hardin leverage.'],
  steps:[
   ['01-05','一座没有矿山的基地','A Foundation without mines','安纳克里昂提出驻军要求。学者们相信帝国特许状，哈定却想弄清楚，眼下还有谁愿意为端点星出头。','Anacreon wants a garrison. While the scholars put their faith in a charter, Hardin asks who still has a reason to defend Terminus.'],
   ['01-08','让三国去拦第四国','Three kingdoms check the fourth','安纳克里昂出兵后，另外三国联合施压，迫使它撤军。哈定提醒各国，谁独占基地的核能技术，谁就能压倒其他三个对手。','After Anacreon lands troops, its rivals force a withdrawal. Hardin shows them the one prize none will leave to a rival, the Foundation’s nuclear expertise.'],
   ['01-10','三十年后 · 谁能开动军舰？','Thirty years later · Who runs the ship?','哈定让基地训练的教士掌管各国的关键技术。温尼斯下令攻击时，教士切断能源。武器握在国王手里，使用它的人却另有所忠。','Priests trained by the Foundation run vital systems across the kingdoms. When Wienis orders an attack they cut the power. The king owns the weapons, but their operators owe allegiance elsewhere.'],
   ['01-16','马洛 · 每一间厨房都是前线','Mallow · A front in every kitchen','到了行商马洛的时代，科瑞尔不让教士进门，却愿意买基地产品。开战后零件断供，机器陆续损坏。马洛等了三年，等到对手投降。','Korell bars the priests but buys the Foundation’s goods. War cuts off spare parts. Machines break down one by one. Trader Hober Mallow waits three years for surrender.']
  ]
 },
 {
  name:['骡与第二基地','The Mule'],
  question:['谢顿算准了将军，为什么没算准骡？','Why did Seldon foresee the general’s defeat but miss the Mule?'],
  intro:['谢顿的计划预测基地能够存活。几百年后，帝国将军里欧思决定挑战这则预言。','Seldon’s plan predicts that the Foundation will survive. Centuries later an imperial general wants to prove him wrong.'],
  ask:['将军越能打胜仗，谁越可能阻止他？','Who might want a victorious general stopped?'],
  options:[['盼他取胜的士兵','Soldiers counting on victory'],['担心皇位的皇帝','An emperor worried about his throne']],
  answer:1,feedback:['皇帝需要能打仗的将军，也得防备手握重兵的功臣。谢顿可以把这种矛盾算进模型。','An emperor needs a winning general and fears a celebrated commander with an army. Seldon can model that tension.'],
  steps:[
   ['02-02','强将挑战一位死者','A general challenges a dead man','巴尔告诉里欧思，帝国无论何时出兵都会失败。里欧思有舰队、有经验，还能自己作决定，他不相信一个几百年前的人能算死自己的胜负。','Barr insists the Empire will lose whenever it attacks. Riose has a fleet, experience and a will of his own. He refuses to accept defeat at the hands of a long-dead mathematician.'],
   ['02-05','胜利让他变得危险','Victory makes him dangerous','里欧思节节获胜，皇帝却把他召回下狱。将军越成功，越像皇位的威胁。前线上的军事优势被后方的权力关系抵消了。','The winning general is recalled and imprisoned. Each victory makes him a greater threat to the throne. Politics at home cancels military strength at the front.'],
   ['02-09','穹窿放错了哪场战争？','Which war does the Vault predict?','谢顿的录像还在讲行商与基地的内战，实际上行商已放弃起义，骡的大军正逼近端点星。录像不可能更新，听众第一次当场听见计划出了错。','The recorded Seldon describes a civil war with the Traders. The revolt has been called off, and the Mule is closing in. The recording cannot update itself. The audience hears the error as it happens.'],
   ['02-13','贝泰为什么朝同伴开枪？','Why does Bayta shoot her friend?','端点星陷落后，贝泰夫妇带着心理学家米斯和小丑马巨擘逃到川陀。他们想向另一座基地求救。米斯在图书馆查到了第二基地的位置，正要说出地名，贝泰却开枪打死了他。她怀疑骡就在屋里。','After the fall of Terminus, Bayta and her husband flee to Trantor with the psychologist Ebling Mis and a jester, Magnifico. They need help. In the library, Mis finds the location of the Second Foundation. Just before he names it, Bayta shoots him dead. She suspects the Mule is in the room.'],
   ['02-14','一个人能改变许多人的意愿','One person changes many minds','贝泰指出，一路同行的小丑就是骡。他能改变人的感情，让敌人效忠，也让米斯拼命研究。贝泰一直真心善待小丑，骡舍不得改动她的感情。偏偏是她阻止了他。','Bayta identifies the jester as the Mule. By changing emotions he can make enemies loyal, and he has driven Mis to work to exhaustion. Bayta’s kindness was genuine, so the Mule left her mind alone. She alone was free to stop him.'],
   ['03-05','谁来修正偏差？','Who can correct the deviation?','骡没有放弃寻找第二基地。五年后，他追到罗珊。第二基地的领袖第一发言者告诉他，自己的手下已赶往骡的首都策动叛乱。骡一时绝望，来不及防备，发言者趁机消除了他的征服欲。','Five years later, the Mule’s search takes him to Rossem. The First Speaker, leader of the Second Foundation, tells him that agents are on their way to incite a revolt in his capital. Despair lowers the Mule’s defenses just long enough for the Speaker to remove his drive to conquer.']
  ]
 },
 {
  name:['寻找地球','Finding Earth'],
  question:['选完银河的未来，为什么还要追查它的过去？','Why search the past after choosing the Galaxy’s future?'],
  intro:['端点星的议员们正在为谢顿预言应验而庆祝。唯独议员崔维兹不放心。','The council on Terminus celebrates another of Seldon’s predictions coming true. Councilman Trevize has his doubts.'],
  ask:['一个受过巨大干扰的系统又回到原定轨道，能证明什么？','A disrupted system returns exactly to its predicted course. What does that prove?'],
  options:[['还得查清是否有人纠偏','We need to check for intervention'],['足以证明从来没人干预','Nobody could have intervened']],
  answer:0,feedback:['同一个结果可能来自预测准确，也可能来自有人照着预测调整现实。这是崔维兹的疑问。','An accurate prediction and someone steering events to match it can look identical. This is what troubles Trevize.'],
  steps:[
   ['06-01','一次过于准确的预言','A prediction too precise','几代人以前，征服者骡曾打乱谢顿计划。如今穹窿里的预言连首都选在哪里都算对了。崔维兹想追查究竟是谁在影响基地的决定。','Generations ago the Mule disrupted the plan. Now the Vault gets even the choice of capital right. Trevize wants to know who is influencing the Foundation.'],
   ['06-13','三种未来摆在面前','Three possible futures','第一基地倚重科技与舰队，第二基地想靠心灵力量引导社会，盖娅则希望把全银河联为共同意识。僵持之下，决定权落到崔维兹手里。','The First Foundation relies on technology and fleets, the Second on mental guidance. Gaia wants a shared galactic consciousness. In the deadlock the choice falls to Trevize.'],
   ['07-01','他需要一个理由','He needs a reason','崔维兹选择了盖娅的方向，却说不清自己的依据。偏偏人类故乡的记录又被抹去。他要查清谁在隐瞒过去，才能判断自己的决定是否可靠。','Trevize chose Gaia’s path but cannot explain his reasons. Records of humanity’s birthplace have vanished. He wants to know who concealed the past before he can trust his choice.'],
   ['07-09','用移民的去向倒推原点','Working backward from the colonies','历史学家裴洛拉特想到，如果最早的移民向四面八方散开，故乡就可能在移民世界的中间。这个猜想给飞船提供了一个可以搜索的区域。','Historian Pelorat reasons that if the first settlers spread out in all directions, home may lie near the center of their worlds. That gives the ship a region to search.'],
   ['07-14','月球 · 两条故事线重合','The Moon · The stories meet','在地球旁的月球上，崔维兹遇到了两万年前与贝莱办案的丹尼尔。藏起地球档案、推动盖娅诞生的，正是这个一直试图保护人类的机器人。','On the Moon, Trevize meets Daneel, Baley’s partner twenty thousand years earlier. The robot who tried to protect humanity helped create Gaia and hid Earth’s records.'],
   ['07-16','最后一个问题仍然敞开','The last question stays open','崔维兹担心人类有一天要面对银河外的智慧生命，团结起来或许才能生存。但身边的索拉利孩子菲龙，又让他怀疑该如何界定人类。','Trevize fears that humanity may need unity to face intelligence from another galaxy. The Solarian child Fallom, already beside him, makes him question where the boundary of humanity lies.']
  ]
 }
];
