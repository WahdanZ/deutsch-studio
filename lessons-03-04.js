/* Original practice based on B1 Lek 3 und 4, pages 1–3. No source PDF or recordings distributed. */
const LESSON_34 = (() => {
  const words = `der Film|الفيلم|die Filme|Das ist der Film, den ich sehen möchte.|ده الفيلم اللي عايز أشوفه.
beginnen|يبدأ|begann · hat begonnen|Der Film beginnt um fünf Uhr.|الفيلم بيبدأ الساعة خمسة.
der Freund|الصديق|die Freunde|Das ist mein Freund, dem ich helfe.|ده صاحبي اللي بساعده.
die Straße|الشارع|die Straßen|Ich wohne in einer ruhigen Straße.|أنا ساكن في شارع هادي.
die Wohnung|الشقة|die Wohnungen|Ich suche eine Wohnung, die hell ist.|بدور على شقة منورة.
das Apartment|الشقة|die Apartments|Das Apartment hat große Fenster.|الشقة فيها شبابيك كبيرة.
hell|منور / فاتح||Ich wohne in einem hellen Zimmer.|أنا ساكن في أوضة منورة.
das Fenster|الشباك|die Fenster|Das Zimmer hat zwei Fenster.|الأوضة فيها شباكين.
der Berg|الجبل|die Berge|Wir können die Berge sehen.|نقدر نشوف الجبال.
der Nachbar|الجار|die Nachbarn|Mein Nachbar ist sehr nett.|جاري لطيف جدًا.
die Nachbarin|الجارة|die Nachbarinnen|Meine Nachbarin hilft mir oft.|جارتي بتساعدني كتير.
der Innenhof|الفناء الداخلي|die Innenhöfe|Wir treffen uns im Innenhof.|بنتقابل في الفناء الداخلي.
grillen|يشوي|grillte · hat gegrillt|Im Sommer grillen wir im Garten.|في الصيف بنشوي في الجنينة.
die Blume|الوردة / الزهرة|die Blumen|Ich freue mich über die Blumen.|أنا مبسوط بالورد.
die Pflanze|النبتة|die Pflanzen|Ich kümmere mich um die Pflanzen.|أنا بعتني بالنباتات.
die Katze|القطة|die Katzen|Die Katze schläft auf dem Sofa.|القطة نايمة على الكنبة.
einziehen|ينتقل للسكن|zog ein · ist eingezogen|Wir ziehen nächsten Monat in die Wohnung ein.|هننقل للشقة الشهر الجاي.
umziehen|ينقل سكنه|zog um · ist umgezogen|Ich bin nach Berlin umgezogen.|أنا نقلت لبرلين.
sich freuen auf|يتطلع لحاجة جاية|+ Akkusativ|Ich freue mich auf das Wochenende.|مستني الويك إند بفرحة.
sich freuen über|يفرح بحاجة حصلت أو موجودة|+ Akkusativ|Ich freue mich über deine Nachricht.|أنا فرحان برسالتك.
träumen von|يحلم بـ|+ Dativ|Ich träume von einer Reise.|بحلم برحلة.
sich kümmern um|يهتم بـ / يرعى|+ Akkusativ|Ich kümmere mich um meine Katze.|أنا بعتني بقطتي.
sprechen mit|يتكلم مع|+ Dativ|Ich spreche mit meinem Nachbarn.|بتكلم مع جاري.
sprechen über|يتكلم عن|+ Akkusativ|Wir sprechen über die Reise.|بنتكلم عن الرحلة.
sich ärgern über|يتضايق من|+ Akkusativ|Ich ärgere mich über den Lärm.|بتضايق من الدوشة.
durch|من خلال|+ Akkusativ|Ich sehe durch das Fenster.|ببص من الشباك.
obwohl|مع إن / بالرغم من إن|Nebensatz · Verb am Ende|Ich gehe spazieren, obwohl es regnet.|هتمشى مع إن الدنيا بتمطر.
trotzdem|مع ذلك / رغم كده|Hauptsatz · Verb auf Position 2|Es regnet. Trotzdem gehe ich spazieren.|الدنيا بتمطر. رغم كده هتمشى.
bestehen|ينجح في امتحان|bestand · hat bestanden|Ich habe den Deutschtest bestanden.|نجحت في امتحان الألماني.
die Note|الدرجة|die Noten|Ich habe eine gute Note bekommen.|جبت درجة كويسة.
der Test|الاختبار|die Tests|Der Test war schwierig.|الاختبار كان صعب.
krank|عيان / مريض||Ich bin krank und bleibe zu Hause.|أنا عيان وهفضل في البيت.
die Schmerzen|الوجع / الآلام|Singular: der Schmerz|Ich habe seit gestern Schmerzen.|عندي وجع من امبارح.
der Führerschein|رخصة القيادة|die Führerscheine|Er hat einen Führerschein.|معاه رخصة سواقة.
der Bäcker|الخباز|die Bäcker|Der Bäcker steht früh auf.|الخباز بيصحى بدري.
Spaß machen|يبقى ممتع|macht Spaß · machte Spaß|Deutsch lernen macht mir Spaß.|تعلم الألماني ممتع بالنسبالي.
die Reise|الرحلة|die Reisen|Ich habe eine Reise gebucht.|حجزت رحلة.
buchen|يحجز|buchte · hat gebucht|Wir buchen ein Hotelzimmer.|بنحجز أوضة فندق.
stornieren|يلغي حجز|stornierte · hat storniert|Ich möchte meine Reise stornieren.|عايز ألغي حجز الرحلة.
die Stornierung|إلغاء الحجز|die Stornierungen|Bitte bestätigen Sie die Stornierung.|من فضلك أكد إلغاء الحجز.
das Hotelzimmer|أوضة الفندق|die Hotelzimmer|Ich habe ein Hotelzimmer für drei Nächte gebucht.|حجزت أوضة فندق لتلات ليالي.
die Nacht|الليلة|die Nächte|Ich bleibe drei Nächte in Rom.|هفضل تلات ليالي في روما.
der Ausflug|النزهة / الرحلة القصيرة|die Ausflüge|Wir machen einen Ausflug ans Meer.|هنطلع رحلة للبحر.
das Meer|البحر|die Meere|Ich möchte ans Meer fahren.|عايز أروح البحر.
die Schifffahrt|رحلة أو تنقل بالسفينة|die Schifffahrten|Die Schifffahrt fällt leider aus.|رحلة المركب للأسف اتلغت.
das Reisebüro|مكتب السياحة|die Reisebüros|Ich schreibe dem Reisebüro eine E-Mail.|بكتب إيميل لمكتب السياحة.
die Buchung|الحجز|die Buchungen|Ich möchte meine Buchung ändern.|عايز أغير الحجز.
die Bestätigung|التأكيد|die Bestätigungen|Bitte senden Sie mir eine Bestätigung.|من فضلك ابعتلي تأكيد.
die Stornogebühr|رسوم الإلغاء|die Stornogebühren|Fallen Stornogebühren an?|هل فيه رسوم إلغاء؟
die Rückerstattung|استرداد المبلغ|die Rückerstattungen|Ist eine Rückerstattung möglich?|هل ممكن استرد المبلغ؟`.split('\n').map((line,i)=>{
    const [de,ar,note,ex,tr]=line.split('|');
    const cat=/^(der |die |das )/.test(de)?'السكن والسفر':/^(obwohl|trotzdem|durch|Spaß)/.test(de)?'تعبيرات':/^(hell|krank)$/.test(de)?'صفات':'أفعال';
    return {id:100+i,lesson:34,cat,de,ar,note,ex,tr};
  });
  const grammar = [
    {t:'Relativsatz · Relativpronomen',ar:'جملة الوصف — الاسم الموصول',src:'Lektion 3–4 · ص 1',explain:'الـ Relativsatz بيشرح اسم قبله زي «اللي» بالمصري. نحط فاصلة، ونختار الضمير حسب نوع الاسم اللي قبله، وحالته داخل الجملة التابعة نفسها (مش حالة الاسم في الجملة الرئيسية). الفعل المصرف في الآخر. مثال: الفيلم اللي أنا بشوفه = den (أنا الفاعل والفيلم مفعول). الفيلم اللي بيبدأ = der (الفيلم هو الفاعل).',headers:['النوع','Nominativ','Akkusativ','Dativ'],rows:[['مذكر','der','den','dem'],['مؤنث','die','die','der'],['محايد','das','das','dem'],['جمع','die','die','denen']],examples:[['Das ist der Film, den ich heute sehe.','ده الفيلم اللي بشوفه النهارده.'],['Das ist der Film, der heute um fünf beginnt.','ده الفيلم اللي بيبدأ النهارده الساعة خمسة.'],['Max ist mein Freund, dem ich immer helfe.','ماكس صاحبي اللي بساعده دايمًا.'],['Ich kenne die Leute, denen du geholfen hast.','أنا أعرف الناس اللي إنت ساعدتهم.']]},
    {t:'Relativsatz mit Präposition',ar:'الاسم الموصول مع حرف جر',src:'Lektion 3–4 · ص 1–2',explain:'حرف الجر ييجي قبل ضمير الوصل مباشرة. اختار جنس الاسم، وبعدها حالة حرف الجر: mit + Dativ، durch + Akkusativ. وفي الجمع Dativ بنقول denen، مش den. الفعل في آخر الجملة التابعة.',headers:['حرف الجر','الحالة','مثال'],rows:[['mit','Dativ','mit dem / mit der / mit denen'],['von','Dativ','von dem / von der / von denen'],['aus / bei / zu','Dativ','bei der / zu dem'],['durch / für / um','Akkusativ','durch die / für den / um das']],examples:[['Das ist mein Freund, mit dem ich wohne.','ده صاحبي اللي ساكن معاه.'],['Das ist das Fenster, durch das ich den Garten sehe.','ده الشباك اللي بشوف الجنينة من خلاله.'],['Das sind die Kollegen, mit denen ich arbeite.','دول الزمايل اللي بشتغل معاهم.']]},
    {t:'Wechselpräpositionen · Wo? Wohin?',ar:'حروف الجر المتغيرة: مكان ولا وجهة؟',src:'Lektion 3–4 · ص 1',explain:'in, an, auf, vor, hinter, neben, zwischen, über, unter: لو بتوصف مكان الحدث (Wo?) استخدم Dativ؛ لو بتوصف اتجاه لوجهة (Wohin?) استخدم Akkusativ. مهم: مش أي حركة تعني Akkusativ؛ Ich gehe im Park spazieren = بتمشى داخل الحديقة (Dativ). Ich gehe in den Park = بروح للحديقة (Akkusativ).',headers:['السؤال','Dativ','Akkusativ'],rows:[['in','in der Wohnung','in die Wohnung'],['auf','auf dem Tisch','auf den Tisch'],['an','an der Wand','an die Wand'],['neben','neben dem Sofa','neben das Sofa'],['vor / hinter','vor dem Haus','vor das Haus'],['über / unter / zwischen','unter dem Tisch','unter den Tisch']],examples:[['Das ist die Wohnung, in der meine Freunde leben.','دي الشقة اللي أصحابي عايشين فيها.'],['Das ist die Wohnung, in die meine Freunde einziehen.','دي الشقة اللي أصحابي هينقلوا ليها.'],['Ich gehe im Park spazieren.','أنا بتمشى جوه الحديقة.'],['Ich gehe in den Park.','أنا رايح للحديقة.']]},
    {t:'Verben mit festen Präpositionen',ar:'الأفعال اللي ليها حرف جر ثابت',src:'Lektion 3–4 · ص 1–2',explain:'احفظ الفعل مع حرف الجر والحالة، مش منفصل. حتى لو فيه auf، مش لازم تفكر في حركة: sich freuen auf دايمًا Akkusativ. freuen auf للحاجة اللي مستنيها، freuen über لحاجة فرحان بيها بالفعل.',headers:['الفعل','الحرف والحالة','المعنى'],rows:[['sich freuen','auf + Akk','يتطلع لحاجة جاية'],['sich freuen','über + Akk','يفرح بحاجة'],['träumen','von + Dat','يحلم بـ'],['sich kümmern','um + Akk','يعتني بـ'],['sprechen','mit + Dat','يتكلم مع'],['sprechen','über + Akk','يتكلم عن'],['sich ärgern','über + Akk','يتضايق من']],examples:[['Morgen gehe ich auf eine Party, auf die ich mich freue.','بكرة رايح حفلة مستنيها بفرحة.'],['Das ist die Katze, um die ich mich kümmere.','دي القطة اللي بعتني بيها.'],['Das ist die Reise, von der ich träume.','دي الرحلة اللي بحلم بيها.'],['Wir sprechen über das Problem.','بنتكلم عن المشكلة.']]},
    {t:'Obwohl · trotzdem',ar:'مع إن / رغم كده وترتيب الجملة',src:'Lektion 3–4 · ص 2',explain:'الاتنين بيعبروا عن نتيجة عكس المتوقع. obwohl بتدخل جملة تابعة والفعل المصرف في آخرها: Er kommt, obwohl er krank ist. لو بدأت بـ obwohl، بعدها الجملة الرئيسية تبدأ بالفعل: Obwohl er krank ist, kommt er. trotzdem ظرف يربط جملتين رئيسيتين؛ لما ييجي في الأول، الفعل المصرف بعده على طول: Trotzdem kommt er.',headers:['الأداة','ترتيب الجملة','مثال'],rows:[['obwohl','فاعل … فعل في الآخر','Er kommt, obwohl er krank ist.'],['obwohl في البداية','… فعل، فعل الجملة الرئيسية','Obwohl er krank ist, kommt er.'],['trotzdem','trotzdem + فعل + فاعل','Er ist krank. Trotzdem kommt er.']],examples:[['Max kommt zur Arbeit, obwohl er krank ist.','ماكس بيروح الشغل مع إنه عيان.'],['Max ist krank. Trotzdem kommt er zur Arbeit.','ماكس عيان. رغم كده بيروح الشغل.'],['Ich habe den Test bestanden, obwohl ich wenig gelernt habe.','نجحت في الاختبار مع إني ذاكرت قليل.'],['Obwohl ich viel Arbeit habe, lerne ich Deutsch.','مع إن ورايا شغل كتير، بتعلم ألماني.'],['Das Wetter ist schlecht. Trotzdem treffe ich meine Freunde.','الجو وحش. ورغم كده هقابل أصحابي.']]}
  ];
  const quiz = [
    [0,'Das ist der Mann, ___ hier arbeitet.',['der','den','dem'],'der','الراجل هو الفاعل في الجملة التابعة.','Das ist der Mann, der hier arbeitet.'],
    [0,'Das ist der Film, ___ ich sehen möchte.',['der','den','dem'],'den','الفيلم مفعول مباشر، مذكر Akkusativ.','Das ist der Film, den ich sehen möchte.'],
    [0,'Das ist meine Freundin, ___ ich helfe.',['die','der','denen'],'der','helfen + Dativ والمؤنث = der.','Das ist meine Freundin, der ich helfe.'],
    [0,'Das sind die Leute, ___ ich danke.',['die','den','denen'],'denen','danken + Dativ والجمع في ضمير الوصل = denen.','Das sind die Leute, denen ich danke.'],
    [0,'Ich suche ein Zimmer, ___ hell ist.',['das','dem','den'],'das','Zimmer محايد وفعل ist فاعله ضمير الوصل.','Ich suche ein Zimmer, das hell ist.'],
    [1,'Das ist der Kollege, ___ ich arbeite.',['mit dem','mit den','mit der'],'mit dem','mit + Dativ مذكر.','Das ist der Kollege, mit dem ich arbeite.'],
    [1,'Das sind die Freunde, ___ ich spreche.',['mit die','mit denen','mit den'],'mit denen','ضمير الوصل للجمع Dativ = denen.','Das sind die Freunde, mit denen ich spreche.'],
    [1,'Das ist das Fenster, ___ ich den Garten sehe.',['durch dem','durch das','mit das'],'durch das','durch + Akkusativ محايد.','Das ist das Fenster, durch das ich den Garten sehe.'],
    [1,'Das ist die Frau, ___ ich wohne.',['bei der','bei die','bei dem'],'bei der','bei + Dativ مؤنث.','Das ist die Frau, bei der ich wohne.'],
    [2,'Das ist die Wohnung, ___ ich lebe.',['in der','in die','in dem'],'in der','Wo? مكان السكن، Dativ مؤنث.','Das ist die Wohnung, in der ich lebe.'],
    [2,'Das ist die Wohnung, ___ ich einziehe.',['in der','in die','in den'],'in die','Wohin? وجهة الانتقال، Akkusativ مؤنث.','Das ist die Wohnung, in die ich einziehe.'],
    [2,'Ich gehe ___ Park spazieren. (داخل الحديقة)',['im','in den','in die'],'im','المشي داخل الحديقة يصف مكان الحدث: Dativ.','Ich gehe im Park spazieren.'],
    [2,'Ich lege das Buch ___ Tisch.',['auf dem','auf den','auf der'],'auf den','الكتاب هينتقل لسطح الترابيزة: Akkusativ.','Ich lege das Buch auf den Tisch.'],
    [2,'Das Buch liegt ___ Tisch.',['auf den','auf das','auf dem'],'auf dem','الكتاب موجود على الترابيزة: Dativ.','Das Buch liegt auf dem Tisch.'],
    [3,'Ich freue mich ___ das Wochenende.',['auf','von','mit'],'auf','sich freuen auf + Akkusativ لحاجة جاية.','Ich freue mich auf das Wochenende.'],
    [3,'Ich freue mich ___ deine Nachricht.',['mit','über','von'],'über','sich freuen über لحاجة فرحان بيها.','Ich freue mich über deine Nachricht.'],
    [3,'Ich träume ___ einer Reise.',['von','um','über'],'von','träumen von + Dativ.','Ich träume von einer Reise.'],
    [3,'Ich kümmere mich ___ die Katze.',['mit','von','um'],'um','sich kümmern um + Akkusativ.','Ich kümmere mich um die Katze.'],
    [3,'Wir sprechen ___ dem Chef.',['mit','über','um'],'mit','sprechen mit + Dativ.','Wir sprechen mit dem Chef.'],
    [3,'Wir sprechen ___ das Problem.',['mit','von','über'],'über','sprechen über + Akkusativ.','Wir sprechen über das Problem.'],
    [3,'Ich ärgere mich ___ den Lärm.',['über','mit','von'],'über','sich ärgern über + Akkusativ.','Ich ärgere mich über den Lärm.'],
    [4,'Ich gehe spazieren, ___ es regnet.',['trotzdem','obwohl','deshalb'],'obwohl','obwohl تدخل الجملة التابعة.','Ich gehe spazieren, obwohl es regnet.'],
    [4,'Es regnet. ___ gehe ich spazieren.',['Obwohl','Trotzdem','Weil'],'Trotzdem','trotzdem ثم الفعل المصرف ثم الفاعل.','Es regnet. Trotzdem gehe ich spazieren.'],
    [4,'Obwohl ich müde bin, ___.',['ich lerne Deutsch','lerne ich Deutsch','Deutsch ich lerne'],'lerne ich Deutsch','لو بدأت بجملة obwohl، فعل الجملة الرئيسية ييجي بعد الفاصلة.','Obwohl ich müde bin, lerne ich Deutsch.'],
    [4,'Er kommt zur Arbeit, ___.',['obwohl er ist krank','obwohl er krank ist','trotzdem er krank ist'],'obwohl er krank ist','الفعل المصرف في آخر جملة obwohl.','Er kommt zur Arbeit, obwohl er krank ist.'],
    [4,'Sie hat viel gelernt. Trotzdem ___.',['sie hat eine schlechte Note bekommen','hat sie eine schlechte Note bekommen','eine schlechte Note sie hat bekommen'],'hat sie eine schlechte Note bekommen','بعد trotzdem الفعل المصرف hat ييجي في المكان التاني.','Sie hat viel gelernt. Trotzdem hat sie eine schlechte Note bekommen.']
  ];
  const shadow=grammar.flatMap(g=>g.examples);
  const texts=[
    ['Meine Wohnung und meine Nachbarn','Lektion 3–4 · تدريب قراءة ومحادثة إضافي',[
      ['Ich wohne in einer ruhigen Straße in Berlin.','أنا ساكن في شارع هادي في برلين.'],
      ['Ich habe eine Wohnung, die sehr hell ist.','عندي شقة منورة جدًا.'],
      ['Im Haus gibt es nette Nachbarn, mit denen ich oft spreche.','في العمارة فيه جيران لطاف بتكلم معاهم كتير.'],
      ['Wir haben einen Innenhof, in dem wir im Sommer grillen.','عندنا فناء داخلي بنشوي فيه في الصيف.'],
      ['Obwohl die Wohnung klein ist, fühle ich mich sehr wohl.','مع إن الشقة صغيرة، حاسس براحة كبيرة.']
    ]],
    ['Eine Reise absagen','Lektion 3–4 · تدريب استماع ومحادثة إضافي',[
      ['Ich habe eine Reise nach Italien gebucht.','حجزت رحلة لإيطاليا.'],
      ['Ich habe mich sehr auf die Reise gefreut.','كنت مستني الرحلة بفرحة.'],
      ['Leider bin ich krank geworden und kann nicht reisen.','للأسف تعبت ومقدرش أسافر.'],
      ['Deshalb muss ich das Hotelzimmer und den Ausflug stornieren.','عشان كده لازم ألغي حجز أوضة الفندق والرحلة القصيرة.'],
      ['Ich möchte wissen, ob ich mein Geld zurückbekomme.','عايز أعرف إذا كنت هاسترد فلوسي.']
    ]],
    ['Deutsch lernen trotz Arbeit','Lektion 3–4 · تدريب محادثة إضافي',[
      ['Ich arbeite viel als Softwareentwickler.','أنا بشتغل كتير كمبرمج.'],
      ['Obwohl ich manchmal müde bin, lerne ich jeden Tag Deutsch.','مع إني ساعات تعبان، بتعلم ألماني كل يوم.'],
      ['Ich finde die Grammatik schwierig. Trotzdem übe ich regelmäßig.','القواعد صعبة بالنسبالي. رغم كده بتمرن بانتظام.'],
      ['Ich freue mich auf den Tag, an dem ich die B1-Prüfung bestehe.','مستني اليوم اللي هنجح فيه في امتحان B1.']
    ]]
  ];
  const writing=[
    ['Betreff: Stornierung meiner Reise nach Italien','الموضوع: إلغاء رحلتي لإيطاليا'],
    ['Sehr geehrte Damen und Herren,','السادة المحترمون،'],
    ['ich habe bei Ihnen eine Reise nach Italien gebucht. Leider bin ich krank geworden und kann die Reise nicht antreten.','حجزت عندكم رحلة لإيطاليا. للأسف تعبت ومقدرش أسافر.'],
    ['Deshalb möchte ich mein Hotelzimmer für drei Nächte sowie den Ausflug ans Meer und die Schifffahrt stornieren.','وعشان كده عايز ألغي حجز أوضة الفندق لتلات ليالي، ونزهة البحر ورحلة المركب.'],
    ['Bitte bestätigen Sie mir die Stornierung schriftlich. Fallen Stornogebühren an? Ist eine Rückerstattung möglich?','من فضلك أكدوا الإلغاء كتابيًا. هل فيه رسوم إلغاء؟ هل ممكن استرد المبلغ؟'],
    ['Vielen Dank für Ihre Hilfe.','شكرًا على مساعدتكم.'],
    ['Mit freundlichen Grüßen','مع أطيب التحيات'],
    ['Ahmed','أحمد']
  ];
  return {words,grammar,quiz,shadow,texts,writing};
})();
