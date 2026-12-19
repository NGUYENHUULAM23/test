/* ================================================================
   DỮ LIỆU BÀI HỌC — Luyện ngữ pháp tiếng Anh (Business English)
   Muốn thêm/sửa câu hỏi: sửa file này rồi upload lại lên GitHub.

   Mỗi bài: L({ id, ch (chương), no (số bài), type: G=Ngữ pháp, S=Kỹ năng, W=Viết,
               en (tên tiếng Anh), vi (tên tiếng Việt), sum: [tóm tắt lý thuyết], q: [câu hỏi] })
   Câu trắc nghiệm: ["Câu hỏi", ["ĐÁP ÁN ĐÚNG", "sai", "sai", "sai"], "Giải thích"]
                    (đáp án đúng luôn để ĐẦU TIÊN, trang web tự xáo trộn khi hiển thị)
   Câu điền từ:     ["Câu có ___", "đáp án|cách viết khác", "Giải thích"]
   ================================================================ */
window.CHAPTERS = [
  {id:1, name:"Chương 1", title:"Giao tiếp nơi công sở", desc:"Ngữ pháp nền tảng và kỹ năng giao tiếp hằng ngày ở văn phòng"},
  {id:2, name:"Chương 2", title:"Viết email & thư thương mại", desc:"Cấu trúc, văn phong và cụm từ cho email, thư, biên bản, thông cáo"},
  {id:3, name:"Chương 3", title:"Đàm phán & ngữ pháp nâng cao", desc:"Đàm phán, xử lý xung đột, câu điều kiện, bị động, modal nâng cao"}
];
window.LESSONS = [];
function L(o){ window.LESSONS.push(o); }

// CHƯƠNG 1 — Giao tiếp nơi công sở
// Định dạng câu hỏi:
//   Trắc nghiệm: ["Câu hỏi", ["ĐÁP ÁN ĐÚNG", "sai", "sai", "sai"], "Giải thích"]  (đáp án đúng luôn để đầu, trang web tự xáo trộn)
//   Điền từ:     ["Câu có ___", "đáp án|đáp án khác", "Giải thích"]
L({id:"c1-01",ch:1,no:"1-3",type:"S",en:"Describing company processes",vi:"Mô tả quy trình công ty (câu bị động)",
sum:["Câu bị động nhấn mạnh <b>kết quả</b> của hành động; câu chủ động nhấn mạnh <b>ai</b> làm.","Cấu trúc: <b>be</b> (chia theo thì) + <b>V3/V-ed</b>.","Thường bỏ người thực hiện khi không quan trọng hoặc đã rõ; muốn nêu thì dùng <b>by</b>.","Dùng từ nối để mô tả các bước: first, then, after that, once…, finally."],
q:[
["The invoices ___ by the accounting team every Friday.",["are checked","check","are checking","have checked"],"Hiện tại đơn bị động: are + V3. Hóa đơn là đối tượng được kiểm tra."],
["Last year, the new software ___ in all branches.",["was installed","installed","is installed","has installing"],"Có 'last year' → quá khứ đơn bị động: was + V3."],
["Chuyển sang bị động: \"The manager approves all orders.\" → All orders ___ by the manager.","are approved","Chủ ngữ số nhiều (orders) + hiện tại đơn → are approved."],
["The products ___ to customers once the payment has been received.",["are shipped","ship","are shipping","shipped them"],"Quy trình chung → hiện tại đơn bị động."],
["Câu bị động thường được dùng trong mô tả quy trình vì…",["nó nhấn mạnh việc gì được làm, không phải ai làm","nó lịch sự hơn câu hỏi","nó ngắn hơn mọi câu chủ động","nó chỉ dùng cho thì tương lai"],"Trong quy trình, kết quả/bước công việc quan trọng hơn người thực hiện."],
["The report has ___ sent to the director.",["been","be","being","was"],"Hiện tại hoàn thành bị động: has + been + V3."],
["___ the goods are packed, they are labelled and stored in the warehouse.",["Once","Unless","Despite","Although"],"'Once' = ngay khi/sau khi (nối các bước của quy trình)."],
["New staff ___ trained before they start working on the production line.",["are","is","be","have"],"'Staff' ở đây dùng như số nhiều → are trained."],
["The applications will ___ reviewed next week.",["be","been","being","are"],"Tương lai bị động: will + be + V3."]
]});

L({id:"c1-02",ch:1,no:"4",type:"S",en:"Explaining a complex situation",vi:"Giải thích tình huống phức tạp: nguyên nhân, kết quả, đối lập",
sum:["Nguyên nhân + mệnh đề: <b>because, since, as</b>. Nguyên nhân + danh từ: <b>because of, due to, owing to</b>.","Kết quả: <b>so, therefore, as a result, consequently</b>.","Đối lập: <b>but, however, although, whereas, on the other hand</b>.","Ngoại lệ: <b>except, but (= ngoại trừ), unless, as long as</b>."],
q:[
["The meeting was cancelled ___ the director was ill.",["because","because of","due to","despite"],"Sau chỗ trống là mệnh đề (S + V) → because."],
["The flight was delayed ___ bad weather.",["due to","because","so","although"],"Sau chỗ trống là cụm danh từ → due to / because of."],
["Sales fell sharply. ___, the company had to cut costs.",["As a result","Although","Because of","Unless"],"Câu sau là kết quả của câu trước."],
["You can't take a day off ___ you have a doctor's note.",["unless","except","because","so"],"unless = trừ khi (if… not)."],
["I know everyone in the finance team ___ the new intern.",["except","unless","as long as","whereas"],"except + danh từ = ngoại trừ."],
["___ the price was high, we decided to buy the system.",["Although","Because","Due to","So"],"Hai ý trái ngược → although."],
["You can work from home ___ you finish your tasks on time.",["as long as","unless","except","because of"],"as long as = miễn là."],
["Chọn câu ĐÚNG:",["Owing to the new tax, our costs went up.","Owing to the new tax was introduced, costs went up.","Owing the new tax, costs went up.","Because of the new tax was introduced, costs went up."],"owing to / because of + danh từ, không + mệnh đề."],
["The north office met its target, ___ the south office did not.",["whereas","because","therefore","unless"],"whereas = trong khi đó (so sánh đối lập)."]
]});

L({id:"c1-03",ch:1,no:"5",type:"S",en:"Dealing with projects",vi:"Quản lý dự án – từ vựng",
sum:["<b>scope</b>: phạm vi dự án; <b>timeframe</b>: khung thời gian; <b>shortage</b>: sự thiếu hụt.","<b>brainstorm</b>: động não, đưa ý tưởng; <b>checklist</b>: danh sách kiểm tra.","<b>assume responsibility</b>: đảm nhận trách nhiệm.","<b>critical path</b>: các việc cốt lõi quyết định tiến độ; <b>Pareto</b>: 80% kết quả đến từ 20% nguyên nhân.","Giai đoạn: khởi tạo → lập kế hoạch → thực hiện (<b>execution</b>) → kiểm soát → kết thúc."],
q:[
["Defining the ___ of the project tells you what it should cover.",["scope","shortage","verdict","barter"],"scope = phạm vi."],
["All tasks must be completed within the agreed ___.",["timeframe","checklist","alliance","rapport"],"timeframe = khung thời gian."],
["A ___ of materials could slow the project down.",["shortage","scope","synergy","harmony"],"shortage = thiếu hụt."],
["Let's ___ some ideas before we choose the best one.","brainstorm","brainstorm = cùng đưa ra nhiều ý tưởng."],
["Who will ___ overall responsibility for the budget?",["assume","make","do","take place"],"Collocation: assume responsibility."],
["The 'critical path' of a project is…",["chuỗi việc cốt lõi mà nếu chậm thì cả dự án chậm","danh sách khách hàng","ngân sách dự phòng","biên bản họp"],"Critical path = các việc then chốt quyết định thời hạn."],
["Nguyên tắc Pareto nói rằng…",["80% kết quả đến từ 20% nguyên nhân","20% kết quả đến từ 80% công việc phụ","mỗi dự án có 5 giai đoạn","mọi việc đều quan trọng như nhau"],"Tập trung vào 20% nhiệm vụ cốt lõi."],
["Tick off each task on the ___ when it is finished.","checklist","checklist = danh sách để đánh dấu việc đã làm."],
["The ___ phase is when tasks are allocated to team members and the work is done.",["execution","brainstorming","closure","scope"],"execution = giai đoạn thực hiện."]
]});

L({id:"c1-04",ch:1,no:"6",type:"S",en:"Scheduling and time management",vi:"Sắp xếp lịch hẹn và quản lý thời gian",
sum:["Các buổi trong ngày: <b>morning</b> (trước 12h), <b>midday</b> (12h), <b>afternoon</b> (12h–17h), <b>evening</b> (sau 17h).","<b>early / late</b> thêm mức độ: late morning gần trưa hơn early morning.","Hẹn: <b>Are you free on…? / How about…? / Does … suit you?</b>","Đổi lịch: <b>reschedule, postpone, put off, bring forward</b>; xác nhận: <b>confirm</b>."],
q:[
["Midday means…",["12 giờ trưa","9 giờ sáng","sau 5 giờ chiều","nửa đêm"],"Midday = giữa ngày, 12pm."],
["10:30 am is closer to…",["late morning","early morning","late afternoon","evening"],"Gần trưa → late morning."],
["We need to ___ the meeting to next Thursday because the client is away.",["reschedule","confirm","attend","agenda"],"reschedule = dời sang lịch khác."],
["Can we ___ the deadline forward to Monday? (đưa lên sớm hơn)","bring","bring forward = dời lên sớm hơn."],
["Câu nào dùng để hỏi lịch một cách lịch sự?",["Would Tuesday afternoon suit you?","You come Tuesday.","Tuesday is good for me, OK?","Must you come Tuesday?"],"Would … suit you? = Có tiện cho anh/chị không?"],
["I'm writing to ___ our appointment at 3 pm tomorrow.",["confirm","postpone forward","suit","cancel off"],"confirm = xác nhận."],
["Theo bài học, 'afternoon' là khoảng…",["sau 12h đến trước 17h","sau 17h","trước 12h","cả ngày làm việc"],"Afternoon: sau giữa trưa, trước 17:00."],
["The training session has been ___ until next month due to low attendance.",["postponed","brought forward","confirmed","booked in"],"postpone = hoãn lại."],
["Staff ___ are short meetings to update the team on news and tasks.",["briefings","breaks","holidays","shifts"],"staff briefing = buổi giao ban ngắn."]
]});

L({id:"c1-05",ch:1,no:"7",type:"S",en:"Describing problems",vi:"Mô tả vấn đề – cụm từ cố định",
sum:["<b>pose / present a challenge</b>: đặt ra thách thức; <b>raise an issue</b>: nêu vấn đề.","<b>a problem arises</b>: vấn đề nảy sinh; <b>go unresolved</b>: không được giải quyết.","<b>difficulties lie in…</b>, <b>encounter / experience difficulties</b>, <b>insurmountable / foreseeable difficulties</b>, <b>fraught with difficulties</b>.","Với mistake: <b>fundamental, monumental, deliberate</b> mistake; <b>acknowledge</b> a mistake; <b>littered with</b> mistakes.","Thành ngữ: <b>in a pickle</b> (gặp rắc rối), <b>catch-22</b> (tình huống tiến thoái lưỡng nan)."],
q:[
["The new regulation ___ a serious challenge for small firms.",["poses","makes up","raises up","arises"],"pose a challenge = đặt ra thách thức."],
["A problem has ___ in the logistics department.",["arisen","raised","posed","lied"],"arise – arose – arisen: (vấn đề) nảy sinh, nội động từ."],
["The complaint went ___ for months because nobody took responsibility.","unresolved","go unresolved = không được giải quyết."],
["The main difficulties ___ in the supply chain.",["lie","lay","are lying on","raise"],"difficulties lie in… = khó khăn nằm ở…"],
["The project was ___ with difficulties from start to finish.",["fraught","full of with","littered","posed"],"be fraught with difficulties = đầy rẫy khó khăn."],
["The report is ___ with mistakes – nobody checked it.",["littered","fraught by","posed","arisen"],"be littered with mistakes = đầy lỗi."],
["You need to ___ the mistake and apologise to the client.",["acknowledge","encounter","pose","arise"],"acknowledge a mistake = thừa nhận lỗi."],
["\"It's a catch-22 situation\" nghĩa là…",["tình huống bế tắc, giải pháp này lại phụ thuộc vào điều kiện ngược lại","tình huống rất dễ","một cơ hội tốt","một lỗi cố ý"],"Catch-22: muốn A cần B, muốn B lại cần A."],
["\"He's in a real pickle\" nghĩa là anh ấy…",["đang gặp rắc rối khó xử","đang rất vui","đang đi công tác","đang nấu ăn"],"in a pickle = gặp tình huống khó khăn."],
["The difficulties might prove ___; we may have to cancel the project.",["insurmountable","foreseeable","deliberate","fundamental"],"insurmountable = không thể vượt qua."]
]});

L({id:"c1-06",ch:1,no:"8",type:"G",en:"All about will",vi:"Cách dùng WILL",
sum:["Dự đoán không có bằng chứng, ý kiến/hy vọng: <b>I think / hope / probably + will</b>.","Lời hứa: <b>I will / I won't</b>…","Lời đề nghị giúp đỡ và quyết định tức thời: <b>I'll do it!</b>","Sự thật trong tương lai, việc không thể tác động: <b>The sun will rise at 5:40.</b>"],
q:[
["The phone is ringing. – \"I ___ get it!\"",["'ll","am going to","get","am getting"],"Quyết định ngay lúc nói → will."],
["I think prices ___ rise next year.",["will","are","rising","have"],"Ý kiến/dự đoán với 'I think' → will."],
["I promise I ___ be late again.",["won't","don't","am not","willn't"],"Lời hứa phủ định → won't."],
["\"That box looks heavy.\" – \"___ help you carry it.\"",["I'll","I","I'm","I've"],"Lời đề nghị giúp → I'll."],
["Câu nào dùng 'will' để dự đoán dựa trên ý kiến?",["She'll probably get the promotion.","She's getting married on Saturday.","Look at the clouds – it's going to rain.","She has finished the report."],"probably + will = dự đoán theo ý kiến."],
["Điền dạng đúng: I hope you ___ (enjoy) the conference.","will enjoy|'ll enjoy","hope + will."],
["Don't worry, I ___ tell anyone your secret.",["won't","will","am not","not will"],"Lời hứa: won't."],
["My birthday ___ on a Sunday next year.",["will be","is being","will to be","be"],"Sự thật tương lai không tác động được → will be."]
]});

