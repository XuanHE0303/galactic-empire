'use strict';
// Chinese volume numbers identify this edition. Years refer to the first English books, not their serials.
const volumes = [null,
 ['基地','Foundation',1951],['基地与帝国','Foundation and Empire',1952],['第二基地','Second Foundation',1953],
 ['基地前奏','Prelude to Foundation',1988],['迈向基地','Forward the Foundation',1993],
 ['基地边缘','Foundation’s Edge',1982],['基地与地球','Foundation and Earth',1986],
 ['我，机器人','I, Robot',1950],['钢穴','The Caves of Steel',1954],['裸阳','The Naked Sun',1957],
 ['曙光中的机器人','The Robots of Dawn',1983],['机器人与帝国','Robots and Empire',1985],
 ['繁星若尘','The Stars, Like Dust',1951],['星空暗流','The Currents of Space',1952],['苍穹一粟','Pebble in the Sky',1950]
];
const chron = [8,9,10,11,12,13,14,15,4,5,1,2,3,6,7];
const eras=[null,
 ['机器人黎明','Dawn of Robots','一个孩子坚信自己的机器人朋友值得信任。大人们却想知道，当人类给出的规则互相冲突，机器人会听谁的？','A child trusts her robot without question. The adults have a harder question. When human rules collide, which one will a robot obey?',8],
 ['地球与太空族','Earth and the Spacers','地球人住进封闭的钢铁城市，最早离开的人却拥有整颗星球的旷野。一名怕见天空的警探，要和机器人搭档去那里破案。','Earth retreats into steel cities, while the first emigrants inherit open skies. A detective afraid of the outdoors must cross that divide with a robot at his side.',9],
 ['银河大扩张','The Great Expansion','几代人的远行，抵得过活了几百岁的人精心安排的未来吗？两名机器人要为一群尚未出生的人做出判断。','Can a few generations of voyagers outpace plans made by people who live for centuries? Two robots must decide on behalf of people yet unborn.',12],
 ['帝国的形成','Rise of Empire','星际王国争夺航路、资源与人心。权力渐渐向川陀汇聚，地球却连自己在人类历史中的位置都快要失去。','Kingdoms compete for routes, resources and loyalties. As power gathers on Trantor, Earth nearly loses its place in human memory.',13],
 ['帝国黄昏','Imperial Twilight','一个年轻数学家来川陀宣读论文。他刚刚证明预测历史在理论上可能，皇帝就想借一句预言，让人们照着预言行动。','A young mathematician visits Trantor to present a proof. Predicting history may be possible in theory. The Emperor wants a forecast that people will bring about themselves.',4],
 ['基地崛起','The Foundation','帝国的边缘，一群学者埋头编纂百科全书。等到邻国的军舰逼近，一个市长开始怀疑他们来此的真正理由。','On the imperial frontier, scholars compile an encyclopedia. As neighboring warships draw near, a mayor begins to question what the scholars are really there to do.',1],
 ['银河变局','The Plan Tested','一套靠统计规律预测未来的理论，可以算准一个帝国的衰落。假如只有一个人改变了所有人的选择呢？','A statistical theory can predict the decline of an empire. What if one person can change the choices of everyone else?',2],
 ['寻找地球','The Search for Earth','几个旅人追索人类诞生的世界。他们想弄清过去，也不得不回答，谁有权替整个银河选择未来？','Travelers search for humanity’s birthplace. To understand the past they must also ask who can choose a future for the entire Galaxy.',7]
];
// Last field restricts entries that would spoil a discovery.
const terms=[
 ['机器人学三大法则','Three Laws of Robotics','机器人首先要避免人受伤，其次要服从不违反前一条的命令，最后才能在两者允许下自保。故事的难题常藏在如何理解“伤害”这个词里。','Robots must protect people, obey orders consistent with that duty, and preserve themselves when both higher duties allow. Much depends on what counts as harm.',[8,9,11,12]],
 ['正子脑','Positronic brain','机器人用来思考和判断的物质结构。人类把法则写进了这套结构，想改变一条基本约束，可能就得重造整颗大脑。','The physical machinery of robotic thought. Its design embodies the Laws so deeply that changing a basic constraint can mean rebuilding the brain.',[8,9,11]],
 ['机器人心理学','Robopsychology','从机器人的行为反推它如何理解命令。苏珊·凯文常常只需要找到人类没意识到的歧义。','The study of how robots interpret commands, inferred from their behavior. Susan Calvin often solves a problem by spotting an ambiguity the humans missed.',[8,11]],
 ['太空族','Spacers','第一波星际移民的后代，定居在五十个外世界。长寿、稀少的人口和大量机器人，使他们与地球人渐行渐远。','Descendants of the first interstellar settlers, living on fifty Outer Worlds. Longevity, small populations and abundant robots set them apart from Earth.',[9,10,11,12]],
 ['银河殖民者','Settlers','再度从地球出发的开拓者。与早期移民相比，他们更愿意靠人类自己的双手建立新世界。','A later wave of emigrants from Earth, more inclined than their predecessors to build new worlds with human hands.',[11,12]],
 ['超空间跃迁','Hyperspace jump','跨越恒星间距离的航行方式。瞬间的跃迁之前，航行者要先确定自己在哪里，以及希望抵达的星体届时又在哪里。','A way to cross interstellar distances. Before an almost instantaneous jump, navigators must establish their position and where their destination will be.',[8,13,1,6,7]],
 ['第一银河帝国','First Galactic Empire','以川陀为首都的星际政体。鼎盛时行政网络将数以千万计的有人行星连在一起，维系这座首都的日常供应本身就是壮举。','An interstellar state governed from Trantor. Its administration connects tens of millions of inhabited worlds. Feeding its capital alone is an extraordinary feat.',[15,4,5,1,2]],
 ['心理史学','Psychohistory','把社会和经济力量写进数学模型，推算庞大人群的行为概率。样本要足够大，预测本身也不能反过来改变大家的决定。','A mathematical approach to the probable behavior of vast populations under social and economic pressures. The population must be large and the prediction must not change its behavior.',[4,5,1,2,3,6]],
 ['谢顿计划','Seldon Plan','如果帝国终将衰落，能不能缩短此后文明失序的年月？哈里·谢顿把这个问题交给跨越许多代人的计划。','If the Empire must fall, can the age of disorder that follows be shortened? Hari Seldon devises a project spanning generations to answer that question.',[5,1,2,3,6]],
 ['银河百科全书','Encyclopedia Galactica','汇集人类知识的巨型出版计划。小说又用后世版本的条目回望当年的当事人，让读者同时看见事件和历史记忆之间的距离。','A vast project to gather human knowledge. Excerpts from later editions look back on the people in the story, revealing the distance between experience and historical memory.',[5,1,2,3]],
 ['谢顿危机','Seldon crisis','多种社会力量把选择挤到极窄的历史关口。身在其中的人没有答案，仍要在当下做出决定。','A historical bottleneck in which social forces narrow the available choices. People living through it must still decide what to do, without knowing the answer.',[1,2,3,6]],
 ['时光穹窿','Time Vault','端点星上一处特殊的会场。相隔几代人，听众却可能面对同一位发言者。','An unusual meeting place on Terminus. Audiences separated by generations may find themselves listening to the same speaker.',[1,2]],
 ['元光体','Prime Radiant','把复杂的心理史学方程投射到周围空间的装置。研究者仿佛走进一个可以改写的数学宇宙。','A device that projects the equations of psychohistory into the surrounding space. Its users can step into a mathematical universe and revise it.',[5,3,6]],
 ['第二基地','Second Foundation','与端点星的基地同时被设想的另一处基地。它的位置藏在一句关于银河两端的谜语里。','A second institution conceived alongside the one on Terminus. Its whereabouts are hidden in a riddle about opposite ends of the Galaxy.',[1,2,3,6]],
 ['第零法则','Zeroth Law','如果保护整个人类与保护眼前这个人发生冲突，机器人该听谁的？这条更高的约束把判断人类长远利益的难题交给了机器人。','What if protecting humanity conflicts with protecting an individual? A higher law asks robots to judge the long-term interests of the entire species.',[12,7],1],
 ['盖娅','Gaia','一颗将人、其他生物甚至无机物联系在共同意识中的行星。个体保留自身经验，同时也生活在一个更大的“我”之中。','A planet where people, other organisms and even inorganic matter share a consciousness. Each individual has personal experiences while participating in a larger self.',[6,7],1],
 ['银河纪元与基地纪元','Galactic and Foundation Eras','《基地》开篇的人物小传把银河纪元 12069 年和基地元年并列。作品中的推算有时存在差异，这里保留各篇的说法和相对时间。','The opening biography in Foundation pairs Galactic Era 12069 with the first year of the Foundation Era. Dates sometimes vary across the books, so this timeline retains local and relative dates.',[4,5,1]]
];