L({id:"c1-07",ch:1,no:"9",type:"G",en:"Phrasal verbs with GET",vi:"Cụm động từ với GET",
sum:["<b>get on / get off</b>: lên/xuống phương tiện công cộng (bus, train, plane).","<b>get in(to) / get out of</b>: lên/xuống xe riêng (car, taxi); vào/ra phòng, tòa nhà.","<b>get into</b> (a university): được nhận vào; <b>get in</b>: đến nơi.","<b>get over</b> + V-ing/N: vượt qua, hồi phục. <b>get used to</b> + V-ing/N: quen với.","<b>get across</b>: truyền đạt; <b>get out of</b>: trốn tránh; <b>get away with</b>: làm sai mà không bị phạt; <b>get off lightly</b>: bị phạt nhẹ."],
q:[
["We need to ___ the bus at the next stop.",["get off","get out of","get over","get across"],"Xuống phương tiện công cộng → get off."],
["She ___ the taxi and paid the driver.",["got out of","got off","got over","got away with"],"Xuống xe riêng/taxi → get out of."],
["It took him months to ___ the shock of losing his job.",["get over","get across","get on","get in"],"get over = vượt qua, hồi phục."],
["I'm slowly getting used to ___ in an open-plan office.",["working","work","worked","to work"],"get used to + V-ing."],
["He tried to ___ doing the presentation by saying he was ill.",["get out of","get into","get on","get off lightly"],"get out of + V-ing = trốn tránh việc gì."],
["She found it hard to get her point ___ to the board.","across","get something across = truyền đạt cho người khác hiểu."],
["He cheated on the expense report and ___ it – nobody noticed!",["got away with","got over","got out","got on"],"get away with = làm sai mà không bị phạt."],
["Our train ___ at 6 pm, so we'll be at the hotel by 7. (= arrives)",["gets in","gets on","gets over","gets off lightly"],"get in = đến nơi."],
["He only had to pay a small fine – he ___.",["got off lightly","got away","got across","got into"],"get off lightly = bị phạt nhẹ."],
["She ___ a top university to study economics.",["got into","got on","got over","got off"],"get into = được nhận vào (trường, tổ chức)."]
]});

L({id:"c1-08",ch:1,no:"10",type:"G",en:"Using modals to express certainty",vi:"Động từ khuyết thiếu chỉ mức độ chắc chắn",
sum:["Rất chắc (khẳng định): <b>must</b> + V. Rất chắc (phủ định): <b>can't</b> + V.","Không chắc: <b>may / might / could</b> + V.","Quá khứ: modal + <b>have + V3</b> (must have left, can't have seen, might have forgotten).","Đây là suy luận dựa trên thông tin, không phải sự thật tuyệt đối."],
q:[
["He's been working for 14 hours. He ___ be exhausted.",["must","can't","mustn't","needn't"],"Suy luận chắc chắn (khẳng định) → must."],
["That ___ be Anna – she's on holiday in Japan.",["can't","must","should","might to"],"Chắc chắn không thể → can't."],
["I'm not sure where Tom is. He ___ be in a meeting.",["might","must","can't","has to"],"Không chắc → might/may/could."],
["The office is dark. Everyone ___ gone home.",["must have","can't have","must","might"],"Suy luận về quá khứ, chắc chắn → must have + V3."],
["She ___ have seen the email – she replied to it!",["must","can't","mustn't","couldn't"],"Đã trả lời → chắc chắn đã thấy."],
["He ___ have stolen the money; he was abroad at the time.",["can't","must","may","should"],"Chắc chắn không thể (quá khứ) → can't have + V3."],
["Điền 1 từ: I can't find my keys. I might ___ left them in the car.","have","might have + V3: có lẽ đã…"],
["Trong suy luận, từ trái nghĩa của 'must' là…",["can't","mustn't","needn't","shouldn't"],"must (chắc chắn có) ↔ can't (chắc chắn không)."]
]});

L({id:"c1-09",ch:1,no:"11",type:"S",en:"I have something to say about that",vi:"Nêu ý kiến, đồng ý và phản đối lịch sự",
sum:["Đồng ý: <b>I completely agree. / I couldn't agree more. / I agree with you that…</b>","Thể hiện hiểu: <b>I see what you mean. / I understand your point of view.</b>","Ý mới: <b>I hadn't thought of that. / I've never thought about that before.</b>","Làm rõ: <b>Can you clarify that? / What do you mean exactly?</b>","Không chắc: <b>Correct me if I'm wrong, but… / …if I'm not mistaken.</b>"],
q:[
["\"I couldn't agree ___!\"",["more","less","most","better"],"I couldn't agree more = hoàn toàn đồng ý."],
["I understand your point of ___, but I'm not sure I agree.","view","point of view = quan điểm."],
["Bạn không hiểu ý đồng nghiệp. Câu nào phù hợp?",["Could you clarify that?","I couldn't agree more.","That's not amusing in the slightest.","I hadn't thought of that."],"clarify = làm rõ."],
["\"___ me if I'm wrong, but wasn't the deadline yesterday?\"",["Correct","Tell","Agree","Clarify"],"Correct me if I'm wrong… = Nếu tôi sai thì sửa giúp."],
["I agree ___ you that we need more research.",["with","to","on","for"],"agree with somebody."],
["\"I see what you ___, but…\" là cách phản đối nhẹ nhàng.",["mean","say","think","clarify"],"I see what you mean = tôi hiểu ý anh."],
["That's Mr Lee over there, if I'm not ___.","mistaken","if I'm not mistaken = nếu tôi không nhầm."],
["Câu nào thể hiện bạn chưa từng nghĩ đến ý đó?",["I hadn't thought of that.","I completely disagree.","Can you clarify that?","I agree with you."],"Ghi nhận ý tưởng mới."]
]});

L({id:"c1-10",ch:1,no:"12",type:"S",en:"Convincing someone",vi:"Thuyết phục và bày tỏ ngạc nhiên",
sum:["Thuyết phục: <b>Please, …</b> / <b>Honestly, …</b> / <b>I swear…</b> / <b>Trust me.</b>","Có bằng chứng: <b>It's here in writing.</b> Hiển nhiên: <b>It's crystal clear. / It's obvious.</b>","Hỏi thẳng: <b>What do I have to do to convince / persuade you?</b>","Ngạc nhiên: <b>No way! / You're kidding! / I can't believe it!</b>","Không vui: <b>That is not amusing in the slightest. / Oh! I see.</b>"],
q:[
["You have the contract as proof. You say: \"It's here in ___.\"","writing","It's here in writing = có ghi rõ trên giấy tờ."],
["Something is completely obvious. You say: \"It's ___ clear.\"",["crystal","glass","water","clean"],"crystal clear = rõ như ban ngày."],
["\"What do I have to do to ___ you?\"",["persuade","persuasion","agree","clarify"],"persuade/convince somebody = thuyết phục ai."],
["Bạn không thấy chuyện đó buồn cười chút nào:",["That is not amusing in the slightest.","That's crystal clear.","It's here in writing.","I couldn't agree more."],"not … in the slightest = không hề."],
["We need to ___ the board that the investment is worth it.",["convince","convict","conclude","confirm"],"convince = thuyết phục."],
["Từ nào là danh từ của 'persuade'?",["persuasion","persuasive","persuading","persuader-ly"],"persuasion = sự thuyết phục; persuasive là tính từ."],
["Câu nào bày tỏ sự ngạc nhiên?",["You're kidding!","It's obvious.","Please do it.","I see what you mean."],"You're kidding! = Đùa à!"]
]});

L({id:"c1-11",ch:1,no:"13",type:"S",en:"Teamwork",vi:"Làm việc nhóm – từ vựng",
sum:["<b>partnership</b>: quan hệ đối tác; <b>alliance</b>: liên minh vì lợi ích chung.","<b>harmony</b>: hòa hợp; <b>unity</b>: đoàn kết; <b>synergy</b>: sức mạnh cộng hưởng.","<b>combined effort</b>: nỗ lực chung; <b>pull together</b>: đồng lòng.","<b>ambition</b>: hoài bão (rộng) vs <b>intention</b>: ý định cụ thể.","Báo cáo tiến độ nhóm: on track, behind schedule, ahead of schedule, milestone."],
q:[
["Winning the prize was a ___ effort – everyone helped.",["combined","combine","unity","pulling"],"combined effort = nỗ lực chung."],
["By ___ together, we can finish the project in time.",["pulling","pushing","putting","getting"],"pull together = đồng lòng hợp sức."],
["After solving the conflict, the team is in ___ again.",["harmony","ambition","shortage","alliance"],"in harmony = hòa hợp."],
["___ occurs when parties working together achieve more than they could alone.",["Synergy","Shortage","Intention","Barter"],"synergy = cộng hưởng."],
["My ___ this week is to call five new clients. (mục tiêu cụ thể)",["intention","ambition","alliance","harmony"],"intention = ý định cụ thể; ambition = khát vọng chung."],
["Two universities formed an ___ to research new treatments.",["alliance","harmony","unity","intention"],"alliance = liên minh."],
["The project is ___ schedule – we're two weeks late.",["behind","ahead of","on","in"],"behind schedule = chậm tiến độ."],
["\"There's no I in TEAM\" nghĩa là…",["thành công của nhóm quan trọng hơn cá nhân","nhóm không cần trưởng nhóm","tôi không thích làm nhóm","nhóm chỉ có 3 người"],"Đề cao tinh thần tập thể."]
]});

L({id:"c1-12",ch:1,no:"14",type:"S",en:"Describing my working conditions",vi:"Mô tả điều kiện làm việc",
sum:["<b>work-life balance</b>: cân bằng công việc – cuộc sống.","<b>social benefits</b>: phúc lợi (bảo hiểm y tế, lương hưu…); <b>perks</b>: đặc quyền, quyền lợi thêm.","<b>remuneration</b>: thù lao; <b>promotion opportunities</b>: cơ hội thăng tiến; <b>career prospects</b>: triển vọng nghề nghiệp.","<b>recognition for hard work</b>: được ghi nhận; <b>positive environment</b>, <b>team spirit</b>, <b>room for growth</b>."],
q:[
["My biggest priority is a healthy work-life ___.","balance","work-life balance."],
["They offered me a generous social ___ package (health insurance, pension…).",["benefits","benefit's","salary","promotion"],"social benefits package."],
["Free lunch and a company car are nice ___.",["perks","remuneration","promotions","hazards"],"perks = quyền lợi kèm theo."],
["The manager makes sure we get ___ for our hard work.",["recognition","recognise","recognised","recognisation"],"recognition for hard work = sự ghi nhận."],
["'Remuneration' gần nghĩa nhất với…",["pay / salary","holiday","promotion","workplace"],"remuneration = tiền thù lao."],
["This company offers many ___ opportunities – you can become a manager in 2 years.",["promotion","promote","promoted","prospect"],"promotion opportunities."],
["\"There is room for personal ___\" means you can develop.",["growth","grow","grown","growing up"],"room for growth = cơ hội phát triển."],
["Career ___ là triển vọng nghề nghiệp.",["prospects","perspectives","perks","balances"],"career prospects."]
]});

L({id:"c1-13",ch:1,no:"15",type:"S",en:"Meeting with the team",vi:"Họp nhóm: giới thiệu, agenda, biên bản",
sum:["Giới thiệu bản thân: tên, chức danh (<b>job title</b>), trách nhiệm (<b>responsibilities</b>), kinh nghiệm.","<b>agenda</b>: chương trình họp – các chủ đề và thứ tự; <b>stick to the agenda</b>.","<b>minutes</b>: biên bản họp; người ghi = <b>take/keep the minutes</b>.","Kết thúc bằng <b>action points</b>: ai làm gì (Hamza to contact…)."],
q:[
["The ___ shows the topics of the meeting and their order.",["agenda","minutes","memo","checklist"],"agenda = chương trình họp."],
["The ___ are a written record of what happened at the meeting.",["minutes","agenda","attachment","briefing"],"minutes (luôn số nhiều) = biên bản họp."],
["Who is going to ___ the minutes today?",["take","make up","do up","write off"],"take/keep the minutes = ghi biên bản."],
["Let's try to ___ to the agenda – we only have 30 minutes.",["stick","stay on","keep up","hold"],"stick to the agenda = bám theo chương trình."],
["Trong biên bản, bạn nên…",["chỉ ghi thông tin quan trọng và tên người phát biểu","ghi lại từng chữ mọi người nói","không ghi tên ai","chỉ ghi giờ bắt đầu"],"Biên bản tóm tắt ý chính và ai nói."],
["\"Hamza to contact the supplier\" là một ví dụ về…",["action point","agenda item","signature","perk"],"action point = việc cần làm sau họp."],
["Hello everyone, I'm Linh. My job ___ is Senior Accountant.","title","job title = chức danh."],
["Is there any other ___ before we close the meeting? (AOB)",["business","agenda","minute","point of view"],"AOB = Any Other Business."]
]});

L({id:"c1-14",ch:1,no:"16",type:"S",en:"Giving advice",vi:"Đưa ra lời khuyên",
sum:["Thể hiện quan tâm/thấu hiểu trước: <b>I see what you mean. / That's a tricky problem.</b>","Modal: <b>You should / ought to / could…</b>; dạng câu hỏi: <b>Have you thought about…? / Why don't you…?</b>","Đặt mình vào vị trí: <b>If I were you, I would…</b>","<b>suggest + V-ing</b> / <b>suggest that + S + (should) V</b>; <b>recommend + V-ing</b>.","Cụm khác: <b>It's usually a good idea to… / You have no choice but to…</b>"],
q:[
["If I ___ you, I would talk to the manager.",["were","am","will be","had"],"Câu điều kiện loại 2 với lời khuyên: If I were you."],
["I suggest ___ to a lawyer.",["speaking","to speak","speak","spoke"],"suggest + V-ing."],
["Why ___ you ask for a day off?",["don't","not","won't you","didn't"],"Why don't you…? = Sao bạn không…?"],
["You ___ to back up your files every day.",["ought","should","must","can"],"ought to + V."],
["I recommend ___ the contract carefully before signing.",["reading","to read","read","you read to"],"recommend + V-ing."],
["Câu nào thể hiện sự thấu hiểu trước khi khuyên?",["That's definitely a tricky problem.","You have no choice.","Do it now.","Stop complaining."],"Thể hiện thấu hiểu."],
["You have no choice ___ to accept the offer.",["but","than","except to","without"],"have no choice but to + V."],
["I suggest that he ___ the client directly.",["call","calls to","calling","to call"],"suggest that + S + (should) + V nguyên mẫu."],
["Have you thought ___ changing suppliers?",["about","for","to","on"],"think about + V-ing."]
]});

L({id:"c1-15",ch:1,no:"17",type:"G",en:"Past simple vs Present perfect",vi:"Quá khứ đơn và Hiện tại hoàn thành",
sum:["<b>Quá khứ đơn</b>: hành động đã kết thúc, thời điểm xác định (yesterday, last week, in 2019, ago).","<b>Hiện tại hoàn thành</b>: trải nghiệm (ever, never, once, twice); việc kéo dài đến nay (<b>for</b> + khoảng thời gian, <b>since</b> + mốc); kết quả còn ở hiện tại.","<b>just</b> (vừa mới), <b>already</b> (đã rồi – sớm hơn dự kiến), <b>yet</b> (chưa / chưa? – cuối câu phủ định, nghi vấn).","Không dùng HTHT với thời điểm quá khứ xác định: ✗ I have seen him yesterday."],
q:[
["I ___ to Singapore twice.",["have been","went","was","have gone to been"],"Trải nghiệm + số lần → HTHT."],
["She ___ the company in 2018.",["joined","has joined","have joined","joins"],"Mốc quá khứ xác định (in 2018) → quá khứ đơn."],
["We have worked here ___ ten years.",["for","since","ago","from"],"for + khoảng thời gian."],
["He hasn't spoken to me ___ the meeting.",["since","for","ago","yet"],"since + mốc thời gian."],
["Have you finished the report ___?",["yet","since","ago","still"],"yet trong câu hỏi, đứng cuối."],
["Câu nào ĐÚNG?",["Did you go to the trade fair last month?","Have you been to the trade fair last month?","Have you gone to the trade fair last month?","Are you been to the trade fair last month?"],"'last month' → quá khứ đơn."],
["I've ___ eaten lunch, thanks – I'm not hungry.",["just","yet","ever","since"],"just = vừa mới."],
["Điền: The company ___ (not update) its software since 2009.","hasn't updated|has not updated","since 2009 → HTHT phủ định."],
["I like your suit. How long ___ it?",["have you had","did you have","do you have","are you having"],"Sở hữu kéo dài đến nay → HTHT."],
["Yuri ___ for an agency when he was at university.",["worked","has worked","have worked","works"],"'when he was at university' – quá khứ đã kết thúc."],
["They've ___ met – they went to a conference together last year.",["already","yet","ever","since"],"already = đã rồi."]
]});

L({id:"c1-16",ch:1,no:"18",type:"G",en:"Intensifiers",vi:"Từ nhấn mạnh: too, so, such, very",
sum:["<b>too</b> + adj/adv: quá (thường mang nghĩa tiêu cực). <b>too + adj + to V</b>; <b>too + adj + for + N</b>.","<b>not too</b> + adj: cách nói giảm nhẹ (I'm not too hungry).","<b>too many</b> + N đếm được; <b>too much</b> + N không đếm được.","<b>so</b> + adj/adv; <b>so many/much</b> + N.","<b>such (a/an)</b> + (adj) + N: such a good idea."],
q:[
["This coffee is ___ hot to drink.",["too","so","such","very much"],"too + adj + to V = quá… đến nỗi không thể."],
["There are ___ many emails in my inbox.",["too","too much","such","so much"],"too many + N đếm được số nhiều."],
["We spent ___ much time on the first item.",["too","too many","such","very"],"too much + N không đếm được (time)."],
["It was ___ a long meeting!",["such","so","too","very"],"such + a + adj + N."],
["The presentation was ___ interesting that nobody left early.",["so","such","too","such a"],"so + adj + that…"],
["'Too' khác 'very' ở chỗ…",["too thường nghĩa là 'quá mức, gây vấn đề'","too luôn tích cực hơn","very chỉ dùng với danh từ","hai từ hoàn toàn giống nhau"],"too = quá mức; very = rất."],
["She is ___ an experienced manager.",["such","so","too","very a"],"such + an + adj + N."],
["I've had ___ much work this week.",["so","such","too many","such a"],"so much + N không đếm được."],
["\"I'm not too keen on the idea\" nghĩa là…",["Tôi không thích ý tưởng đó lắm (nói giảm)","Tôi rất thích","Tôi quá thích","Tôi chưa nghe ý tưởng"],"not too + adj = cách nói nhẹ nhàng."]
]});

L({id:"c1-17",ch:1,no:"19",type:"G",en:"Quantifiers",vi:"Từ chỉ số lượng",
sum:["Dùng cho cả hai loại: <b>a lot of, lots of, plenty of</b>.","<b>many</b> + N đếm được; <b>much</b> + N không đếm được (thường trong câu hỏi/phủ định).","Trang trọng: <b>a large number of</b> + N đếm được; <b>a great deal of / a large amount of</b> + N không đếm được.","<b>few / little</b>: rất ít (tiêu cực); <b>a few / a little</b>: một vài, một ít (tích cực)."],
q:[
["How ___ information do you need?",["much","many","few","a few"],"information không đếm được → much."],
["We don't have ___ customers in that region.",["many","much","a little","little"],"customers đếm được, câu phủ định → many."],
["There is ___ of time before the deadline – don't worry.",["plenty","many","few","a few"],"plenty of = nhiều, dùng cho cả hai loại."],
["A great deal of ___ went into this project.",["work","jobs","tasks","projects"],"a great deal of + N không đếm được."],
["A large number of ___ attended the conference.",["delegates","equipment","advice","furniture"],"a large number of + N đếm được số nhiều."],
["I have ___ friends here, so I'm not lonely.",["a few","few","a little","little"],"a few = một vài (tích cực)."],
["Very ___ people came, so the event was cancelled.",["few","a few","little","much"],"few = rất ít (tiêu cực), đếm được."],
["We have ___ money left, so we can't buy new laptops.",["little","a little","few","many"],"little = rất ít (tiêu cực), không đếm được."],
["Từ nào KHÔNG đếm được?",["advice","suggestion","idea","proposal"],"advice không đếm được (a piece of advice)."],
["There's ___ milk left – enough for one coffee.",["a little","a few","few","many"],"a little = một ít (đủ dùng)."]
]});

L({id:"c1-18",ch:1,no:"20",type:"S",en:"Handling business visits",vi:"Đón tiếp khách công tác",
sum:["Chào đón: <b>Welcome to… / Did you find us easily? / How was your journey?</b>","Giới thiệu: <b>Let me introduce you to… / This is our…</b>","Mô tả công ty: <b>This is where… / On the second floor you'll find…</b>","Gợi ý khi có vấn đề: <b>One thing we could do is… / It might be worth… / It could be helpful if we…</b>","Bày tỏ lo ngại: <b>My main concern is… / What worries me is… / My impression is that…</b>"],
q:[
["\"Did you find us ___?\" – câu hỏi lịch sự khi khách đến.",["easily","easy","ease","easier"],"find somewhere easily."],
["Let me ___ you to our finance director, Mr Nam.",["introduce","present to","meet","know"],"introduce somebody to somebody."],
["It might be ___ meeting more regularly online.",["worth","worthy","valuable","good to"],"It might be worth + V-ing."],
["My main ___ is that we don't have enough staff.",["concern","concerned","concerning","worry about"],"My main concern is… = điều tôi lo nhất là…"],
["\"What ___ me is the cost of the project.\"",["worries","worry","is worried","worrying"],"What worries me is… (chủ ngữ là mệnh đề 'what' → động từ số ít)."],
["It could be helpful ___ we shared the agenda in advance.",["if","that","to","when"],"It could be helpful if we…"],
["Câu nào là lời chào đón khách?",["How was your journey?","What worries me is…","You must leave now.","I don't agree."],"Hỏi thăm chuyến đi."],
["One thing we ___ do is hire a consultant.",["could","can to","would to","must to"],"One thing we could do is… = gợi ý."]
]});

L({id:"c1-19",ch:1,no:"21",type:"S",en:"The language of software",vi:"Từ vựng phần mềm và CNTT",
sum:["Hệ thống ICT gồm <b>hardware</b> (phần cứng), <b>software</b> (phần mềm) và <b>personnel</b> (con người).","<b>application software</b>: phần mềm ứng dụng; <b>system software</b>: phần mềm hệ thống.","Dữ liệu: <b>data input → data processing → data output</b>.","Lập trình: <b>program</b>, <b>programming language</b>, <b>code</b>, <b>bug</b>, <b>update</b>."],
q:[
["The computer, monitor and printer are part of the ___.",["hardware","software","personnel","output"],"hardware = phần cứng."],
["Excel and Word are examples of ___ software.",["application","system","hardware","personnel"],"Phần mềm người dùng thấy hàng ngày → application software."],
["The operating system is ___ software – it helps the computer run.",["system","application","personnel","input"],"system software."],
["When data is stored or changed, it is called data ___.","processing","data processing = xử lý dữ liệu."],
["Everyone who designs, regulates or uses the system is the ___.",["personnel","hardware","output","network"],"personnel = nhân sự."],
["Showing results on a screen is an example of data ___.",["output","input","processing","storage device"],"data output."],
["A set of instructions that tells a computer to do a task is a ___.",["program","monitor","printer","hardware"],"program = chương trình."],
["Python and Java are programming ___.",["languages","softwares","hardwares","personnels"],"programming languages."]
]});

L({id:"c1-20",ch:1,no:"22",type:"S",en:"Security at the workplace",vi:"An ninh và an toàn nơi làm việc",
sum:["<b>hazard</b>: mối nguy; <b>injury</b>: chấn thương; <b>risk</b>: rủi ro; <b>harm</b>: tác hại.","<b>precaution</b>: biện pháp phòng ngừa; <b>incident</b>: sự cố.","<b>risk assessment / audit</b>: đánh giá rủi ro / kiểm tra.","<b>confidential</b>: bảo mật; <b>adequate</b>: đầy đủ, đạt yêu cầu.","Ba mảng: an toàn lao động, an ninh mạng/IT, an ninh tòa nhà."],
q:[
["As a ___, he backed up all the files before the update.",["precaution","incident","hazard","injury"],"precaution = biện pháp phòng ngừa."],
["The ___ was reported to the police.",["incident","precaution","audit","insurance"],"incident = sự cố."],
["To protect yourself from injury, avoid workplace ___.",["hazards","audits","rights","insurances"],"hazard = mối nguy hiểm."],
["The passwords are ___ – don't share them.","confidential","confidential = bảo mật, bí mật."],
["The company carried out a risk ___ before opening the new factory.",["assessment","assess","assessing","assessor"],"risk assessment = đánh giá rủi ro."],
["There were an ___ number of safety helmets on site (đủ dùng).",["adequate","dangerous","confidential","incident"],"adequate = đầy đủ."],
["Your computer has been ___! Change your password now.",["hacked","harmed","injured","insured"],"hack = xâm nhập trái phép."],
["In the event ___ a fire, use the nearest exit.",["of","for","in","on"],"in the event of = trong trường hợp."]
]});

L({id:"c1-21",ch:1,no:"23",type:"S",en:"Dealing with complaints inside the office",vi:"Xử lý khiếu nại nội bộ",
sum:["Quy trình: nhân viên nêu vấn đề → nhờ HR/quản lý → các bên cùng giải quyết (<b>sort out the issue</b>).","<b>informal complaint</b>: vấn đề nhỏ; <b>formal complaint</b>: nghiêm trọng (phân biệt đối xử, bắt nạt, quấy rối, hiệu suất kém).","<b>disciplinary process</b>, <b>investigation</b>; nên <b>document</b> (ghi nhận bằng văn bản) các sự việc.","HR: <b>hiring, onboarding</b>, xử lý khiếu nại, team-building, <b>terminate contracts</b>."],
q:[
["Most offices have a human ___ department that handles internal affairs.",["resources","resource's","relations","rights"],"HR = Human Resources."],
["Discrimination and harassment are usually ___ complaints.",["formal","informal","minor","casual"],"Vấn đề nghiêm trọng → formal complaint."],
["HR will try to ___ out the issue between the two employees.",["sort","work","take","put"],"sort out = giải quyết."],
["It is recommended that all incidents are ___ (ghi lại bằng văn bản).",["documented","documentary","documenting","documents"],"document (v) = ghi chép làm bằng chứng."],
["Welcoming and training new employees is called ___.",["onboarding","offboarding","overtime","outsourcing"],"onboarding = hội nhập nhân viên mới."],
["If the problem is serious, there may be a formal ___ process.","disciplinary","disciplinary process = quy trình kỷ luật."],
["Two employees complained about too much ___ (làm thêm giờ).",["overtime","overwork time","extra hour","overdue"],"overtime = làm thêm giờ."],
["Câu trả lời phù hợp của HR khi nhận khiếu nại:",["Thank you for raising this. Let's look into it together.","That's not my problem.","Stop complaining.","It's crystal clear you are wrong."],"Ghi nhận và cam kết xem xét."]
]});

// CHƯƠNG 2 — Viết email và thư thương mại
L({id:"c2-01",ch:2,no:"1",type:"W",en:"Writing overview: skills, tenses and vocabulary",vi:"Tổng quan kỹ năng viết: từ nối, thì, kết thư",
sum:["Kết thư trang trọng: <b>Yours sincerely</b> (khi đã biết tên người nhận: Dear Mr Smith) – <b>Yours faithfully</b> (khi không biết tên: Dear Sir or Madam).","Email nội bộ thân mật: <b>Kind regards, Best regards, Best wishes, All the best, Best</b>.","Từ nối trang trọng: <b>Firstly, Furthermore, Moreover, In addition, Consequently, Therefore, Nevertheless, However</b>.","Bị động dùng để viết khách quan, nhấn vào đối tượng, khi rõ ai làm.","Hiện tại tiếp diễn cho lịch hẹn đã sắp xếp: <b>We are meeting the client on Friday.</b>"],
q:[
["Dear Sir or Madam, … ___",["Yours faithfully,","Yours sincerely,","Cheers,","Love,"],"Không biết tên người nhận → Yours faithfully."],
["Dear Ms Hoa, … ___",["Yours sincerely,","Yours faithfully,","Bye,","See ya,"],"Biết tên người nhận → Yours sincerely."],
["Email ngắn gửi đồng nghiệp, kết thư phù hợp:",["Best regards,","Yours faithfully,","With deepest respect,","To whom it may concern,"],"Email nội bộ thường dùng Kind/Best regards."],
["The price is competitive. ___, the quality is excellent.",["Furthermore","However","Nevertheless","Consequently"],"Bổ sung ý → Furthermore/Moreover."],
["Demand fell. ___, production was reduced.",["Consequently","Moreover","Nevertheless","In addition"],"Kết quả → Consequently/Therefore."],
["The proposal is expensive. ___, we believe it is worth it.",["Nevertheless","Furthermore","Therefore","Firstly"],"Đối lập → Nevertheless/However."],
["We ___ the client on Friday at 10 am (lịch đã hẹn).",["are meeting","meet always","will to meet","met"],"Hiện tại tiếp diễn cho sự sắp xếp trong tương lai."],
["Câu viết khách quan, trang trọng hơn:",["The decision was made to close the branch.","We, the bosses, decided to close the branch.","Somebody closed the branch, I think.","They closed it, OK?"],"Câu bị động → khách quan."],
["In ___, I would like to thank you for your support. (để kết luận)",["conclusion","conclude","concluding","the end of"],"In conclusion = Tóm lại."]
]});

L({id:"c2-02",ch:2,no:"2",type:"W",en:"Parts of a business e-mail",vi:"Các phần của email công việc",
sum:["Cấu trúc: <b>subject line → greeting → opening (lý do viết) → body → call to action → closing → signature</b>.","Body: bối cảnh, giải thích ngắn gọn (Who? What? When? Where? How?). Dài thì đính kèm tài liệu.","Call to action: nêu rõ ai làm gì, <b>deadline</b>.","Đính kèm: luôn nhắc trong thân email; dùng định dạng dễ mở (Word, PDF).","Chữ ký: 3–4 dòng – tên, chức danh, công ty, số điện thoại; không cần ghi lại email, không dùng câu trích dẫn truyền cảm hứng."],
q:[
["Phần nào cho người nhận biết nội dung email trước khi mở?",["Subject line","Signature","Attachment","Closing"],"Subject line = tiêu đề email."],
["Chữ ký email nên dài khoảng…",["3–4 dòng","1 trang","10 dòng kèm câu danh ngôn","không cần chữ ký"],"Ngắn gọn 3–4 dòng."],
["Please find ___ the invoice for March.",["attached","attach","attaching","attachment"],"Please find attached… = Vui lòng xem tệp đính kèm."],
["Phần 'call to action' nên có…",["việc cần làm, người làm và hạn chót","lời chào hỏi gia đình","lịch sử công ty","chữ ký"],"Nêu rõ hành động và deadline."],
["Nếu cần cung cấp nhiều thông tin, bạn nên…",["viết email ngắn và đính kèm tài liệu","viết email thật dài","gửi nhiều email liên tiếp","bỏ qua thông tin"],"Giữ email ngắn, chi tiết để trong file."],
["Could you send me the figures ___ Friday, please?",["by","until","since","on until"],"by + thời hạn = trước/chậm nhất là."],
["Định dạng file đính kèm nên dùng:",["Word hoặc PDF","file hiếm gặp cần phần mềm đặc biệt","file nén có mật khẩu không báo trước","ảnh chụp màn hình mờ"],"Dễ mở với hầu hết mọi người."],
["Điều KHÔNG nên đưa vào chữ ký email:",["Câu danh ngôn truyền cảm hứng","Tên","Chức danh và công ty","Số điện thoại"],"Bài học khuyên không dùng câu truyền cảm hứng."]
]});

L({id:"c2-03",ch:2,no:"3",type:"W",en:"Useful e-mail phrases",vi:"Cụm từ hữu ích trong email",
sum:["Lý do viết: <b>I am writing to… / I am writing with regard to…</b>","Trả lời: <b>Thank you for your email of… / With reference to your email…</b>","Yêu cầu: <b>Could you please…? / I would be grateful if you could…</b>","Cung cấp thông tin: <b>I am pleased to inform you that… / Please note that…</b>","Kết: <b>I look forward to hearing from you. / Do not hesitate to contact me. / Thank you in advance.</b>"],
q:[
["I am writing ___ regard to your recent order.",["with","in","on","for"],"with regard to = liên quan đến."],
["I look forward to ___ from you.",["hearing","hear","heard","be hearing"],"look forward to + V-ing."],
["If you have any questions, do not ___ to contact me.",["hesitate","hesitating","doubt","wait to"],"do not hesitate to + V."],
["I would be grateful ___ you could send me the brochure.",["if","that","when","whether to"],"I would be grateful if you could…"],
["Thank you in ___ for your help.","advance","Thank you in advance = cảm ơn trước."],
["___ reference to your email of 3 May, …",["With","In","On","By"],"With reference to… = Liên quan đến…"],
["I am pleased to ___ you that your application has been accepted.",["inform","say","tell to","speak"],"inform somebody that…"],
["If you require any further information, feel free to get in ___.",["touch","contact","talk","call"],"get in touch = liên lạc."],
["Câu mở đầu email phù hợp nhất:",["I am writing to enquire about your services.","Hey, what's up?","Listen to me.","Give me the price."],"Nêu lý do viết lịch sự."]
]});

L({id:"c2-04",ch:2,no:"4",type:"W",en:"Providing background information",vi:"Cung cấp thông tin bối cảnh: nguyên nhân – kết quả",
sum:["Nguyên nhân: <b>because, as, since, due to, owing to, as a result of</b>. Đặt từ nối ở đầu câu thì cần dấu phẩy.","Kết quả: <b>therefore, consequently, as a result, thus, hence</b>. <b>Therefore</b> có thể đứng giữa câu.","Bối cảnh: <b>To put this into context… / This can be traced back to… / It's related to…</b>","Phụ thuộc: <b>depends on, is linked to, goes hand in hand with</b>."],
q:[
["This problem can be ___ back to the reforms of 2004.",["traced","tracked","followed","found"],"be traced back to = có nguồn gốc từ."],
["___ the strike, all flights were cancelled.",["As a result of","Therefore","Because","Thus"],"As a result of + danh từ."],
["Costs increased; we ___ raised our prices.",["therefore","because","due to","since"],"therefore có thể đứng giữa câu, chỉ kết quả."],
["Câu nào đúng dấu câu?",["Because the system crashed, we lost the data.","Because the system crashed we, lost the data.","Because, the system crashed we lost the data.","Because the system crashed. We lost the data."],"Từ nối đứng đầu → dấu phẩy sau mệnh đề nguyên nhân."],
["In order to understand why, we must put this issue in a wider ___.","context","put something in a wider context = đặt vào bối cảnh rộng hơn."],
["Success often goes hand in ___ with good planning.",["hand","arm","foot","head"],"go hand in hand with = đi đôi với."],
["Even if it isn't obvious, it's ___ to the redundancies made last year.",["related","relating","relation","relative"],"be related to = liên quan đến."],
["Sales rose sharply, ___ the need for more staff.",["hence","because","owing","due"],"hence = do đó (trang trọng)."]
]});

L({id:"c2-05",ch:2,no:"5",type:"W",en:"Particularities of written-letter communication",vi:"Đặc thù của thư giấy so với email",
sum:["Thư giấy có: địa chỉ người gửi, địa chỉ người nhận, ngày tháng, lời chào, nội dung, lời kết, chữ ký, tên và chức vụ.","Email có <b>subject line</b>; thư thường không → đoạn đầu thư phải giới thiệu rõ thư nói về gì.","Thư mang tính trang trọng (<b>formal register</b>): không viết tắt, không dùng từ lóng.","Ngày tháng kiểu Anh: <b>12 March 2026</b>; kiểu Mỹ: <b>March 12, 2026</b>."],
q:[
["Khác biệt quan trọng giữa email và thư giấy:",["Email có dòng tiêu đề (subject), thư thường không","Thư giấy không cần chữ ký","Email phải viết tay","Thư giấy không có ngày tháng"],"Vì không có subject, đoạn mở đầu thư phải nêu rõ mục đích."],
["Vì thư không có tiêu đề, đoạn đầu tiên nên…",["nói rõ thư viết về việc gì","kể về thời tiết","giới thiệu toàn bộ lịch sử công ty","để trống"],"Đoạn đầu đóng vai trò giới thiệu."],
["Cách viết ngày tháng kiểu Anh:",["12 March 2026","March the 12, 2026","2026/12/March","12th of March, the year 2026"],"Kiểu Anh: ngày – tháng – năm."],
["Register (văn phong) của thư thương mại thường là…",["formal","slang","very informal","emoji-based"],"Thư thương mại dùng văn phong trang trọng."],
["Câu nào phù hợp với thư trang trọng?",["I am writing to inform you of a change in our address.","Just a heads-up, we've moved!","Guess what? New office!","FYI we moved lol"],"Văn phong trang trọng, đầy đủ."],
["Phần nào thư giấy có nhưng email thường không cần?",["Địa chỉ bưu chính người nhận","Lời chào","Nội dung chính","Lời kết"],"Thư giấy ghi địa chỉ người nhận ở đầu thư."],
["I ___ forward to your reply. (thư trang trọng, không viết tắt)",["look","'m looking","looks","looking"],"Thư trang trọng: I look forward to…"]
]});

L({id:"c2-06",ch:2,no:"6",type:"W",en:"Writing for a specific purpose",vi:"Viết email theo mục đích cụ thể",
sum:["Các loại email: hỏi thông tin (<b>enquiry</b>), yêu cầu (<b>request</b>), xác nhận (<b>confirmation</b>), mời (<b>invitation</b>), cảm ơn, xin lỗi, nhắc nhở (<b>reminder</b>), theo dõi (<b>follow-up</b>).","Trang trọng: <b>I look forward to your call.</b> Thân mật hơn: <b>I'm looking forward to our meeting.</b>","Viết tắt thường gặp: <b>ASAP, FYI, e.g., i.e., etc., N/A, TBC</b> (chỉ dùng trong email không quá trang trọng)."],
q:[
["'FYI' nghĩa là…",["For your information","For your interest","Find your invoice","Following your instruction"],"FYI = để bạn biết."],
["'TBC' trong lịch họp nghĩa là…",["To be confirmed","To be cancelled","Time before close","Take by car"],"TBC = sẽ xác nhận sau."],
["An email asking for information about a product is an ___.",["enquiry","invitation","apology","memo"],"enquiry = thư hỏi thông tin."],
["'i.e.' dùng để…",["giải thích lại, nghĩa là","đưa ví dụ","kết thúc danh sách","nhấn mạnh"],"i.e. = that is (tức là); e.g. = for example."],
["Please reply ___ – it's urgent.",["ASAP","FYI","TBC","N/A"],"ASAP = as soon as possible."],
["A ___ email is sent after a meeting to check progress or summarise actions.",["follow-up","follow-in","following-on","come-back"],"follow-up email."],
["Thank you in advance for your quick ___.","reply|response","Thank you in advance for your quick reply."],
["Câu nào trang trọng hơn?",["I look forward to your call.","Talk soon!","Ring me, yeah?","Can't wait to chat!!"],"I look forward to… trang trọng."]
]});

L({id:"c2-07",ch:2,no:"7",type:"W",en:"Putting things into a wider context",vi:"Đặt vấn đề vào bối cảnh: nguyên nhân, mục đích, kết quả",
sum:["<b>Context</b> trả lời what, where, why, when, how – giúp tránh hiểu lầm (<b>the bigger picture</b>).","<b>Cause</b> (nguyên nhân) vs <b>purpose</b> (mục đích: in order to, so as to, so that).","Từ vựng: <b>reason, grounds, justification, explanation, precedent</b>.","Diễn tả không cố ý: <b>by accident, by chance, by mistake, unintentionally, inadvertently</b>."],
q:[
["We hired more staff ___ to meet the deadline.",["in order","so","because","due"],"in order to + V = để (mục đích)."],
["She left early so ___ she could catch the train.",["that","as","to","for"],"so that + mệnh đề = để mà."],
["I deleted the file by ___ – I didn't mean to!",["mistake","purpose","intention","reason"],"by mistake = do nhầm lẫn."],
["We met by ___ at the airport – it wasn't planned.",["chance","mistake","purpose","grounds"],"by chance = tình cờ."],
["There are no ___ for this complaint – the facts don't support it.",["grounds","purposes","precedents","contexts"],"grounds = căn cứ."],
["'Cause' khác 'purpose' thế nào?",["Cause là lý do khiến việc xảy ra; purpose là mục tiêu muốn đạt","Hai từ giống hệt nhau","Purpose chỉ dùng cho quá khứ","Cause chỉ dùng trong thư"],"cause = nguyên nhân; purpose = mục đích."],
["To avoid being misunderstood, explain how your topic fits into the bigger ___.","picture","the bigger picture = bức tranh tổng thể."],
["She ___ sent the email to the wrong person (vô tình).",["inadvertently","deliberately","purposely","intentionally"],"inadvertently = vô tình."],
["The product was great; ___ everyone bought it.",["therefore","because","in order","so as"],"therefore chỉ kết quả."]
]});

L({id:"c2-08",ch:2,no:"8",type:"W",en:"Proofreading, editing and writing concisely",vi:"Soát lỗi, biên tập và viết ngắn gọn",
sum:["<b>Proofreading</b>: đọc lại để tìm lặp từ, lỗi chính tả, dấu câu. Luôn tự hỏi: <i>can it be clearer?</i>","Viết xong nghỉ một chút rồi <b>đọc thành tiếng</b> để phát hiện câu vụng.","Cắt từ thừa: <b>landscapes which were really beautiful → beautiful landscapes</b>.","Thay cụm dài bằng từ gọn: <b>in order to → to; due to the fact that → because; at this point in time → now</b>."],
q:[
["Viết gọn: \"due to the fact that\" →",["because","in spite of","so that","although"],"due to the fact that = because."],
["Viết gọn: \"at this point in time\" →",["now","then","soon","later"],"at this point in time = now."],
["Câu nào ngắn gọn và rõ nhất?",["We saw some beautiful landscapes.","We saw some landscapes which were really very beautiful indeed.","Some landscapes were seen by us which were beautiful.","We saw landscapes, and they were, you know, beautiful."],"Bỏ mệnh đề quan hệ thừa."],
["Một mẹo soát lỗi hiệu quả theo bài học:",["Đọc thành tiếng sau khi nghỉ một lúc","Gửi ngay không cần đọc","Chỉ đọc tiêu đề","Thêm thật nhiều trạng từ"],"Đọc to giúp phát hiện câu vụng."],
["Viết gọn: \"make a decision\" →",["decide","decision-make","deciding upon","make decide"],"Dùng động từ thay cụm danh từ."],
["Viết gọn: \"in the event that\" →",["if","when then","because","unless"],"in the event that = if."],
["Từ thừa trong câu \"The final outcome was positive\":",["final","outcome","was","positive"],"outcome đã mang nghĩa kết quả cuối → 'final' thừa."],
["Viết gọn: \"I would like to take this opportunity to thank you\" →",["Thank you","Thanks you very much for opportunity","I take opportunity","Opportunity thanks"],"Ngắn gọn: Thank you…"]
]});

L({id:"c2-09",ch:2,no:"9",type:"W",en:"Corporate identity in correspondence",vi:"Bản sắc doanh nghiệp trong thư từ",
sum:["Nhất quán thuật ngữ khi nói về sản phẩm, dịch vụ, công ty; có <b>style guide</b> chung.","Tránh <b>jargon</b> (biệt ngữ chuyên môn khó hiểu).","Chọn một chuẩn: <b>British</b> hoặc <b>American English</b> và giữ nguyên.","<b>Register</b>: giọng văn, mức độ trang trọng – phụ thuộc lĩnh vực, khách hàng mục tiêu, cảm xúc muốn tạo.","Xưng hô: <b>we</b> (công ty), <b>you</b> (khách hàng); dùng font và chữ ký email có logo thống nhất."],
q:[
["A company-wide ___ guide explains which terms and spelling to use.",["style","fashion","brand-ing","jargon"],"style guide = quy chuẩn văn phong."],
["Specialised technical terms that are hard to understand are called ___.",["jargon","register","slogan","logo"],"jargon = biệt ngữ."],
["'Register' trong văn viết là…",["giọng văn và mức độ trang trọng","số đăng ký kinh doanh","danh sách khách hàng","phần chữ ký"],"register = văn phong."],
["Theo bài học, về British/American English bạn nên…",["chọn một chuẩn và dùng nhất quán","trộn cả hai cho đa dạng","dùng kiểu Anh cho email, kiểu Mỹ cho web","không quan tâm"],"Consistency = nhất quán."],
["'organise' (Anh) tương ứng với ___ (Mỹ).","organize","Chính tả Mỹ dùng -ize."],
["Consistency in written communication helps to…",["avoid confusion and build a clear identity","make emails longer","confuse competitors","replace the logo"],"Nhất quán giúp tránh nhầm lẫn."],
["Yếu tố nào KHÔNG ảnh hưởng nhiều đến việc chọn giọng văn?",["Màu áo của người viết hôm đó","Lĩnh vực kinh doanh","Khách hàng mục tiêu","Cảm xúc muốn khách hàng có"],"Bài học nêu: sản phẩm, khách hàng mục tiêu, cảm xúc mong muốn."],
["Many businesses have an in-house ___ who checks all publications.",["editor","auditor","cashier","receptionist"],"in-house editor = biên tập viên nội bộ."]
]});

L({id:"c2-10",ch:2,no:"10",type:"W",en:"Internal communications: minutes and memos",vi:"Truyền thông nội bộ: biên bản và thông báo (memo)",
sum:["<b>Minutes</b>: ghi lại cuộc họp (who, what, where, when, why), tóm tắt agenda và kết quả – không ghi từng chữ.","<b>Memo</b>: tóm tắt, thông báo, đề ra bước tiếp theo; cần ngày, tiêu đề rõ, ngắn gọn.","Cụm trong memo: <b>We are delighted to inform you that… / We would like to remind you… / We kindly request that… / Please make sure that…</b>","Đề xuất: <b>We recommend + V-ing / We suggest that this policy be implemented…</b>"],
q:[
["___ provide a record of a meeting.",["Minutes","Memos","Press releases","Agendas"],"Minutes = biên bản họp."],
["A ___ usually summarises information and establishes next steps for staff.",["memo","minute","letterhead","brochure"],"memo = thông báo nội bộ."],
["We would like to ___ you that the office will close at 3 pm on Friday.",["remind","remember","recall to","note"],"remind somebody that…"],
["We kindly ___ that all staff submit their timesheets by Monday.",["request","ask for to","demand to","requiring"],"We kindly request that… = Chúng tôi trân trọng đề nghị…"],
["We suggest that this policy ___ implemented as soon as possible.",["be","is","will be","to be"],"suggest that + S + be (thức giả định)."],
["We recommend ___ a flexible working policy.",["introducing","to introduce","introduce","introduced"],"recommend + V-ing."],
["Biên bản họp nên…",["tóm tắt các phần chính và quyết định","ghi nguyên văn mọi lời nói","không ghi người tham dự","chỉ ghi giờ kết thúc"],"Tóm tắt, không ghi nguyên văn."],
["Một memo tốt cần có…",["ngày tháng và tiêu đề rõ ràng","ít nhất 5 trang","lời chào thân mật kiểu bạn bè","nhiều biệt ngữ"],"Bài học: có ngày, tiêu đề, ngắn gọn."],
["We are ___ to inform you that the project has been approved.",["delighted","delight","delighting","delightful"],"We are delighted to inform you…"]
]});

L({id:"c2-11",ch:2,no:"11",type:"W",en:"Write a letter to report a problem",vi:"Viết thư báo cáo sự cố",
sum:["Nêu rõ: sự cố xảy ra <b>khi nào</b>, <b>chính xác là gì</b>, chi tiết, ảnh hưởng đến bạn.","Quá khứ đơn cho sự việc đã kết thúc: <b>The problem started on Monday.</b>","Hiện tại hoàn thành cho việc còn liên quan đến hiện tại: <b>The connection has been broken for 5 days.</b>","Dù bực vẫn giữ <b>formal và polite</b>; kết thư kèm thông tin liên hệ."],
q:[
["The problem ___ on Monday at 10 am.",["started","has started","starts","is starting"],"Mốc thời gian quá khứ cụ thể → quá khứ đơn."],
["The internet connection ___ broken for five days now.",["has been","was","is","had"],"Kéo dài đến hiện tại (for five days now) → HTHT."],
["I called your department three times ___.",["yesterday","so far this week since","for two days","already yet"],"Quá khứ đơn + yesterday."],
["We ___ any response from you this week.",["haven't had","didn't have","don't have","hadn't"],"this week (chưa kết thúc) → HTHT."],
["Câu nào phù hợp với thư báo sự cố?",["This is a major problem that must be resolved as soon as possible.","Fix it now or else!","You people are useless.","Whatever, just do something."],"Nghiêm túc nhưng lịch sự."],
["Ở cuối thư báo sự cố, bạn cần nhớ…",["ghi thông tin liên hệ của mình","kể chuyện cá nhân","gửi kèm ảnh gia đình","không ký tên"],"Để bên kia liên hệ giải quyết."],
["I am very ___ and hope to hear from you soon.",["disappointed","disappointing","disappoint","disappointment"],"Tính từ -ed chỉ cảm xúc của người."],
["Thứ tự hợp lý của thư báo sự cố:",["Chi tiết sự cố → ảnh hưởng → đề nghị giải quyết → liên hệ","Liên hệ → đe dọa → chi tiết","Lời kết → chi tiết → lời chào","Chỉ ghi lời đề nghị"],"Đầu tiên giải thích rõ vấn đề."]
]});

L({id:"c2-12",ch:2,no:"12",type:"W",en:"Writing a letter of complaint",vi:"Viết thư khiếu nại",
sum:["Ba câu hỏi: <b>Why</b> bạn khiếu nại? <b>What happened</b> (ngày, giờ, tên nhân viên)? <b>What should happen next</b> (hoàn tiền, xin lỗi, bồi thường)?","Có thể thể hiện bực bội nhưng <b>không thô lỗ</b>; dùng ngôn ngữ trang trọng.","Phân biệt: <b>letter of objection</b> (phản đối việc sắp xảy ra), <b>reminder letter</b> (nhắc việc chưa làm)."],
q:[
["I am writing to complain ___ the service I received on 5 June.",["about","for","to","at"],"complain about something."],
["Thư gửi để ngăn một việc sẽ xảy ra trong tương lai mà bạn không đồng ý là…",["letter of objection","reminder letter","letter of complaint","press release"],"objection = phản đối."],
["Thư nhắc ai đó làm việc quan trọng họ chưa làm là…",["reminder letter","letter of objection","sales letter","cover letter"],"reminder = thư nhắc."],
["I would like a full ___ (hoàn tiền).",["refund","refuse","return back","repay off"],"refund = tiền hoàn lại."],
["Câu khiếu nại vừa tức giận vừa lịch sự:",["I am extremely disappointed with the way my order was handled.","Your staff are idiots.","This is rubbish, you clowns.","I hate your company."],"Trang trọng, không xúc phạm."],
["We expect ___ for the damage caused.",["compensation","compensate","compensating","compensated"],"compensation (n) = bồi thường."],
["Trong thư khiếu nại, nên nêu chi tiết như…",["ngày, giờ và tên nhân viên (nếu phù hợp)","màu sắc yêu thích","tuổi của bạn","thời tiết hôm đó"],"Chi tiết giúp xử lý dễ hơn."],
["I trust you will ___ this matter seriously.",["take","make","do","have"],"take something seriously."]
]});

L({id:"c2-13",ch:2,no:"13",type:"W",en:"Beyond B2B: writing a press release",vi:"Viết thông cáo báo chí",
sum:["Loại: <b>general news</b>, <b>launch</b> (ra mắt sản phẩm), <b>event</b> (sự kiện), <b>staff</b> (thay đổi nhân sự).","Bố cục: <b>letterhead</b> → ngày & <b>For immediate release</b> → <b>headline</b> → đoạn tóm tắt → thân bài (bối cảnh, chi tiết) → thông tin liên hệ/mua hàng.","Viết theo công thức, câu ngắn, ngôi thứ ba, thông tin quan trọng nhất đặt đầu."],
q:[
["A press release about a new product is a ___ press release.",["launch","staff","event","general"],"launch = ra mắt."],
["\"For immediate ___\" means the media can publish it now.",["release","relief","relay","reply"],"For immediate release."],
["What should be at the very top of a press release?",["The company letterhead","The contact person's hobbies","The conclusion","A long story"],"Letterhead có thông tin tổ chức."],
["The paragraph after the headline should…",["sum up the story briefly","give the company's full history","list all employees","contain the price list only"],"Đoạn đầu tóm tắt câu chuyện."],
["A press release announcing a new CEO is a ___ press release.",["staff","launch","event","product"],"staff = thay đổi nhân sự."],
["Thông tin liên hệ của người viết thông cáo đặt ở…",["cuối thông cáo","giữa tiêu đề","trước letterhead","không cần"],"Contact details ở cuối."],
["A clear ___ attracts journalists' attention.","headline","headline = tiêu đề chính."],
["Thông cáo báo chí thường viết ở ngôi…",["thứ ba (The company announced…)","thứ nhất số ít (I think…)","thứ hai (You will…)","không có chủ ngữ"],"Ngôi thứ ba, khách quan."]
]});

L({id:"c2-14",ch:2,no:"14",type:"W",en:"Sales correspondence and copywriting",vi:"Thư bán hàng và viết quảng cáo",
sum:["Câu mệnh lệnh (<b>imperative</b>) dùng cho <b>call to action</b>: dùng động từ nguyên mẫu, không chủ ngữ.","Ví dụ: <b>Order now! / Discover… / Don't miss out! / Sign up today.</b>","Copywriting: nhấn vào lợi ích (<b>benefits</b>) hơn đặc điểm (<b>features</b>), tạo cảm giác cấp bách (<b>limited offer</b>), ngắn gọn, nói trực tiếp với 'you'."],
q:[
["Câu mệnh lệnh được tạo bằng…",["động từ nguyên mẫu, không có chủ ngữ","to + V","V-ing ở đầu câu","chủ ngữ + will"],"Imperative = base form, no subject."],
["___ now and get 20% off!",["Order","Ordering","To order","You ordered"],"Call to action dùng mệnh lệnh."],
["___ miss this limited offer!",["Don't","Not","No to","Doesn't"],"Phủ định của mệnh lệnh: Don't + V."],
["Câu nào là 'call to action'?",["Sign up today for a free trial.","Our company was founded in 1990.","The product is blue.","We have 50 employees."],"Kêu gọi hành động."],
["Copywriting hiệu quả nhấn mạnh vào…",["lợi ích cho khách hàng","thông số kỹ thuật dài","lịch sử giám đốc","giá của đối thủ"],"Benefits over features."],
["Hurry – offer ends ___ Friday!",["on","in","at","since"],"on + thứ trong tuần."],
["___ the difference for yourself. (Khám phá)",["Discover","Discovering","Discovered","To discovering"],"Mệnh lệnh: Discover…"],
["'Limited offer' tạo ra cảm giác…",["cấp bách","nhàm chán","nghi ngờ","bắt buộc pháp lý"],"Urgency khuyến khích mua ngay."]
]});

L({id:"c2-15",ch:2,no:"15",type:"W",en:"Writing a business letter",vi:"Viết thư thương mại",
sum:["Thư giấy vẫn có giá trị: hữu hình, gây ấn tượng, ít người dùng nên nổi bật.","Định dạng: địa chỉ người gửi, ngày, địa chỉ người nhận, lời chào, nội dung căn trái, lời kết, chữ ký.","Chào: <b>Dear Mr/Mrs/Ms + họ</b>; không biết tên: <b>Dear Sir or Madam / To whom it may concern</b>.","Tránh: viết tắt (<b>don't → do not</b>), từ viết tắt, phrasal verbs (<b>find out → discover</b>), từ nhấn mạnh thân mật (<b>really, so</b>), tỉnh lược, từ thân mật (<b>kids, stuff</b>)."],
q:[
["Viết trang trọng: \"We can't attend the meeting.\" →",["We cannot attend the meeting.","We can not attend meeting.","We cannot attending the meeting.","We can't attend."],"Không dùng dạng rút gọn trong thư trang trọng."],
["Thay phrasal verb \"find out\" trong thư trang trọng:",["discover / ascertain","get out","look up to","find in"],"find out → discover."],
["Thay \"put off\" (hoãn) trong thư trang trọng:",["postpone","delay off","cancel up","put away"],"put off → postpone."],
["Lời chào khi biết tên người nhận là phụ nữ, không rõ tình trạng hôn nhân:",["Dear Ms Smith,","Dear Ms Jane,","Hi Jane,","Dear Madam Smith Jane,"],"Ms + họ."],
["___ it may concern, – thường dùng trong thư xin việc, giới thiệu.",["To whom","For who","To who","Whom to"],"To whom it may concern."],
["Từ nào KHÔNG nên dùng trong thư thương mại?",["stuff","items","goods","products"],"stuff là từ thân mật."],
["Nội dung thư thương mại nên được căn…",["trái","giữa","phải","đều hai bên kiểu thơ"],"Bài học: text aligned left."],
["Thay \"really important\" trong thư trang trọng:",["extremely important / of great importance","so so important","super important","totally important"],"Tránh từ nhấn mạnh thân mật."],
["Viết trang trọng: \"Thanks for your letter.\" →",["Thank you for your letter.","Thx for ur letter.","Cheers for the letter.","Ta for the letter."],"Không viết tắt, không thân mật."]
]});

// CHƯƠNG 3 — Đàm phán và ngữ pháp nâng cao
L({id:"c3-01",ch:3,no:"1",type:"S",en:"Introduction to negotiations",vi:"Nhập môn đàm phán & động từ khuyết thiếu",
sum:["Đàm phán: quá trình giải quyết xung đột, đạt thỏa thuận giữa các bên có lợi ích khác nhau. Chuẩn bị kỹ mới đạt kết quả tối ưu.","Hiện tại: <b>modal + V nguyên mẫu</b> (You must finish…).","Quá khứ: <b>modal + have + V3</b> (You could have finished…).","Phủ định quá khứ: <b>modal + not + have + V3</b> (You should not have allowed…)."],
q:[
["You ___ finish the report before the meeting – it's essential.",["must","might","could have","would have"],"must = bắt buộc."],
["You could have ___ the report earlier. (đã có thể làm nhưng không làm)",["finished","finish","finishing","to finish"],"could have + V3."],
["You should not ___ allowed her to accept those terms so quickly.",["have","had","has","having"],"should not have + V3 = lẽ ra không nên."],
["I would have helped, but I didn't want to ___ (lấn quyền).",["overstep","overlook","overtake","overcome"],"overstep = vượt quá giới hạn/vai trò."],
["Modal verb luôn đi với động từ chính ở dạng…",["nguyên mẫu không 'to'","V-ing","to + V","V3 luôn luôn"],"modal + bare infinitive."],
["You ___ not have known about this – nobody told you.",["could","must to","should to","will"],"could not have known = không thể đã biết."],
["Negotiation là quá trình…",["giải quyết bất đồng để đạt thỏa thuận","ra lệnh cho đối tác","ký hợp đồng mà không thảo luận","chỉ dành cho luật sư"],"Định nghĩa trong bài."],
["Who knows? It ___ have been a great speech, but we left early.",["might","must to","shall","needn't to"],"might have + V3 = có lẽ đã."]
]});

L({id:"c3-02",ch:3,no:"2",type:"S",en:"Using phrasal verbs in a negotiation",vi:"Cụm động từ dùng trong đàm phán (put, come, get…)",
sum:["<b>put off</b>: hoãn; <b>put up with</b>: chịu đựng; <b>put down</b>: ghi lại, đề xuất.","<b>come up with</b>: nghĩ ra; <b>come across</b>: tạo ấn tượng / tình cờ gặp; <b>come through</b>: được thực hiện, chuyển đến; <b>come down with</b>: bị (ốm).","<b>get off to a good start</b>: khởi đầu tốt; <b>get through</b>: vượt qua, hoàn thành; <b>get into</b>: đi sâu vào.","<b>go against</b>: cạnh tranh / đi ngược; <b>keep up with</b>: theo kịp; <b>make up for</b>: bù đắp."],
q:[
["We can ___ the proposal until next week; it won't be too late.",["put off","put up with","come across","get through"],"put off = hoãn."],
["We need to ___ a plan of action before the client arrives.",["come up with","come down with","put up with","get off"],"come up with = nghĩ ra."],
["It's important that we ___ well in this meeting – first impressions matter.",["come across","come through","put off","get into"],"come across well = tạo ấn tượng tốt."],
["I can't ___ these delays any longer!",["put up with","put off","come up with","make up for"],"put up with = chịu đựng."],
["We're ___ three other competitors for this contract.",["going against","going through","going off","getting over"],"go against = cạnh tranh với."],
["The payments finally ___ yesterday.",["came through","came across","came up","put down"],"come through = (tiền, giấy tờ) đến/được chấp thuận."],
["We'll work extra hours to ___ lost time.",["make up for","keep up with","put off","get away"],"make up for = bù đắp."],
["I can't ___ all the details now – there are too many.",["get into","get off","put up","come down"],"get into (details) = đi vào chi tiết."],
["Martin is getting ___ to a great start in his new job.","off","get off to a great start = khởi đầu thuận lợi."],
["I think I'm coming down ___ a cold.",["with","to","on","for"],"come down with + bệnh."]
]});

L({id:"c3-03",ch:3,no:"3",type:"S",en:"Using concessive structures",vi:"Mệnh đề nhượng bộ",
sum:["Liên từ + mệnh đề: <b>although, even though</b> (thừa nhận ý ngược lại), <b>even if</b> (dù có thế nào thì mệnh đề chính vẫn đúng), <b>not even if</b> (dù thế nào cũng không).","Giới từ + danh từ/V-ing: <b>despite, in spite of</b>.","<b>regardless of (whether)</b>: bất kể – thừa nhận nhưng vẫn ưu tiên ý chính.","Rất hữu ích khi đàm phán: thừa nhận quan điểm bên kia trước khi nêu ý mình."],
q:[
["___ the price is high, the quality justifies it.",["Although","Despite","In spite of","Regardless"],"Although + mệnh đề."],
["___ the high price, we signed the contract.",["Despite","Although","Even though","Even if"],"Despite + danh từ."],
["In spite of ___ late, he still got the job.",["arriving","he arrived","arrive","to arrive"],"in spite of + V-ing."],
["We'll launch on Monday ___ the weather is bad. (dù thế nào cũng launch)",["even if","despite","in spite","regardless"],"even if + mệnh đề = cho dù."],
["I won't sign it, not ___ if you double the offer.",["even","ever","though","although"],"not even if = dù có… cũng không."],
["We will proceed regardless ___ whether they agree.",["of","to","for","with"],"regardless of whether…"],
["___ though I understand your concerns, I still think we should go ahead.",["Even","Despite","Although","Regardless"],"Even though + mệnh đề."],
["Câu nào SAI?",["Despite we were tired, we finished the work.","Despite being tired, we finished the work.","Although we were tired, we finished the work.","In spite of our tiredness, we finished the work."],"Despite không đi với mệnh đề đầy đủ."]
]});

L({id:"c3-04",ch:3,no:"4",type:"S",en:"Advanced structures to express modality",vi:"Diễn tả bắt buộc, cần thiết và miễn cưỡng",
sum:["Động từ: <b>force, oblige, require, demand, forbid</b>.","Tính từ: <b>necessary, compulsory, obligatory, essential</b>.","<b>be obliged to</b>, <b>be required to</b>, <b>be supposed to</b>, <b>be meant to</b>.","Miễn cưỡng: <b>I'm reluctant to… / I'd rather not… / I'm not keen on… / If I must…</b>"],
q:[
["His boss ___ him to take on the extra work.",["forced","made","required of","demanded to"],"force somebody to do something."],
["I ___ you from leaving the office early today.",["forbid","force","oblige","require"],"forbid somebody from doing = cấm."],
["Applicants are ___ to submit three references.",["obliged","obligatory","obliging","obligation"],"be obliged to + V."],
["Wearing a helmet on site is ___ (bắt buộc theo quy định).",["compulsory","optional","reluctant","forbidden to"],"compulsory = bắt buộc."],
["They ___ an explanation for his behaviour.",["demanded","forbade","obliged","forced"],"demand something = đòi hỏi."],
["I'm ___ to accept this offer – the terms aren't good. (miễn cưỡng)",["reluctant","obligatory","essential","required"],"reluctant to + V = miễn cưỡng."],
["It's ___ that I check my emails every hour.",["essential","essentially","necessity","oblige"],"It's essential that… = điều thiết yếu là…"],
["This project was ___ to be much quicker. (đáng lẽ ra)",["meant","mean","meaning","means"],"be meant to = đáng lẽ phải."]
]});

L({id:"c3-05",ch:3,no:"5",type:"S",en:"Expressing regrets and criticisms",vi:"Diễn tả ước muốn, hối tiếc và phê bình khéo",
sum:["Ước hiện tại: <b>wish + quá khứ đơn</b> (I wish I were/had…). <b>were</b> chuẩn hơn <b>was</b>.","Hối tiếc quá khứ: <b>wish + quá khứ hoàn thành</b> (I wish I had studied…). <b>If only</b> mạnh hơn wish.","Muốn người/việc khác thay đổi: <b>wish + would</b> (thường bực bội). Với bản thân: <b>wish + could</b>.","Phê bình khéo (<b>with tact</b>): mang tính xây dựng, không buộc tội; có thể khen trước rồi góp ý."],
q:[
["I wish I ___ more time to finish the report. (hiện tại)",["had","have","will have","had had"],"wish + quá khứ đơn cho hiện tại."],
["I wish I ___ rich. (chuẩn ngữ pháp)",["were","am","be","will be"],"wish + were (giả định)."],
["I wish I ___ harder at university. (hối tiếc quá khứ)",["had studied","studied","would study","have studied"],"wish + quá khứ hoàn thành."],
["I wish that noise ___ stop!",["would","will","could have","had"],"wish + would: mong điều khác thay đổi (bực bội)."],
["I wish I ___ speak Japanese. (về khả năng bản thân)",["could","would","will","can"],"Với bản thân dùng could, không dùng would."],
["___ I had listened to your advice!",["If only","Only if","Wish","Even if"],"If only = giá mà (mạnh hơn wish)."],
["Câu phê bình khéo léo nhất:",["Your report is well researched; perhaps the conclusion could be a little clearer.","Your report is terrible.","Why do you always make mistakes?","Nobody can understand this."],"Khen trước, góp ý mang tính xây dựng."],
["Criticising with ___ means helping the person improve without being accusatory.","tact","with tact = khéo léo."]
]});

L({id:"c3-06",ch:3,no:"6",type:"S",en:"Admitting fault and apologising",vi:"Nhận lỗi và xin lỗi",
sum:["Xin lỗi: <b>I'm (terribly) sorry for… / I apologise for… / Please accept my apologies for… / I would like to express my regret for…</b> (thân mật: <b>My bad!</b>)","Việc đã xảy ra: <b>sorry for having + V3 / sorry to have + V3 / sorry (that) + quá khứ</b>.","<b>I was sorry I…</b> = lúc đó tôi đã thấy tiếc (giờ có thể không còn).","Chấp nhận lời xin lỗi: <b>Never mind. / Don't worry about it. / No harm done. / It could happen to anyone.</b>"],
q:[
["Please ___ my apologies for the delay.",["accept","take","receive to","agree"],"Please accept my apologies for…"],
["I apologise ___ the inconvenience caused.",["for","about","to","of"],"apologise for something."],
["I'm sorry for ___ your vase.",["having broken","have broken","broke","to having broken"],"sorry for + having + V3."],
["I'm sorry to ___ kept you waiting.",["have","having","had","has"],"sorry to have + V3."],
["Câu nào ít trang trọng nhất?",["My bad!","I must apologise for the error.","Please accept my apologies.","I would like to express my regret."],"My bad! = lỗi tôi (rất thân mật)."],
["Câu chấp nhận lời xin lỗi:",["No harm done.","I apologise for that.","You must apologise.","I'm sorry too much."],"No harm done = không sao đâu."],
["\"I was sorry I broke your vase yesterday\" ngụ ý…",["hôm qua tôi thấy tiếc, nhưng có thể nay không còn","tôi vẫn đang rất tiếc","tôi sẽ làm vỡ bình","tôi chưa làm vỡ"],"Thì quá khứ của 'sorry' giới hạn cảm xúc ở quá khứ."],
["Don't worry ___ it – it could happen to anyone.",["about","for","of","on"],"Don't worry about it."]
]});

L({id:"c3-07",ch:3,no:"7",type:"S",en:"Speculation and deduction",vi:"Phỏng đoán và suy luận",
sum:["<b>speculate</b>: phỏng đoán không có bằng chứng chắc; <b>deduce/infer</b>: suy luận từ dữ kiện.","<b>be bound to + V</b>: chắc chắn sẽ; <b>I daresay</b>: tôi cho là có lẽ.","<b>in all likelihood</b>: rất có khả năng; <b>for the foreseeable future</b>: trong tương lai gần có thể thấy.","<b>verdict</b>: phán quyết, kết luận; <b>ruminate</b>: suy nghĩ đi nghĩ lại."],
q:[
["Now that I've missed the train, I'm ___ to be late.",["bound","sure of","likely of","certain of"],"be bound to + V = chắc chắn sẽ."],
["I ___ we'll have to move the event indoors – it looks like rain.",["daresay","dare to say","dared","daring"],"I daresay = tôi cho rằng có lẽ."],
["I ___ from his surprised look that he hadn't known.",["inferred","implied","speculated on","bound"],"infer = suy ra."],
["The board finally reached a ___: the company needed to downsize.",["verdict","speculation","rumination","likelihood"],"reach a verdict = đi đến kết luận."],
["The project has been abandoned for the ___ future.",["foreseeable","foreseen","forecast","foresight"],"for the foreseeable future."],
["In all ___, she won't come – she rarely socialises.","likelihood","in all likelihood = rất có thể."],
["Don't ___ on it – there's nothing more you can do now.",["ruminate","infer","deduce","daresay"],"ruminate = nghiền ngẫm (việc không thay đổi được)."],
["Speculation khác deduction ở chỗ…",["speculation dựa vào phỏng đoán, ít bằng chứng","speculation luôn đúng","deduction không cần thông tin","hai từ giống hệt"],"Deduction dựa trên dữ kiện."]
]});

L({id:"c3-08",ch:3,no:"8",type:"S",en:"Negotiating and dealing with conflict",vi:"Đàm phán và xử lý xung đột",
sum:["<b>compromise</b>: thỏa hiệp; <b>reach a compromise / come to an arrangement</b>.","<b>perspective</b>: góc nhìn; <b>put yourself in someone's shoes</b>.","<b>convince / persuade</b>, <b>resolve</b> (giải quyết), <b>cooperate</b> (hợp tác), <b>alternative</b> (phương án khác).","Câu xoa dịu: <b>I can see it from your point of view. / You've got every right to be angry, but… / Let's try to figure this out.</b>"],
q:[
["The company and the union finally reached a ___.",["compromise","perspective","conflict","convince"],"reach a compromise = đạt thỏa hiệp."],
["Try to see things from her ___.",["perspective","perspire","prospective","persuasion"],"from somebody's perspective = từ góc nhìn của ai."],
["When I put myself in your ___, I can see why you're angry.",["shoes","feet","place's","boots"],"put yourself in someone's shoes = đặt mình vào vị trí người khác."],
["If they can't ___ their differences, the partnership may end.",["resolve","revolve","reserve","result"],"resolve differences = giải quyết bất đồng."],
["We can offer you an ___ product, but no refund.",["alternative","alternate-ly","alter","alteration"],"alternative = phương án/sản phẩm thay thế."],
["You both play key roles, so you need to find a way to ___.",["cooperate","compete","conflict","compromise on to"],"cooperate = hợp tác."],
["I'm sure we can come to an ___.","arrangement","come to an arrangement = đi đến thỏa thuận."],
["Câu xoa dịu xung đột tốt nhất:",["You've got every right to be upset, but let's try to find a solution.","Calm down, you're overreacting.","That's your problem.","I don't care."],"Thừa nhận cảm xúc + hướng đến giải pháp."]
]});

L({id:"c3-09",ch:3,no:"9",type:"G",en:"Advanced phrasal verbs in focus",vi:"Cụm động từ nâng cao",
sum:["Nội động từ (không tân ngữ) luôn <b>không tách</b> được: eat out.","Ngoại động từ: có loại <b>tách được</b> (turn the radio off / turn it off) và <b>không tách</b> (run into my neighbour).","Với đại từ, cụm tách được phải đặt đại từ ở giữa: <b>turn it off</b> (✗ turn off it).","Ra quyết định: <b>come around (to)</b>: dần đồng ý; <b>mull over</b>: cân nhắc kỹ. Sự thật: <b>own up</b>: thú nhận; <b>cover up</b>: che giấu; <b>come out</b>: lộ ra. Nhân quả: <b>stem from</b>: bắt nguồn từ; <b>turn into</b>: biến thành; <b>bring about</b>: gây ra."],
q:[
["Can you turn the radio off? – I asked you to turn ___!",["it off","off it","it","off"],"Đại từ đặt giữa động từ và tiểu từ."],
["I ___ my old boss at the supermarket yesterday (tình cờ gặp).",["ran into","ran out","ran over it","ran off"],"run into = tình cờ gặp (không tách)."],
["I hope he'll come ___ to my way of thinking.",["around","over to","out","up"],"come around (to) = dần đồng ý."],
["Take some time to ___ the offer before you decide.",["mull over","mull out","stem from","own up"],"mull over = cân nhắc kỹ."],
["The success of the business ___ its founder's enthusiasm.",["stemmed from","turned into","owned up","covered up"],"stem from = bắt nguồn từ."],
["A quick coffee ___ the whole afternoon!",["turned into","stemmed from","came around","mulled over"],"turn into = biến thành."],
["He finally ___ to breaking the printer.",["owned up","covered up","came out","turned up"],"own up (to) = thú nhận."],
["The company tried to ___ the scandal, but the truth came out.",["cover up","own up","mull over","bring up to"],"cover up = che đậy."],
["Phrasal verb nội động từ (intransitive) thì…",["không có tân ngữ và không tách được","luôn có tân ngữ","luôn tách được","chỉ dùng trong văn trang trọng"],"Intransitive = no object, inseparable."],
["The new policy ___ big changes in the department (gây ra).",["brought about","brought up to","came about by","turned around into"],"bring about = gây ra, mang lại."]
]});

L({id:"c3-10",ch:3,no:"10",type:"S",en:"Advanced contract negotiations",vi:"Đàm phán hợp đồng lao động",
sum:["Bốn điểm: <b>attitude</b> (thái độ xây dựng), <b>clear communication</b>, <b>be realistic</b> (không cứng nhắc vô lý), <b>think long-term</b>.","Cụm hữu ích: <b>I was hoping for… / Would you be open to…? / Is there any flexibility on…? / I'd be willing to… if…</b>","<b>performance review</b>: đánh giá hiệu suất – cơ hội đàm phán lại hợp đồng (<b>renegotiate</b>).","Từ vựng: <b>salary package, benefits, notice period, probation period, counter-offer</b>."],
q:[
["Is there any ___ on the starting salary?",["flexibility","flexible","flex","flexibly"],"Is there any flexibility on…? = có thể linh hoạt không?"],
["Would you be ___ to a four-day week?",["open","opened","opening","openly"],"Would you be open to + N/V-ing?"],
["After a year, I'll have a performance ___ and can renegotiate my contract.",["review","revision","reviewer","viewing"],"performance review."],
["The time you must work after resigning is the notice ___.",["period","time","term-s","length"],"notice period = thời gian báo trước."],
["The first months when your work is tested is the ___ period.",["probation","probe","prohibition","probability"],"probation period = thời gian thử việc."],
["The company rejected my request but made a ___-offer.","counter","counter-offer = đề nghị đáp lại."],
["Theo bài học, khi đàm phán hợp đồng nên…",["thực tế và nghĩ dài hạn","đòi càng nhiều càng tốt bằng mọi giá","không bao giờ nhượng bộ","im lặng hoàn toàn"],"Be realistic, think long-term."],
["I'd be willing to take on more responsibility ___ the salary reflected it.",["if","unless","despite","although"],"I'd be willing to… if… = điều kiện trao đổi."]
]});

L({id:"c3-11",ch:3,no:"11",type:"S",en:"Negotiating",vi:"Chiến lược đàm phán",
sum:["<b>room for negotiation</b>: còn chỗ thương lượng; <b>enter into negotiations</b>: bước vào đàm phán.","<b>come to a compromise</b>; <b>barter</b>: trao đổi hàng – dịch vụ không dùng tiền; <b>bargain</b>: mặc cả / món hời.","<b>mediation</b>: hòa giải qua bên thứ ba; <b>intervention</b>: can thiệp; <b>diplomacy</b>: ngoại giao; <b>behind-the-scenes</b>: hậu trường.","Chiến lược: nhượng bộ (<b>concede a point</b>), đẩy quan điểm, tìm <b>common ground</b> – win-win."],
q:[
["The car costs £25,000, but there's ___ for negotiation.",["room","space for","place","area"],"room for negotiation."],
["The two leaders decided to formally ___ negotiations.",["enter into","come into","get in","put into"],"enter into negotiations."],
["An exchange of goods or services instead of money is a ___.",["barter","bargain","mediation","diplomacy"],"barter = trao đổi hàng lấy hàng."],
["___ means bringing in a third party to help both sides find common ground.",["Mediation","Intervention","Barter","Diplomacy"],"mediation = hòa giải."],
["Through negotiation, both sides can find common ___.",["ground","land","floor","base"],"common ground = điểm chung."],
["The two heads finally ___ to a compromise.",["came","did","made","reached to"],"come to a compromise."],
["Negotiation between governments of different countries is ___.",["diplomacy","barter","bargaining chip","intervention"],"diplomacy = ngoại giao."],
["Some people prefer to work ___ rather than publicly.",["behind the scenes","in front of scenes","under the table","on the stage"],"behind the scenes = ở hậu trường."],
["\"I'll concede that point, but…\" nghĩa là…",["Tôi nhượng bộ điểm đó, nhưng…","Tôi phản đối hoàn toàn","Tôi không hiểu","Tôi rút khỏi đàm phán"],"concede = thừa nhận/nhượng bộ."]
]});

L({id:"c3-12",ch:3,no:"12",type:"G",en:"Advanced uses of the passive voice",vi:"Câu bị động nâng cao",
sum:["<b>be + V3</b> theo thì; dùng <b>by</b> khi muốn nêu tác nhân; bỏ by khi không biết/không quan trọng/hiển nhiên.","Tương lai: <b>will be + V3</b>; tương lai hoàn thành: <b>will have been + V3</b>.","<b>be born</b> là bị động phổ biến.","Nội động từ (arrive, sleep, cycle) và nhiều động từ trạng thái (have = sở hữu, belong) <b>không</b> dùng bị động.","Bị động thân mật: <b>get + V3</b> (He got fired)."],
q:[
["The new office ___ next spring.",["will be opened","will open by","is going opened","will been opened"],"will be + V3."],
["By 2030, all the old machines ___ replaced.",["will have been","will be been","have been","will having been"],"will have been + V3 = sẽ đã được."],
["Where ___ you born?",["were","did","are","have"],"be born – quá khứ: were you born."],
["Câu nào KHÔNG thể chuyển sang bị động?",["This bag belongs to Helen.","The manager signed the contract.","Someone stole my laptop.","They built the factory in 2010."],"belong là động từ trạng thái, không có bị động."],
["He ___ fired for being late every day. (thân mật)",["got","get","was get","getting"],"get + V3 = bị động thân mật."],
["Câu nào nên bỏ 'by…'?",["My car was stolen by someone.","Hamlet was written by Shakespeare.","The design was created by our team in Hanoi.","The award was presented by the Prime Minister."],"'by someone' không cung cấp thông tin → bỏ đi."],
["Nội động từ như 'arrive' không có dạng bị động vì…",["không có tân ngữ","luôn ở thì tương lai","là động từ bất quy tắc","chỉ dùng trong văn nói"],"Intransitive verbs have no object."],
["The results ___ announced tomorrow.",["will be","will","are be","will been"],"will be + V3."]
]});

L({id:"c3-13",ch:3,no:"13",type:"G",en:"Modals of obligation and permission",vi:"Động từ khuyết thiếu: bắt buộc và cho phép",
sum:["<b>must</b>: bắt buộc từ người nói; <b>have to</b>: bắt buộc từ bên ngoài (luật, quy định).","<b>mustn't</b>: cấm. <b>don't have to / needn't</b>: không cần thiết.","<b>should / ought to</b>: nên (lời khuyên); ought to trang trọng hơn.","<b>will</b> (bán khuyết thiếu): yêu cầu hoặc cho phép (Will you sign here?).","<b>Ellipsis</b>: lược bỏ từ mà không đổi nghĩa (I can't come, but she can.)."],
q:[
["You ___ smoke in the building – it's against the law.",["mustn't","don't have to","needn't","shouldn't have"],"Cấm → mustn't."],
["You ___ wear a tie – the dress code is casual.",["don't have to","mustn't","can't","ought"],"Không bắt buộc → don't have to."],
["In Vietnam, companies ___ submit their tax returns by the deadline (luật quy định).",["have to","mustn't","needn't","might"],"Bắt buộc từ bên ngoài → have to."],
["I ___ remember to call my mother tonight. (tự bản thân thấy cần)",["must","have to by law","needn't","mustn't"],"must = bắt buộc từ phía người nói."],
["You ___ to apologise to her.",["ought","should","must","need"],"ought to + V."],
["You ___ come in tomorrow – it's a holiday.",["needn't","don't need","oughtn't","shan't to"],"needn't = không cần."],
["Ellipsis: \"I can't attend the meeting, but Lan ___.\"",["can","can attend the meeting too, she will","does","is"],"Lược bỏ phần lặp lại: but Lan can."],
["'Mustn't' và 'don't have to' khác nhau ở chỗ…",["mustn't = cấm; don't have to = không bắt buộc","giống hệt nhau","don't have to = cấm","mustn't = không cần"],"Đây là lỗi phổ biến."]
]});

L({id:"c3-14",ch:3,no:"14",type:"G",en:"Advanced structures to emphasise",vi:"Cấu trúc nhấn mạnh nâng cao",
sum:["<b>The reason why… is… / The thing that… is… / The problem is that… / The fact that… / The point is…</b>","Tính từ nhấn mạnh: <b>crucial, vital, essential, paramount, imperative</b> (It is crucial that… / It is vital to…).","Mệnh lệnh trong email/văn học thuật: <b>See, Consider, Note, Observe</b>.","Mệnh đề không chia thì (-ed): <b>Attached to this email are… / Compared to his colleagues, he…</b>"],
q:[
["The ___ why we lost the contract is that our price was too high.",["reason","fact","thing which","point of"],"The reason why… is that…"],
["The ___ that worries me most is the deadline.",["thing","reason why","fact is","point"],"The thing that… is…"],
["It is ___ that all staff attend the safety training.",["vital","vitally","vitality","vitals"],"It is vital that… = điều cực kỳ quan trọng là…"],
["___ the table below for the full results.",["See","Seeing","Seen","To seeing"],"Mệnh lệnh hướng sự chú ý: See…"],
["___ to this email are my CV and cover letter.",["Attached","Attaching","Attach","Attachment"],"Đảo ngữ với mệnh đề -ed: Attached to this email are…"],
["___ to his colleagues, he is a very hard worker.",["Compared","Comparing","Compare","Comparison"],"Compared to… = So với…"],
["Please ___ that the office will be closed on Monday.",["note","noting","noted","notes"],"Please note that…"],
["The ___ is, we simply don't have the budget.",["point","reason why","thing which","fact of"],"The point is… = Vấn đề là…"]
]});

L({id:"c3-15",ch:3,no:"15",type:"G",en:"Advanced comparative clauses",vi:"Mệnh đề so sánh nâng cao",
sum:["<b>adj + enough + to V</b>: đủ… để (I am tired enough to sleep for a week). Hai vế phải cùng chiều khẳng định/phủ định.","<b>It is better to… than to…</b>","<b>rather than</b> + V (không chia): I'd like to work from home rather than go into the office.","<b>as if / as though</b> + mệnh đề: như thể.","Mệnh đề V-ing đầu câu – chủ ngữ phải trùng với mệnh đề chính.","<b>unless</b> = if not; <b>provided (that)</b> = với điều kiện là."],
q:[
["I'm not rich ___ to buy that house.",["enough","too","so","such"],"adj + enough + to V."],
["It's better to discuss the problem ___ to ignore it.",["than","then","rather","as"],"It's better to… than to…"],
["I'd like to work from home ___ than go into the office.",["rather","better","more","instead"],"rather than + V nguyên mẫu."],
["He looked at me as ___ I'd made a huge mistake.",["though","if though","like as","as"],"as though / as if + mệnh đề."],
["___ a lot of experience, I am confident I can do this job.",["Having","Had","Have","To having"],"Mệnh đề V-ing: Having… (chủ ngữ là 'I')."],
["I'll see you at 12 ___ something changes.",["unless","if","provided","as long"],"unless = trừ khi."],
["You can have a raise ___ that you work extra hard.",["provided","unless","rather","as if"],"provided (that) = với điều kiện."],
["Câu nào có lỗi 'chủ ngữ treo' (dangling)?",["Walking into the office, the computer was broken.","Walking into the office, I saw the broken computer.","Having finished the report, she went home.","Feeling tired, he left early."],"Máy tính không thể 'walking' → chủ ngữ phải trùng."]
]});

L({id:"c3-16",ch:3,no:"16",type:"S",en:"Expressing wishes and regrets",vi:"Ước muốn và hối tiếc",
sum:["Tương lai: <b>wish / if only + S + would + V</b>; về bản thân dùng <b>could</b>.","Hiện tại: <b>wish + quá khứ đơn</b>; bản thân: <b>wish + could + V</b>.","Quá khứ: <b>wish / if only + quá khứ hoàn thành</b>; <b>wish + could have + V3</b>.","<b>hope</b> cho điều thực tế, có khả năng: hope + S + V.","Hối tiếc: <b>should have + V3</b>; <b>regret + V-ing</b>."],
q:[
["I ___ you get the job – good luck tomorrow!",["hope","wish","if only","regret"],"Điều có khả năng xảy ra → hope."],
["I wish my colleague ___ stop interrupting me.",["would","will","could have","had"],"wish + would: mong người khác thay đổi."],
["I wish I ___ come to your party, but I'm abroad. (bản thân)",["could","would","will","can"],"Về bản thân dùng could."],
["I should ___ booked the tickets earlier – now they're sold out.",["have","had","has","to have"],"should have + V3 = lẽ ra nên."],
["I regret ___ him my password.",["giving","to give","give","gave"],"regret + V-ing = hối tiếc đã làm."],
["If only I ___ the train this morning!",["hadn't missed","didn't miss","wouldn't miss","haven't missed"],"If only + quá khứ hoàn thành = hối tiếc quá khứ."],
["I wish I could ___ helped you yesterday.",["have","had","has","having"],"wish + could have + V3."],
["I wish it ___ so cold today.",["weren't","isn't","won't be","hasn't been"],"Ước hiện tại → quá khứ đơn (were)."]
]});

L({id:"c3-17",ch:3,no:"17",type:"S",en:"Expressing empathy and understanding",vi:"Thể hiện sự đồng cảm và thấu hiểu",
sum:["<b>empathy</b>: đồng cảm (cảm nhận như chính mình); <b>sympathy</b>: thương cảm; <b>compassion</b>: lòng trắc ẩn; <b>pity</b>: thương hại.","<b>rapport</b>: mối quan hệ hòa hợp; <b>inconsiderate</b>: thiếu chu đáo.","Cách thấu hiểu: chú ý tín hiệu cảm xúc, lắng nghe, nhạy cảm, nhìn từ góc độ khác, chủ động giúp đỡ.","<b>Active listening</b>: tập trung, giao tiếp bằng mắt, diễn đạt lại để kiểm tra hiểu đúng, nhận diện cảm xúc của mình.","<b>Soft skills</b> (kỹ năng mềm) vs <b>hard skills</b> (kỹ năng chuyên môn)."],
q:[
["I managed to develop a strong ___ with my team.",["rapport","report","pity","sympathy for"],"rapport = mối quan hệ thân thiện, hiểu nhau."],
["Mark's comments were rude and ___.",["inconsiderate","considerate","considered","consideration"],"inconsiderate = thiếu chu đáo, không nghĩ cho người khác."],
["___ is a deep awareness of others' feelings, as if they were your own.",["Empathy","Pity","Apathy","Rapport"],"empathy = đồng cảm."],
["Rephrasing what the speaker said to check understanding is part of active ___.","listening","active listening = lắng nghe chủ động."],
["Empathy and communication are ___ skills.",["soft","hard","technical","job-specific"],"Soft skills = kỹ năng mềm."],
["Câu thể hiện sự đồng cảm:",["That must be really difficult for you.","Just get over it.","It's not a big deal.","Stop worrying."],"Ghi nhận cảm xúc người khác."],
["\"Put yourself in someone else's ___\" means imagine their situation.",["shoes","hands","house","chair"],"put yourself in someone's shoes."],
["Kỹ năng KHÔNG thuộc active listening:",["Ngắt lời để đưa ý kiến của mình ngay","Duy trì giao tiếp bằng mắt","Tập trung vào người nói","Diễn đạt lại để kiểm tra"],"Ngắt lời là ngược với lắng nghe chủ động."]
]});

L({id:"c3-18",ch:3,no:"18",type:"G",en:"The third and mixed conditionals",vi:"Câu điều kiện loại 3 và hỗn hợp",
sum:["Loại 0: sự thật; loại 1: có thể xảy ra; loại 2: khó/không thể ở hiện tại.","<b>Loại 3</b>: If + quá khứ hoàn thành, would/could/might + have + V3 – điều không xảy ra trong quá khứ (thường là hối tiếc).","<b>Hỗn hợp 3→2</b>: If + quá khứ hoàn thành, would + V – quá khứ ảnh hưởng hiện tại.","<b>Hỗn hợp 2→3</b>: If + quá khứ đơn, would have + V3 – đặc điểm hiện tại giải thích việc quá khứ."],
q:[
["If we had left earlier, we ___ the train.",["wouldn't have missed","wouldn't miss","won't miss","didn't miss"],"Loại 3: would have + V3."],
["If she ___ harder, she would have passed the exam.",["had studied","studied","has studied","would study"],"Loại 3: If + had + V3."],
["If I had taken that job, I ___ in London now.",["would be living","would have lived","will live","lived"],"Hỗn hợp: quá khứ → kết quả hiện tại (now)."],
["If you ___ more organised, you wouldn't have lost your passport.",["were","had been","are","would be"],"Hỗn hợp: đặc điểm hiện tại (were) → kết quả quá khứ."],
["If they had invested more, they ___ have won the contract. (có thể)",["might","will","can","must"],"might/could have + V3."],
["Điền dạng đúng: If I ___ (know) about the meeting, I would have come.","had known","Loại 3: had + V3."],
["Câu điều kiện loại 3 diễn tả…",["một tình huống không xảy ra trong quá khứ và kết quả tưởng tượng","sự thật hiển nhiên","kế hoạch tương lai","thói quen hiện tại"],"Định nghĩa loại 3."],
["If he hadn't lost his job, he ___ so worried now.",["wouldn't be","wouldn't have been","won't be","isn't"],"Hỗn hợp 3→2: kết quả hiện tại."]
]});

L({id:"c3-19",ch:3,no:"19",type:"G",en:"Modality in focus: might, may and dare",vi:"Might, may và dare",
sum:["Xin phép/yêu cầu lịch sự: ưu tiên <b>may</b> (May I…?). <b>Might I…?</b> rất trang trọng, cổ điển.","Trong đàm phán: <b>May I make a suggestion? / May I interject?</b>","Phê bình gián tiếp: <b>Might I suggest that…? / Might it be better to…?</b>","Đoán về quá khứ: <b>may/might + have + V3</b>. Nhượng bộ: <b>might…, but…</b>","<b>dare</b> (bán khuyết thiếu): How dare you! / I daren't… / I dare say… / Don't you dare!"],
q:[
["___ I make a suggestion?",["May","Must","Will","Dare"],"May I…? = xin phép lịch sự."],
["___ I suggest that instead of cutting staff, we reduce travel costs?",["Might","Must","Dare","Shall to"],"Might I suggest…? = phê bình/đề xuất gián tiếp."],
["She ___ have missed the email – she hasn't replied.",["might","dare","must to","shall"],"might have + V3 = có lẽ đã."],
["Your offer ___ be viable in the short term, but it isn't sustainable.",["might","dare","must","shall"],"might…, but… = nhượng bộ."],
["How ___ you speak to me like that!",["dare","may","might","need"],"How dare you…! = sao anh dám…!"],
["I ___ say you're tired after such a long flight.",["dare","dares","dared to","daring"],"I dare say = tôi đoán là."],
["Don't you ___ touch that!",["dare","might","may","must"],"Don't you dare! = Cấm/không được."],
["Dare ở dạng khuyết thiếu thì…",["không có 'to' và không thêm -s ở ngôi thứ ba","luôn có 'to'","luôn thêm -s","chỉ dùng trong câu khẳng định"],"He daren't ask (không phải dares not to)."],
["___ I interject for a moment?",["May","Dare","Must","Need"],"May I interject? = cho phép tôi xen vào."]
]});

L({id:"c3-20",ch:3,no:"20",type:"S",en:"Paraphrasing and reframing ideas",vi:"Diễn giải lại và định khung lại ý tưởng",
sum:["<b>Paraphrase</b>: tóm tắt lại điều đã nói bằng lời mình, giữ ý chính.","<b>Reframe</b>: mở rộng ý, nhìn từ góc độ khác và thêm ý kiến/nghĩa của mình.","Cách diễn giải: dùng từ đồng nghĩa, đổi loại từ, đổi chủ động ↔ bị động, đổi cấu trúc câu.","Cụm: <b>In other words… / What you're saying is… / So, if I understand correctly… / Another way of looking at it is…</b>"],
q:[
["\"In other ___, we need to cut costs.\"",["words","ways","terms of","sayings"],"In other words = nói cách khác."],
["Paraphrasing là…",["tóm tắt lại ý đã nói bằng lời của mình","thêm hoàn toàn ý kiến cá nhân mới","dịch sang ngôn ngữ khác","chép nguyên văn"],"Paraphrase = diễn đạt lại, giữ ý chính."],
["Reframing khác paraphrasing ở chỗ…",["reframing thêm góc nhìn và ý kiến của mình","reframing ngắn hơn","reframing chép nguyên văn","không khác"],"Reframe = mở rộng và đổi góc nhìn."],
["Paraphrase: \"The meeting was postponed.\" →",["The meeting was put back to a later date.","The meeting was cancelled forever.","The meeting was brought forward.","The meeting was great."],"postpone = put back/delay."],
["\"So, if I understand ___, you want more time?\"",["correctly","correct","correction","correctness"],"if I understand correctly = nếu tôi hiểu đúng."],
["Another ___ of looking at it is as an opportunity, not a problem.",["way","word","mean","sense"],"Another way of looking at it… = reframing."],
["Kỹ thuật KHÔNG phải cách paraphrase:",["Chép y nguyên câu gốc","Dùng từ đồng nghĩa","Đổi chủ động sang bị động","Đổi loại từ (decide → decision)"],"Chép nguyên văn không phải diễn giải."],
["What you're ___ is that the budget is too small?",["saying","say","said","tell"],"What you're saying is… = ý anh là…"]
]});
