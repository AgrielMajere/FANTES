// First pass based only on the 2026-12-08 user review export. No changes for absent IDs.
export const REVIEW_DECISIONS={
  "game:bones": {
    "draftId": "bda03a14-2657-4851-88e5-5090a8a55c50",
    "state": "partial",
    "result": "Вилучено з вибору героя та активної галереї; додано міграцію вигляду старих збережень і мережевих гравців. Спільний скелет bones досі використовується шістьма типами нежиті; їхню заміну потрібно опрацювати окремо, щоб не зламати зброю та бойові анімації."
  },
  "game:gen_berserker": {
    "draftId": "29f345a0-7f6e-4a72-8832-76aac18baca8",
    "state": "applied",
    "result": "Вилучено з активного каталогу, галереї та вибору героя; старі збереження й мережеві образи мігрують на погоджену модель без втрати прогресу. Архівні ресурси та старі індекси збережено для сумісності. Попередня збірка a35e056: build і review-gallery успішні; додано пряму перевірку каталогу та міграції."
  },
  "game:gen_berserker2": {
    "draftId": "7fda05f9-1a77-4f36-b3da-916b5edd5cae",
    "state": "applied",
    "result": "Вилучено з активного каталогу, галереї та вибору героя; старі збереження й мережеві образи мігрують на погоджену модель без втрати прогресу. Архівні ресурси та старі індекси збережено для сумісності. Попередня збірка a35e056: build і review-gallery успішні; додано пряму перевірку каталогу та міграції."
  },
  "game:man": {
    "draftId": "bfcfed18-ea14-43c6-aeba-a302805538c3",
    "state": "applied",
    "result": "Базова чоловіча модель man збережена як NPC Торговець Орест (merchant), зі старим магазином, діалогом і пошуком на карті; вилучена зі створення нових героїв. Додано тест; очікується перевірка в грі. CI 48661176410 / review-runtime: Підтверджено точну модель, NPC і магазин."
  },
  "game:monster:bandit": {
    "draftId": "20711416-76f1-4119-8723-5ffc593f5bf4",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:bandit_ar": {
    "draftId": "849ac86a-4876-4b0c-83c8-4d340959bf10",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:bogslime": {
    "draftId": "f336abb2-05c7-48d2-9cc5-3fe8379ec8a1",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:bone_knight": {
    "draftId": "a69481f8-55c7-4283-9221-91d61f735127",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:colossus": {
    "draftId": "b4e45c94-ddb8-4041-97b3-3bfab878df66",
    "state": "partial",
    "result": "Нове тіло nm_stone_monster призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:cultist": {
    "draftId": "24c3288a-7ee4-40a9-ba16-6128ab70e6a5",
    "state": "applied",
    "result": "Відхилену стандартну модель замінено погодженим тілом nm_orc_shaman. Шаман Культу Безодні. Збережено ідентифікатор монстра, квести, появу, характеристики та нагороди. Браузерний тест CI 48344244459 / review-runtime: точна модель nm_orc_shaman, завантажені меші й бойовий кліп підтверджені. Візуальна якість окремо не оцінена."
  },
  "game:monster:dark_knight": {
    "draftId": "448f82c0-3949-4325-9348-56d7e350e194",
    "state": "applied",
    "result": "Відхилену стандартну модель замінено погодженим тілом nm_dark_orc. Темний орк-воїн. Збережено ідентифікатор монстра, квести, появу, характеристики та нагороди. Браузерний тест CI 48344244459 / review-runtime: точна модель nm_dark_orc, завантажені меші й бойовий кліп підтверджені. Візуальна якість окремо не оцінена."
  },
  "game:monster:drowner": {
    "draftId": "8a035a35-b7ff-49df-8a9a-ac2de64987b0",
    "state": "partial",
    "result": "Нове тіло nm_mx_zombiegirl призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:fenrir": {
    "draftId": "e46ae055-5669-4f94-a102-914cd4189e70",
    "state": "partial",
    "result": "Замість людиноподібної заглушки у src/rpg.js призначено погоджене тіло nm_alpha_wolf, збережено ID, характеристики та сценарій боса. Коміт b591fba. Потрібна перевірка анімацій та масштабу в грі."
  },
  "game:monster:ghoul": {
    "draftId": "b5c67e80-3123-407f-bcf4-1b49a4c3b476",
    "state": "applied",
    "result": "Старий упир замінений на погоджену модель nm_mx_ch30 з назвою Мутант, ID ghoul, квест і нагороди збережені. Додано тест; очікується перевірка в грі. CI 48791988487: підтверджено сім спавнів Мутанта з правильною моделлю; збірку опубліковано."
  },
  "game:monster:goblin": {
    "draftId": "3a063bfe-b05c-497a-93ef-0dcf86bd8039",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_mx_goblin. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:goblin_chief": {
    "draftId": "f8e8fcc8-a86c-4c84-916b-93e47f0e191e",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_mx_goblin. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:goblin_sh": {
    "draftId": "cf5a5e75-26aa-4ed1-966c-9e90691a4cdb",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_mx_goblin. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:golem": {
    "draftId": "4e38577b-8176-4884-8005-7199edce2051",
    "state": "applied",
    "result": "Перевірено нову модель кам'яного голема й кліп атаки в грі. CI 48309969186."
  },
  "game:monster:king_slime": {
    "draftId": "3e3afb2c-9e72-4e64-9177-b9a4047ee9b0",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:kobold": {
    "draftId": "c54543d2-14bf-47ac-98d5-3d10a3dc0580",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_kobold. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:kobold_chief": {
    "draftId": "104f481b-0b4e-4983-9610-57bfa7c468c1",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_kobold. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:kobold_sl": {
    "draftId": "7bb719d0-4209-4468-b96f-c37615b7cf86",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_kobold2. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:lich": {
    "draftId": "41ce42b1-1640-480a-b9f3-fc868f6e40c9",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:lizard": {
    "draftId": "a94ed085-566a-49f0-bc98-2a23669c4c4f",
    "state": "partial",
    "result": "Замінено ігрову модель на nm_lizardman. Збережено характеристики та ідентифікатор монстра. Потрібна візуальна перевірка анімацій."
  },
  "game:monster:minerghost": {
    "draftId": "cd1fef54-35b7-4fff-bd22-e661d14fb4c8",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:minotaur": {
    "draftId": "76dab352-d436-4ba5-ad12-802ca3fc2ed9",
    "state": "partial",
    "result": "Нове тіло nm_minotaur_boss призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:minotaur_w": {
    "draftId": "30247315-d21e-49e0-8c39-02f39297fff4",
    "state": "applied",
    "result": "Людиноподібну заглушку замінено на окрему погоджену модель мінотавра-воїна з відновленими 22 канонічними кістками та двома руками, дворучною сокирою і збереженими бойовими параметрами. Окрема QA-збірка пройшла; інтеграція у поточний рушій очікує браузерної перевірки. CI 48791988487: підтверджено точну модель у грі, усі сім потрібних анімацій та канонічні кістки; збірку опубліковано."
  },
  "game:monster:moon_alpha": {
    "draftId": "69495463-f9b0-4cc9-8878-29a6b8cc6a9e",
    "state": "partial",
    "result": "Заміна на погоджену модель Grab3D Перевертень. Ідентифікатор, квести, характеристики та нагороди збережено. Потрібне підтвердження анімацій."
  },
  "game:monster:moonwolf": {
    "draftId": "afb26cb8-9053-4e0a-9039-3ec6f7e9c0c8",
    "state": "partial",
    "result": "Заміна на погоджену модель Grab3D Перевертень. Ідентифікатор, квести, характеристики та нагороди збережено. Потрібне підтвердження анімацій."
  },
  "game:monster:orc": {
    "draftId": "2d36401f-3aca-49fc-bb4a-f7d77a51f925",
    "state": "partial",
    "result": "Нове тіло nm_orc_warrior призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:orc_brute": {
    "draftId": "b9ed5810-65f8-43f4-adb3-3776a025bc11",
    "state": "partial",
    "result": "Нове тіло nm_dark_orc призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:orc_chief": {
    "draftId": "441202e0-f49a-48dd-9aa2-e09ae9b26704",
    "state": "partial",
    "result": "Нове тіло nm_orc_warrior призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:raven": {
    "draftId": "8f29900f-d9db-43d1-8d09-ee6f77687ab0",
    "state": "applied",
    "result": "Замість стандартного солдата використано погоджену модель Акая (воїн у масці) nm_mx_akai з мечем і темним плащем. ID raven, характеристики, бойові механіки, нагороди й ціль квесту збережено; текст квесту узгоджено з новим образом. CI 48357926719 / review-runtime: точна модель, 7 мешів і бойовий кліп підтверджено. Візуальна оцінка лишається окремою."
  },
  "game:monster:rusalka": {
    "draftId": "cbd56b98-17f2-40b2-b7ef-ca0b2a1c097a",
    "state": "applied",
    "result": "Стара людська модель замінена nm_mermaid, шість русалок у воді. Браузерний тест 48306457894 і підтвердження користувача."
  },
  "game:monster:skeleton": {
    "draftId": "f2df4afe-5c04-485f-a1a2-a786da95f782",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:skeleton_ar": {
    "draftId": "5cd9b805-15d0-49ef-b7e1-7d97b83da0a1",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:slime": {
    "draftId": "83113785-df07-4757-b49f-8ac8f1650d7b",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:slime_b": {
    "draftId": "89fda020-c6ee-44ea-b203-3f5494f5fdd2",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:slime_knight": {
    "draftId": "50f73430-46ae-4dcb-b222-625bb2cbe87f",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:slime_mother": {
    "draftId": "712b3588-a399-4ccb-9bf5-874a8a3c6cd5",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:slime_p": {
    "draftId": "38e8cc9e-cac3-4117-b96b-2a85be96952b",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:slime_royal": {
    "draftId": "62df3f56-610a-4956-b199-66b1b27faba8",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:monster:stone_giant": {
    "draftId": "1bcedde9-2810-4e6b-a2a4-f7f8ad7ee169",
    "state": "partial",
    "result": "Нове тіло nm_stone_monster призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:titan": {
    "draftId": "60a87bb5-775f-4c2b-9542-7b03a12d9863",
    "state": "partial",
    "result": "Нове тіло nm_stone_monster призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:titan_guard": {
    "draftId": "0eb422f9-120d-43b4-b371-d2bc23e68760",
    "state": "partial",
    "result": "Нове тіло nm_golem призначено існуючому монстру; характеристики, квести й нагороди збережено. Потрібна візуальна перевірка."
  },
  "game:monster:vodyanyk": {
    "draftId": "bd62cc97-ba3a-4444-8565-328c94f56c48",
    "state": "applied",
    "result": "Відхилену стандартну модель замінено погодженим тілом nm_lizardman. Водяник — володар ящеролюдів. Збережено ідентифікатор монстра, квести, появу, характеристики та нагороди. Браузерний тест CI 48344244459 / review-runtime: точна модель nm_lizardman, завантажені меші й бойовий кліп підтверджені. Візуальна якість окремо не оцінена."
  },
  "game:monster:witch": {
    "draftId": "2e961717-b963-4e27-9fff-e1eacba2f49d",
    "state": "applied",
    "result": "Модель замінено на Найтшейд. Браузер підтвердив єдиного боса та завантаження моделі. CI 48309969186."
  },
  "game:monster:wolf_alpha": {
    "draftId": "c951532c-5a89-418c-841c-95c910354960",
    "state": "partial",
    "result": "Заміна на погоджену модель Grab3D Перевертень. Ідентифікатор, квести, характеристики та нагороди збережено. Потрібне підтвердження анімацій."
  },
  "game:monster:wolfling": {
    "draftId": "bff3f7bf-9f62-43ac-9e53-5ad1b23c444e",
    "state": "applied",
    "result": "Перевірено нову модель перевертня й кліп атаки в грі. CI 48309969186."
  },
  "game:monster:wraith": {
    "draftId": "2c91d2a0-4859-4ad1-a66a-be1e53569f14",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_alpha_wolf": {
    "draftId": "5703e63d-c80c-4992-8c34-6f953e987281",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_anime_girl": {
    "draftId": "42d98810-3418-4c6a-b1bb-6567474011a8",
    "state": "applied",
    "result": "Вилучено з активного каталогу, галереї та вибору героя; старі збереження й мережеві образи мігрують на погоджену модель без втрати прогресу. Архівні ресурси та старі індекси збережено для сумісності. Попередня збірка a35e056: build і review-gallery успішні; додано пряму перевірку каталогу та міграції."
  },
  "game:nm_bear": {
    "draftId": "37d74c89-022c-4cad-be79-d2a374b8645c",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_bishop": {
    "draftId": "0c20990e-b3a3-43f6-aa03-c73aa69fe88e",
    "state": "partial",
    "result": "Статуї Люмінаса біля двох наявних церков temple і temple2. Додано підпис у світі та тест фактичної видимості, розміщення і вільного входу; очікується результат CI."
  },
  "game:nm_bunnygirl": {
    "draftId": "be8cfd16-cff8-4195-b025-b7865de02c68",
    "state": "applied",
    "result": "Зайчиха Пушинка beast1 — обов'язкова мирна мешканка Пухнастих Пагорбів навіть при мінімальній щільності NPC. Реалізацію підтвердив користувач у грі. Редагування 3D не проводилось."
  },
  "game:nm_cat": {
    "draftId": "7c608dc2-07e0-4780-b02a-f76a9bd6465c",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_catboy": {
    "draftId": "5ccc1a86-e165-4f8c-ae60-ccd413417f19",
    "state": "applied",
    "result": "Вилучено з активного каталогу, галереї та вибору героя; старі збереження й мережеві образи мігрують на погоджену модель без втрати прогресу. Архівні ресурси та старі індекси збережено для сумісності. Попередня збірка a35e056: build і review-gallery успішні; додано пряму перевірку каталогу та міграції."
  },
  "game:nm_catfig": {
    "draftId": "919d742b-2886-42ef-98d5-0bb818d66dd6",
    "state": "applied",
    "result": "Вилучено з активного каталогу, галереї та вибору героя; старі збереження й мережеві образи мігрують на погоджену модель без втрати прогресу. Архівні ресурси та старі індекси збережено для сумісності. Попередня збірка a35e056: build і review-gallery успішні; додано пряму перевірку каталогу та міграції."
  },
  "game:nm_chiya": {
    "draftId": "4702c21e-5f73-49f6-8f11-92162c39fe8b",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Чія з Пагорбів, точна модель. CI 48309969186."
  },
  "game:nm_crow": {
    "draftId": "183ec44f-ca30-4828-b2da-22349884563c",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_dark_orc": {
    "draftId": "a6c76862-216d-4fca-8943-4dbf771dd1ae",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_dark_wraith": {
    "draftId": "777f5f29-2c54-4131-a4fc-d4735250d51c",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_deer": {
    "draftId": "1a17ff5e-1992-40e8-bf21-68b7cbb3e164",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_demon_dragon": {
    "draftId": "6cd03279-df60-4d37-93d5-f841ae26d7e6",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_dire_wolf": {
    "draftId": "6a57b56d-16a4-4625-bbda-0fbaf621ae8c",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_druid": {
    "draftId": "dd792211-fe72-4716-a7e8-e6ae0ee9ef70",
    "state": "partial",
    "result": "Додано дві анатомічні шкіряні рукавички з п’ятьма пальцями, манжетами, окремим кріпленням до кісток кистей та згинанням пальців у русі й бою. Оригінальний одяг і риг збережено. Очікує візуальної перевірки."
  },
  "game:nm_dwarf": {
    "draftId": "513747ac-d79a-426d-9ee7-bab608d34b32",
    "state": "applied",
    "result": "Погоджені гноми: правитель, коваль, шахтар і пивовар Залізного Кряжу зберігаються на мінімальних налаштуваннях NPC. Реалізацію підтвердив користувач у грі. Редагування 3D не проводилось."
  },
  "game:nm_dwarf_adv": {
    "draftId": "63e945fd-cabf-4121-ae22-02602a2149b8",
    "state": "applied",
    "result": "Гном-розбійник dwarf_bandit: три появи у Покинутих шахтах. Роль, ворожий тип, зона та наявність у бойовому ростері підтверджені. Якість анімацій — окреме відкладене завдання. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_fox": {
    "draftId": "a9cf7f20-a5b5-4930-9a46-150532e88df2",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_foxgirl": {
    "draftId": "666a517c-e298-486e-9d2a-c5cd48f7ab57",
    "state": "applied",
    "result": "Лисиця-міняйло Фіра beastshop — постійна мешканка і торговка Пухнастих Пагорбів; сервіс збережено. Реалізацію підтвердив користувач у грі. Редагування 3D не проводилось."
  },
  "game:nm_golem": {
    "draftId": "3a271f08-a1ad-4f3d-adbd-1f01c7d9fff5",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_gravok": {
    "draftId": "87672a43-0564-4f44-bc12-97b05d661cec",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_horse": {
    "draftId": "88b385a3-a404-41d1-bb01-70445916c72d",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_kobold": {
    "draftId": "7ef0a9d9-179d-474a-b07e-0fac988c9eaf",
    "state": "partial",
    "result": "Модель прив’язана до відповідного монстра у світі. Потрібна перевірка анімацій."
  },
  "game:nm_kobold2": {
    "draftId": "3e4e1b9d-4ef1-4114-a655-1b5de052cdb5",
    "state": "partial",
    "result": "Модель прив’язана до відповідного монстра у світі. Потрібна перевірка анімацій."
  },
  "game:nm_kyra": {
    "draftId": "e3e969f3-3f36-4dd0-9f2c-b5201b0d7423",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_lich": {
    "draftId": "c1b9f4cf-0457-466c-bc0a-e224d5d90619",
    "state": "applied",
    "result": "Володар лічів cemetery_lich: окремий бос біля могил у Руїнах мертвих, магічні атаки й виклик істот; присутність підтверджено. Якість анімацій і баланс окремо не оцінено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_lich_king": {
    "draftId": "1754e79c-ccb8-498e-8aa9-ffa837da3465",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_lizardman": {
    "draftId": "744c14d8-a5fe-40d5-a27d-67a4b39d45df",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_magma_golem": {
    "draftId": "3fbfaed1-9beb-414e-b9f9-844ee59770a6",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mermaid": {
    "draftId": "33cefaaa-f1af-4474-aa7b-a82754ca7312",
    "state": "applied",
    "result": "Погоджена модель nm_mermaid замінила попередню: шість русалок у воді, aquatic=true, браузерний тест і підтвердження користувача. Скелетна анімація поки вимкнена через деформації; ремонт відкладено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_minotaur_boss": {
    "draftId": "b695b8bd-4706-4732-8681-5242546222c9",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_monk": {
    "draftId": "345bbca3-57a4-4b21-a31c-3dfd5b664aca",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_akai": {
    "draftId": "dac89870-e482-4f17-90b8-d2fbc57f775d",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_arissa": {
    "draftId": "18e47d8a-8cf1-4770-ab77-49416412fbd9",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Найманка Арісса, точна модель. CI 48309969186."
  },
  "game:nm_mx_brute": {
    "draftId": "921d4dc1-0568-4d5c-8dff-61645145e597",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Здоровань Бойко, точна модель. CI 48309969186."
  },
  "game:nm_mx_ch05": {
    "draftId": "4c138a91-ed64-453b-8b30-5c2c0eb71e90",
    "state": "applied",
    "result": "Ветеран-розбійник veteran_bandit — два ворожі NPC-моби у Темному лісі, зі старою моделлю nm_mx_ch05, бойовими характеристиками та нагородами. Мирного дубля у місті прибрано. Додано тест; очікується перевірка в грі. CI 48661176410 / review-runtime: Підтверджено два ворожі спавни, правильну модель і відсутність мирного дубля."
  },
  "game:nm_mx_ch09": {
    "draftId": "b659497b-e254-46c4-9ad3-166d23980cf3",
    "state": "applied",
    "result": "Вилучено з активного каталогу, галереї та вибору героя; старі збереження й мережеві образи мігрують на погоджену модель без втрати прогресу. Архівні ресурси та старі індекси збережено для сумісності. Попередня збірка a35e056: build і review-gallery успішні; додано пряму перевірку каталогу та міграції."
  },
  "game:nm_mx_ch30": {
    "draftId": "80ed67d0-1f51-45a0-b431-99e9946f3333",
    "state": "applied",
    "result": "Модель nm_mx_ch30 — ворожий монстр Мутант (ghoul), назва і квест склепів узгоджені. ID ghoul, характеристики та нагороди збережено. Додано тест; очікується перевірка в грі. CI 48661176410 / review-runtime: Підтверджено сім спавнів із назвою Мутант та правильною моделлю."
  },
  "game:nm_mx_demon": {
    "draftId": "46b36493-75a6-4b3d-997b-7976267a48e3",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_dreyar": {
    "draftId": "2ddb96f8-d449-4ab9-b996-0d99c1821fec",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_erika": {
    "draftId": "0dcc0e5d-e59a-4128-80de-9b4f1bf2eb73",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_eve": {
    "draftId": "175a5a38-938b-4756-b293-f2196a42fe22",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Мандрівниця Єва, точна модель. CI 48309969186."
  },
  "game:nm_mx_ganfaul": {
    "draftId": "afb9afd4-0ab2-4445-9813-6cb838e1a01b",
    "state": "partial",
    "result": "Окремий бос Темного культу cult_ganfaul у Руїнах мертвих; додано тест унікальної появи, моделі, ролі та розташування. Очікується CI; візуальна перевірка і баланс відкладені."
  },
  "game:nm_mx_goblin": {
    "draftId": "42299e90-832b-44d7-ab08-0638508766ed",
    "state": "partial",
    "result": "Модель прив’язана до відповідного монстра у світі. Потрібна перевірка анімацій."
  },
  "game:nm_mx_heraklios": {
    "draftId": "132020f6-4715-464e-a5f4-f193c41449bf",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Мандрівний лікар Гераклій, точна модель. CI 48309969186."
  },
  "game:nm_mx_kachujin": {
    "draftId": "fafa7b1a-555d-4958-a9bc-f54e5689bb37",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Мечниця Качуджин, точна модель. CI 48309969186."
  },
  "game:nm_mx_maria": {
    "draftId": "1e5cbf9e-9fff-4665-b2da-653ee57f45a8",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Воїтелька Марія, точна модель. CI 48309969186."
  },
  "game:nm_mx_maw": {
    "draftId": "eac75fac-dd8f-4472-8a0d-c98cfbdef197",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_medea": {
    "draftId": "015dac6c-2b03-4007-9192-09f238091854",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Відьма Медея, точна модель. CI 48309969186."
  },
  "game:nm_mx_mutant": {
    "draftId": "1ef1daed-8179-45a8-991d-5496a3a5e32f",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_nightshade": {
    "draftId": "3b1c20ba-4ed3-4ee5-a94b-cb7a176cced8",
    "state": "applied",
    "result": "Перевірено у грі: унікальний бос болота, модель завантажена. CI 48309969186."
  },
  "game:nm_mx_paladin": {
    "draftId": "894e9970-ea48-43bd-8500-9868494f7d45",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Паладин Остромир, точна модель. CI 48309969186."
  },
  "game:nm_mx_parasite": {
    "draftId": "f7389860-258a-455a-81a8-4f212fc767cc",
    "state": "applied",
    "result": "Змінено ігрову назву на Зомбі-паразит; збережено ID parasite, модель, нежить, появу та бойові характеристики. Реалізацію підтвердив користувач у грі. Редагування 3D не проводилось."
  },
  "game:nm_mx_peasant_f": {
    "draftId": "5c5f16e8-6552-4a27-9c1c-c61d4bf45c09",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_peasant_m": {
    "draftId": "6617d375-3551-4f5a-9222-2db55f04d828",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_pirate": {
    "draftId": "1d38438f-4382-4992-b0ef-d9f3d72c183e",
    "state": "applied",
    "result": "Мандрівний пірат r_pirate — NPC у Рибальському Поріччі, діалоги й essential=true. Наявність NPC у грі підтверджена; візуальна якість окремо не перевірена. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_mx_prisoner": {
    "draftId": "15cafc8b-37d9-4b47-94d6-7c0a3627dd1e",
    "state": "applied",
    "result": "Однорукий зомбі: ворожий тип zombie, правильна назва й модель nm_mx_prisoner, присутність у бойовому ростері підтверджено. Якість анімацій окремо не оцінено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_mx_skelzombie": {
    "draftId": "b609059b-3014-4840-856e-0b41456df2ca",
    "state": "applied",
    "result": "Мутант-зомбі: ворожий бос skel_mutant з правильною назвою й моделлю, присутність у бойовому ростері підтверджено. Якість анімацій окремо не оцінено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_mx_survivor": {
    "draftId": "b0aa9da1-8068-4e14-ab64-a644c8f2bc86",
    "state": "applied",
    "result": "Зомбі-турист: ворожий тип zombie_s, правильна назва й модель nm_mx_survivor, присутність у бойовому ростері підтверджено. Якість анімацій окремо не оцінено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_mx_uriel": {
    "draftId": "1297fde7-d966-4b2e-8a1b-943dfd02d2e4",
    "state": "applied",
    "result": "Уріель uriel_boss — окремий бос у Покинутих шахтах з телеграфованою ударною атакою. Присутність у бойовому ростері підтверджено; якість анімацій і баланс окремо не оцінено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_mx_warzombie": {
    "draftId": "4d1748b5-f80f-4e13-8557-a7b7859c6d96",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_mx_zombiegirl": {
    "draftId": "c2f2e560-3067-4909-90c5-a331764be460",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_oldwizard": {
    "draftId": "ee3f676a-4255-4131-bac2-5c7ddebd8867",
    "state": "applied",
    "result": "Перевірено у грі на мінімальній якості: Старий чарівник, точна модель. CI 48309969186."
  },
  "game:nm_orc_shaman": {
    "draftId": "275fd95d-b2a5-4cf9-952f-166e71e15b35",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_orc_warrior": {
    "draftId": "f46474a4-6733-48db-a342-7aeae3340d6c",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_priest": {
    "draftId": "ab59c08e-8008-4d61-b4c2-c8bd05820307",
    "state": "applied",
    "result": "Жрець priest_boss — окремий бос у Темному лісі з дальніми магічними атаками. Присутність у бойовому ростері підтверджено; якість анімацій і баланс окремо не оцінено. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "game:nm_rabbit": {
    "draftId": "91e40ae1-d458-4eaa-908c-a2b265828e74",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_rabbitman": {
    "draftId": "52f83544-ce35-4689-8459-1b3cff5c0e97",
    "state": "applied",
    "result": "Старійшина Тупотун beastchief — постійний голова поселення звіролюдів; діалог та роль збережені. Реалізацію підтвердив користувач у грі. Редагування 3D не проводилось."
  },
  "game:nm_stone_monster": {
    "draftId": "04ef8ac1-48e9-462d-b13f-23325c1de438",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_urukhai": {
    "draftId": "fb29c454-584f-44c5-bf8a-45ab933478b2",
    "state": "hold",
    "result": "Потрібна перевірка джерела та прав. Не додавати автоматично."
  },
  "game:nm_werewolf": {
    "draftId": "9c6f931b-7691-4395-970a-139adf485103",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_wolf": {
    "draftId": "1b04cd8e-a1ee-4993-8454-f1f88c0cbfaa",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:nm_wolfgirl": {
    "draftId": "d98eb6b5-0eab-4dc9-a882-063e74b30131",
    "state": "applied",
    "result": "Генерал Ірта beast3 — обов'язкова NPC поселення звіролюдів, додано діалог про захист мешканців. Реалізацію підтвердив користувач у грі. Редагування 3D не проводилось."
  },
  "game:nm_wraith": {
    "draftId": "8a8a60b8-0815-4da9-93ce-c0be1aec1a0e",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:soldier": {
    "draftId": "8e15d3fd-65ca-4ee9-874a-edbd4cbf4f29",
    "state": "applied",
    "result": "Рішення зафіксовано: залишаємо без змін."
  },
  "game:woman": {
    "draftId": "907f0058-946e-4705-bfa0-10791da1d43c",
    "state": "applied",
    "result": "Базова жіноча модель woman збережена як NPC Реєстраторка Леся (receptionist), з чинним сервісом гільдії та пошуком на карті; вилучена зі створення нових героїв. Додано тест; очікується перевірка в грі. CI 48661176410 / review-runtime: Підтверджено точну модель, NPC і сервіс гільдії."
  },
  "grab3d-animals-1:ant:original": {
    "draftId": "6fa46b75-106a-43d8-83f4-0055bdb0ab9e",
    "state": "applied",
    "result": "Червона мураха: точна CC0-модель, окремий вид, місце появи, процедурний рух і мирна поведінка інтегровані. Збірка fe6cb668 опублікована; користувач підтвердив перевірку. Окремий скелет не створювався; статус стосується запитаного додавання."
  },
  "grab3d-animals-1:bear:original": {
    "draftId": "c14f8763-405d-4e01-8bd8-0cbffef42eae",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:bird:original": {
    "draftId": "f3ff0fcb-ddfd-4d8f-a8fa-100b2774a50e",
    "state": "partial",
    "result": "Вільшанка: інтегровано точну оригінальну CC0-модель, Гай гоблінів · лісова околиця, окремий мирний вид, природний масштаб, переміщення стрибками по землі, реакції й відновлення після загибелі. Вихідна модель без скелета; незалежні рухи крил не створено. Очікується браузерна перевірка."
  },
  "grab3d-animals-1:bull:original": {
    "draftId": "b51e5a33-c3a3-4f48-bb05-f6ed4280cf12",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:cartoon-bat:original": {
    "draftId": "996cfa92-2903-410c-89d2-c0764aeead4b",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cartoon-spider:original": {
    "draftId": "6cf9409c-d856-41fb-85d2-1e2e2b77aced",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:chicken:original": {
    "draftId": "ebf0b7bf-a913-443f-8921-415a94733e75",
    "state": "partial",
    "result": "Точна CC0-модель «Руда курка» додана в окремий північний загін Вербівки, з природним масштабом, годівницею, мирною взаємодією й пошуком на карті. Вихідна модель не має скелета або кліпів, тому анімації не імітуються. Очікується CI та ріг."
  },
  "grab3d-animals-1:cow:original": {
    "draftId": "b79aeede-3a8c-424f-bebb-303c0f0b8875",
    "state": "partial",
    "result": "Точна CC0-модель «Голштинська корова» додана в окремий північний загін Вербівки, з природним масштабом, годівницею, мирною взаємодією й пошуком на карті. Вихідна модель не має скелета або кліпів, тому анімації не імітуються. Очікується CI та ріг."
  },
  "grab3d-animals-1:crow:original": {
    "draftId": "170d3c0f-2705-4afb-9525-479ee4cebcfa",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:cute-bee:original": {
    "draftId": "09ae9e57-95f9-468f-a447-9149721c8083",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-chicken:original": {
    "draftId": "fb5955e2-c225-4766-91fb-17cbe0969bad",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-dog:original": {
    "draftId": "685f1d24-cc62-4c6f-aad8-cb1e74e58b27",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-frog:original": {
    "draftId": "f75ed12d-339d-4d19-ad16-a50b4d594789",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-hamster:original": {
    "draftId": "7798e67e-cc54-42cd-af54-10faa1b40bd5",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-kitten:original": {
    "draftId": "16d90bb3-a7f7-4ff2-8c2e-610aab37bc04",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-parrot:original": {
    "draftId": "b87d308c-85c6-42c8-b77f-3ed66cf2e5f5",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-puppy:original": {
    "draftId": "df8cded4-3f76-49bc-94d6-c1c79671bf75",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-rooster:original": {
    "draftId": "e748ae12-c14b-4926-ab16-bfce2a459182",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:cute-squirrel:original": {
    "draftId": "a3a20ef6-95e4-4b80-935f-cba44cdcb729",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-1:dog:original": {
    "draftId": "fdf83ab7-8efb-4fba-a0cb-e0559e409b62",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:duck:original": {
    "draftId": "b70569a2-80a7-4eb1-af57-18f8bf4b8991",
    "state": "applied",
    "result": "Крижень: оригінальну CC0-модель інтегровано як окрему істоту з відповідним місцем появи, процедурним рухом, реакцією на удар і відновленням після загибелі. CI 48852168191, job 150229277758: перевірка точної моделі, геометрії, руху та дії пройдена; збірка 1b30dc0 опублікована. Скелета у вихідній моделі немає; статус стосується запитаного додавання, а не повноцінного ригу."
  },
  "grab3d-animals-1:fox:original": {
    "draftId": "090084b3-e9da-4d06-b70b-093fb5c0d0a7",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:giraffe:original": {
    "draftId": "b6af973d-2a89-4a9b-9161-9d8820ea3f64",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:great-white-shark:original": {
    "draftId": "22cc9591-ff12-4cef-88bc-f9bb028de532",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:horse:original": {
    "draftId": "9296e0ae-f923-4751-84a7-e459f79d8720",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:jellyfish:original": {
    "draftId": "30566f80-b86c-4748-9147-6bc6c9fb5577",
    "state": "applied",
    "result": "Медуза: оригінальну CC0-модель інтегровано як окрему істоту з відповідним місцем появи, процедурним рухом, реакцією на удар і відновленням після загибелі. CI 48852168191, job 150229277758: перевірка точної моделі, геометрії, руху та дії пройдена; збірка 1b30dc0 опублікована. Скелета у вихідній моделі немає; статус стосується запитаного додавання, а не повноцінного ригу."
  },
  "grab3d-animals-1:lion:original": {
    "draftId": "393621f1-daf0-485a-9b7c-9e216dcabdcf",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:low-poly-bear:original": {
    "draftId": "516f0dcc-3dda-444b-b472-82f232942cdd",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-chicken:original": {
    "draftId": "adfbbf68-d758-40b9-a26a-a7f48fd768c2",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-crab:original": {
    "draftId": "8a15e32b-83ba-47ab-8ff5-03b98b23f7e4",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-elephant:original": {
    "draftId": "b54f2456-f50b-4e04-8293-53797b3c2d1b",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-hippo:original": {
    "draftId": "013cdf96-58f9-466b-a24e-e8bc204222cd",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-lion:original": {
    "draftId": "3ebf0448-0ff3-4c06-b6f8-e06e08b50bfe",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-parrot:original": {
    "draftId": "9599211c-8340-49af-9fbe-1cf5c98d4a87",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-rabbit:original": {
    "draftId": "51804c57-6d79-40c7-9f37-102f0762fd88",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:low-poly-snake:original": {
    "draftId": "98284b02-707b-4795-a9a5-649c7327f1a7",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-1:meerkat:original": {
    "draftId": "63eaf504-15c1-4f80-a9e8-0427407ed781",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:orca:original": {
    "draftId": "a163359d-546d-46da-8835-7a43700e2501",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:parrot:original": {
    "draftId": "110f9700-f877-4b2c-8172-e8bc32ca81cd",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:polar-bear:original": {
    "draftId": "e22f24c2-df0a-4780-a86e-35b27c7e6a69",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:raccoon:original": {
    "draftId": "eb742b14-ea5e-45e9-807e-4b1c6186efff",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:reindeer:original": {
    "draftId": "9fe6254c-b817-4e16-b7ce-e5e21c85c22e",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:sea-turtle:original": {
    "draftId": "803d256a-9b62-491e-827d-0df970c64567",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:snake:original": {
    "draftId": "c780b560-9c36-49cd-b2be-ff08ea21603e",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-1:squirrel:original": {
    "draftId": "6417a205-1a95-464c-9ffa-c50b16d73dbc",
    "state": "applied",
    "result": "Руда білка: оригінальну CC0-модель інтегровано як окрему істоту з відповідним місцем появи, процедурним рухом, реакцією на удар і відновленням після загибелі. CI 48852168191, job 150229277758: перевірка точної моделі, геометрії, руху та дії пройдена; збірка 1b30dc0 опублікована. Скелета у вихідній моделі немає; статус стосується запитаного додавання, а не повноцінного ригу."
  },
  "grab3d-animals-1:white-tiger:original": {
    "draftId": "357d376b-69ea-4f92-8f09-d81b5729f38c",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:arctic-fox:original": {
    "draftId": "b4664198-e0de-44dc-ac25-bf00882871f3",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:bee:original": {
    "draftId": "3228b8c8-831e-4956-a1a3-26bac71ef1e6",
    "state": "partial",
    "result": "Медоносна бджола: інтегровано точну оригінальну CC0-модель, Луки початківців · квітуча галявина, окремий мирний вид, природний масштаб, політ на заданій висоті з процедурними коливаннями, реакції й відновлення після загибелі. Вихідна модель без скелета; незалежні рухи крил не створено. Очікується браузерна перевірка."
  },
  "grab3d-animals-2:black-cat:original": {
    "draftId": "29f0d2b0-1d66-4542-b11f-9c2649ddbf86",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:butterfly:original": {
    "draftId": "f7269250-0571-4c4a-885d-580db81cb4cb",
    "state": "partial",
    "result": "Блакитний морфо: інтегровано точну оригінальну CC0-модель, Луки початківців · квітуча галявина, окремий мирний вид, природний масштаб, політ на заданій висоті з процедурними коливаннями, реакції й відновлення після загибелі. Вихідна модель без скелета; незалежні рухи крил не створено. Очікується браузерна перевірка."
  },
  "grab3d-animals-2:cartoon-cat:original": {
    "draftId": "8a362574-0fa3-4f1b-8169-4e6dd2c1a576",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:cat:original": {
    "draftId": "15b1db61-7c76-498b-8517-03eb172ecd81",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:clownfish:original": {
    "draftId": "fc77b1ae-8566-448b-a651-7f55ddaf40c9",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:crab:original": {
    "draftId": "abb0e054-8ec2-4011-995a-9e526db18343",
    "state": "applied",
    "result": "Краб: точна CC0-модель, окремий вид, місце появи, процедурний рух і мирна поведінка інтегровані. Збірка fe6cb668 опублікована; користувач підтвердив перевірку. Окремий скелет не створювався; статус стосується запитаного додавання."
  },
  "grab3d-animals-2:crow-on-perch:original": {
    "draftId": "5a7e9dae-60bf-49a6-8d64-d7ecedc3416d",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-butterfly:original": {
    "draftId": "99d7fa48-a2e6-46ee-b4f7-1a941f0d069a",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-cow:original": {
    "draftId": "754af45f-8b7b-4f75-831d-9bd552949603",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-duck:original": {
    "draftId": "a7f03506-8598-4269-afa6-461b632a0ba8",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-goat:original": {
    "draftId": "5356823e-2945-4b40-b951-de522ce47832",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-hedgehog:original": {
    "draftId": "d6e620e0-f41f-4820-a8f1-b348b9f2b2fc",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-mouse:original": {
    "draftId": "c393ac5a-e424-4e51-ba30-0569ea58cd73",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-penguin:original": {
    "draftId": "e31c3f17-60dd-45d2-9489-9f9afcba6dd6",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-rabbit:original": {
    "draftId": "ea2eaba7-5460-47ec-ba23-5bf8d92cf193",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-sheep:original": {
    "draftId": "4763e789-bc3a-467d-b53e-e8d031bd7fea",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:cute-turtle:original": {
    "draftId": "f6ea46bd-c91c-46be-aa14-b9363793435a",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-2:dolphin:original": {
    "draftId": "2c6e9cc9-2974-4d3a-a8a7-69454a513756",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:eagle:original": {
    "draftId": "de06ef9b-7b8d-45b6-9c3a-c25d12cbbbab",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:frog:original": {
    "draftId": "4339e805-0aa7-4964-b12f-5e4b7fb838ad",
    "state": "applied",
    "result": "Блакитний дереволаз: оригінальну CC0-модель інтегровано як окрему істоту з відповідним місцем появи, процедурним рухом, реакцією на удар і відновленням після загибелі. CI 48852168191, job 150229277758: перевірка точної моделі, геометрії, руху та дії пройдена; збірка 1b30dc0 опублікована. Скелета у вихідній моделі немає; статус стосується запитаного додавання, а не повноцінного ригу."
  },
  "grab3d-animals-2:goat:original": {
    "draftId": "c4d89746-e3b6-4723-a0a7-0fed2973df39",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:hedgehog:original": {
    "draftId": "1e9ea29c-4fbc-40d5-9972-d7f7b9f67127",
    "state": "partial",
    "result": "Додано точну оригінальну CC0-модель Їжак, окремий вид, Гай гоблінів · лісова околиця, мирну поведінку, природний масштаб, процедурний рух та реакції. Скелет відсутній; очікується браузерна перевірка."
  },
  "grab3d-animals-2:humpback-whale:original": {
    "draftId": "0ecad666-c64a-457c-87c4-88d44a63a41b",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:kangaroo:original": {
    "draftId": "ed05e5ba-3e69-47fc-b2e7-f2c322e2f74f",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:llama:original": {
    "draftId": "b7ff11d4-593f-49ac-9b55-c4d0f0f43830",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:low-poly-bird:original": {
    "draftId": "13261057-4a29-4f1a-87e9-347d16ec2a1a",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-clownfish:original": {
    "draftId": "f5dc1370-7a9b-4b87-99d6-ad4e4d65c03d",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-deer:original": {
    "draftId": "e7bad521-5413-413e-98a9-472853199757",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-fox:original": {
    "draftId": "b3a72336-a1ac-4994-8704-71ed574b4862",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-horse:original": {
    "draftId": "63f48b8c-9155-4154-8695-57ef59c0856e",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-octopus:original": {
    "draftId": "f157b5b9-d3d1-4404-9802-de7ea9ffa1f7",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-penguin:original": {
    "draftId": "1da0925c-579a-4187-ad45-6c7c4f8a3aff",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-rhino:original": {
    "draftId": "cf85a26d-c042-4dbd-b1fa-6d423c016e6e",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:low-poly-wolf:original": {
    "draftId": "0bc98988-2326-4e51-bf71-c2d09f1850c0",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-2:moose:original": {
    "draftId": "f4b7bf4d-71bf-4e92-a781-54258455c73d",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:owl:original": {
    "draftId": "92987112-2af6-470c-9751-5515071f0256",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:penguin:original": {
    "draftId": "76e9988d-5fb8-4f72-80b6-3ad93f5e9dc4",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:puppy:original": {
    "draftId": "c909edb3-9135-4aef-97dc-57e57bccca7e",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:rat:original": {
    "draftId": "f0baa943-9b74-4bab-a633-1e454ba01b24",
    "state": "partial",
    "result": "Додано точну оригінальну CC0-модель Щур, окремий вид, Руїни мертвих · зовнішня околиця, мирну поведінку, природний масштаб, процедурний рух та реакції. Скелет відсутній; очікується браузерна перевірка."
  },
  "grab3d-animals-2:rhino:original": {
    "draftId": "df4da600-2102-4b78-b20c-bbd91dea9ce9",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:seal:original": {
    "draftId": "524d0741-1af3-44ed-9f3b-6f8ecdd3ccfc",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:snowy-owl:original": {
    "draftId": "90d8a772-bba3-429b-86c0-b67413e5c562",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-2:swan:original": {
    "draftId": "2c53cf9e-38ee-4bae-a9d8-be2a37de732c",
    "state": "applied",
    "result": "Лебідь-шипун: оригінальну CC0-модель інтегровано як окрему істоту з відповідним місцем появи, процедурним рухом, реакцією на удар і відновленням після загибелі. CI 48852168191, job 150229277758: перевірка точної моделі, геометрії, руху та дії пройдена; збірка 1b30dc0 опублікована. Скелета у вихідній моделі немає; статус стосується запитаного додавання, а не повноцінного ригу."
  },
  "grab3d-animals-2:wolf:original": {
    "draftId": "2a2a0ceb-2746-4673-b17f-01bdf7a87adb",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:axolotl:original": {
    "draftId": "a17cc4e9-a761-44b3-8735-634de18b040f",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:bicolor-sphynx-cat:original": {
    "draftId": "1dd3fd5a-0f5e-4366-b40b-e61d460e91c9",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:buffalo:original": {
    "draftId": "4425076d-afc2-4e28-91f7-66db338a41f1",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:capybara:original": {
    "draftId": "dc75b717-5fbd-4a05-b474-32aeb6045ac7",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:cartoon-horse:original": {
    "draftId": "40a5e394-4631-4c76-a64d-041793abf41c",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:cheetah:original": {
    "draftId": "8ee46d77-1872-4175-b0d2-03fdb33dea32",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:cobra:original": {
    "draftId": "52519eb7-46eb-4c91-98c3-61285837ebd8",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:crocodile:original": {
    "draftId": "ade20f44-c6d2-4db3-8715-5ee464e50f8b",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:cute-bear:original": {
    "draftId": "c30b6f94-a85a-4788-bb9d-d21cf1aeb415",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-cat:original": {
    "draftId": "002a9f8b-bec0-4d2b-81ce-a06d5d92a56a",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-deer:original": {
    "draftId": "e8df0548-a4ad-4849-a61f-4b962bb8b66d",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-fox:original": {
    "draftId": "986fd05e-fcac-4a5a-befd-e8dbdb6e81df",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-goldfish:original": {
    "draftId": "65662126-fe60-406d-b0b9-c5bf416bad37",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-horse:original": {
    "draftId": "d0856c5e-b850-46ca-a4d5-c3bf2b36222c",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-owl:original": {
    "draftId": "4d021472-f8ed-4068-8e6e-9e7ffc041506",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-pig:original": {
    "draftId": "464784af-788a-4900-bd8f-d8bdfca50f4b",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-raccoon:original": {
    "draftId": "f1a1b084-a84b-4fce-b550-856523a50eca",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:cute-snail:original": {
    "draftId": "50576a87-fe04-4021-a9b3-b02c9733f7c1",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "grab3d-animals-3:deer:original": {
    "draftId": "4d343dc6-c1e2-4d61-af4d-2ac0f2af8873",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:donkey:original": {
    "draftId": "ebdcb84a-9ab6-455e-a11a-06c496a0706e",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:elephant:original": {
    "draftId": "a23ebefe-b8b9-4fa2-a368-ca011b899227",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:german-shepherd:original": {
    "draftId": "6ca50acb-7c0d-41ad-8182-cadcb1d71f75",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:gorilla:original": {
    "draftId": "3b95752e-881d-478c-abf7-c1fe4ac77120",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:hippo:original": {
    "draftId": "569f3c7c-0bec-4662-b0c0-00070838cb8b",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:husky-dog:original": {
    "draftId": "9480a619-92a5-4244-a41d-b462942e35f9",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:kitten:original": {
    "draftId": "6a065f28-7eed-4a0f-a2a2-a18fa32d1148",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:lobster:original": {
    "draftId": "4b6fd13c-2dc4-4064-93dd-47f5536a7eae",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:low-poly-bull:original": {
    "draftId": "c99378ac-d89d-4c37-9edf-3266bf374440",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-cow:original": {
    "draftId": "00ddf686-548c-4edb-bbc6-0e0c9b724b86",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-dolphin:original": {
    "draftId": "a6031e6e-8d46-4d53-b071-acdf9e98a622",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-great-white-shark:original": {
    "draftId": "5095e666-14f6-4a77-b8a5-eec805ae0543",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-humpback-whale:original": {
    "draftId": "d0a2ac5c-c864-411f-8a79-8615cff1dc36",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-panda:original": {
    "draftId": "c96392ae-1192-46f1-b244-baca9acde154",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-pig:original": {
    "draftId": "8285eae6-84b8-40fb-82da-b90abc711aaf",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:low-poly-sheep:original": {
    "draftId": "3dbe5513-b207-463f-8d71-efccda2774c3",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-animals-3:lynx:original": {
    "draftId": "983000ae-f4f2-4516-a294-c4a05675471c",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:octopus:original": {
    "draftId": "302e4ea5-b9ec-4499-a4a5-769ae65b4c89",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:panda:original": {
    "draftId": "f507f666-422a-4c0e-8c23-3da4849b43f7",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:pig:original": {
    "draftId": "a92a06b6-f3b4-4117-9887-e22312c0bc02",
    "state": "partial",
    "result": "Точна CC0-модель «Свиня» додана в окремий північний загін Вербівки, з природним масштабом, годівницею, мирною взаємодією й пошуком на карті. Вихідна модель не має скелета або кліпів, тому анімації не імітуються. Очікується CI та ріг."
  },
  "grab3d-animals-3:rabbit:original": {
    "draftId": "9dc8cbb6-2685-4c90-8493-883a58a7c93d",
    "state": "partial",
    "result": "Додано точну оригінальну CC0-модель Кролик, окремий вид, Луки початківців, мирну поведінку, природний масштаб, процедурний рух та реакції. Скелет відсутній; очікується браузерна перевірка."
  },
  "grab3d-animals-3:red-panda:original": {
    "draftId": "dcc323d9-6055-4073-bd97-d100e4056865",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:scorpion:original": {
    "draftId": "e32fbf4e-e0e6-4d61-bebb-7d85737c2eb9",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:sheep:original": {
    "draftId": "a6faef79-fdfd-4748-bff2-fb847b832679",
    "state": "partial",
    "result": "Точна CC0-модель «Вівця суффолькська» додана в окремий північний загін Вербівки, з природним масштабом, годівницею, мирною взаємодією й пошуком на карті. Вихідна модель не має скелета або кліпів, тому анімації не імітуються. Очікується CI та ріг."
  },
  "grab3d-animals-3:sphynx-cat:original": {
    "draftId": "47b884eb-c963-4fd5-9210-7939669a8485",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:tiger:original": {
    "draftId": "4e7c1cdc-ba0c-43aa-b807-9a5c3eabce7f",
    "state": "pending",
    "result": ""
  },
  "grab3d-animals-3:zebra:original": {
    "draftId": "88a9228c-af34-4998-9332-8469b7e87d95",
    "state": "pending",
    "result": ""
  },
  "grab3d-characters:armored-knight:rigged": {
    "draftId": "539ece85-76a0-4b8b-8144-e0af256f565c",
    "state": "applied",
    "result": "Воїн доступний при створенні героя; точна модель у грі та 7 ігрових кліпів Idle, Walk, Run, Attack1H, Slash, Hit, Death підтверджені браузерним тестом. Художня якість рухів і кріплення зброї — окрема перевірка. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "grab3d-characters:astronaut-in-spacesuit:rigged": {
    "draftId": "014dbe49-12a3-43e2-a3cd-9f01e51f5a46",
    "state": "applied",
    "result": "CI 48569817230: підтверджено оригінальну модель NPC у світі, Walk/Run, діалоги, безпечну точку порталу у Святилищі Велеса, появу та закриття події «Міжсвітовий розлом», доступність на карті лише під час події. Опубліковано."
  },
  "grab3d-characters:baby-character:rigged": {
    "draftId": "707c2bc1-3830-4e14-8083-88681ebabe70",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Малюк, точна модель, кліпи руху та діалоги. CI 48337065069."
  },
  "grab3d-characters:barbarian:rigged": {
    "draftId": "4b6117e4-a462-42ed-adc7-02b0d7bd5c33",
    "state": "partial",
    "result": "Додано Житель пагорбів до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48575625521: публікація та браузерна перевірка Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджені; якість рухів і кріплення потребують візуальної перевірки."
  },
  "grab3d-characters:beekeeper:rigged": {
    "draftId": "25dd10df-7caa-4188-b3ef-39f16a0bfdbb",
    "state": "applied",
    "result": "Додано NPC Трубочист Мирон у локацію Місто Шляху, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48367662529 / review-runtime: точна модель, меші, Walk/Run та діалог підтверджені окремими PASS; візуальна оцінка лишається окремою."
  },
  "grab3d-characters:boxer:rigged": {
    "draftId": "0b427d36-f846-4a8d-a7b3-9bdc2e7e3f24",
    "state": "applied",
    "result": "Додано NPC Боєць Остап біля південної Брами Випробувань Міста Шляху (внутрішній ID arena означає браму, не арену), оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48388444493 / review-runtime: точна модель, меші, Walk/Run і діалог підтверджені; збірку опубліковано. Візуальна оцінка окремо."
  },
  "grab3d-characters:business-woman:rigged": {
    "draftId": "60a392f8-bda9-4037-aa6a-9d22bbcbaa92",
    "state": "applied",
    "result": "Додано NPC Дипломатка Віра у локацію Сонцеград, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48367662529 / review-runtime: точна модель, меші, Walk/Run та діалог підтверджені окремими PASS; візуальна оцінка лишається окремою."
  },
  "grab3d-characters:chef-woman:rigged": {
    "draftId": "e2723b42-5bc0-4bdd-bbf1-83619867c755",
    "state": "applied",
    "result": "Перевірено у грі: Пекарка Соломія; точна модель, завантаження та кліпи ходьби/бігу. CI 48309969186."
  },
  "grab3d-characters:christmas-elf-girl:rigged": {
    "draftId": "d82e3fd3-25cd-49a2-a35b-a5c810c5902a",
    "state": "applied",
    "result": "Інтегровано оригінальну CC0 модель з Walk/Run, діалогами та постійною появою в північному Залізному Кряжі як делегата Лапландії. Повноцінне королівство Лапландія ще не створене; очікується CI і перевірка користувачем. CI 48636783222: точна модель та Walk/Run, фактична поява і координати підтверджені. Додано групову позначку на карті; очікується перевірка доступності користувачем. Користувач підтвердив появу в грі. Створення окремого королівства залишається завданням розширення світу."
  },
  "grab3d-characters:christmas-elf:rigged": {
    "draftId": "68b46e1c-cf0e-41b5-b3e4-a4cb8260015a",
    "state": "applied",
    "result": "Інтегровано оригінальну CC0 модель з Walk/Run, діалогами та постійною появою в північному Залізному Кряжі як делегата Лапландії. Повноцінне королівство Лапландія ще не створене; очікується CI і перевірка користувачем. CI 48636783222: точна модель та Walk/Run, фактична поява і координати підтверджені. Додано групову позначку на карті; очікується перевірка доступності користувачем. Користувач підтвердив появу в грі. Створення окремого королівства залишається завданням розширення світу."
  },
  "grab3d-characters:cyberpunk-character:rigged": {
    "draftId": "05a5da48-ff6a-4b24-a01d-953f86268e7c",
    "state": "applied",
    "result": "Додано NPC Кіборг Пайк у локацію Місто Шляху, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48388444493 / review-runtime: точна модель, меші, Walk/Run і діалог підтверджені; збірку опубліковано. Візуальна оцінка окремо."
  },
  "grab3d-characters:cyborg:rigged": {
    "draftId": "f6a8698d-9d74-40c3-b14d-43515edf6b2d",
    "state": "applied",
    "result": "Додано NPC Кіборг Бені у локацію Залізний Кряж, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48388444493 / review-runtime: точна модель, меші, Walk/Run і діалог підтверджені; збірку опубліковано. Візуальна оцінка окремо."
  },
  "grab3d-characters:dragonkin:rigged": {
    "draftId": "649103b4-9c1b-439c-aa1e-0178a1fe961e",
    "state": "applied",
    "result": "Додано NPC Ящеролюд Сарек у локацію Пухнасті Пагорби, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48388444493 / review-runtime: точна модель, меші, Walk/Run і діалог підтверджені; збірку опубліковано. Візуальна оцінка окремо."
  },
  "grab3d-characters:dwarf:rigged": {
    "draftId": "8b4731f8-111d-4630-a1e2-3e49545be8e2",
    "state": "applied",
    "result": "Додано NPC Гном-робітник Торін у локацію Залізний Кряж, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48367662529 / review-runtime: точна модель, меші, Walk/Run та діалог підтверджені окремими PASS; візуальна оцінка лишається окремою."
  },
  "grab3d-characters:elderly-man:rigged": {
    "draftId": "66a20192-0d23-4cbb-a6d2-d203790c8628",
    "state": "applied",
    "result": "Перевірено у грі: Старий купець Мирослав; точна модель, завантаження та кліпи ходьби/бігу. CI 48309969186."
  },
  "grab3d-characters:elf-toymaker:rigged": {
    "draftId": "a85f0da4-4f5a-4173-98a7-c9c7e85f8e4c",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Зілляр Теодор, точна модель та кліпи руху. Купівлю зілля підтверджено. CI 48313649185."
  },
  "grab3d-characters:elf:rigged": {
    "draftId": "45756e6b-b28c-4c03-9286-56033f92b46d",
    "state": "partial",
    "result": "Додано Ельфійка до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). Збірку 1f52c997 опубліковано; повний review-runtime успішний, але окрема візуальна перевірка цього героя ще потрібна."
  },
  "grab3d-characters:farmer-woman:rigged": {
    "draftId": "223e71ab-a228-4de0-aabd-a107e5f2e43d",
    "state": "applied",
    "result": "Перевірено у грі: Фермерка Ганна; точна модель, завантаження та кліпи ходьби/бігу. CI 48309969186."
  },
  "grab3d-characters:farmer:rigged": {
    "draftId": "65427032-b049-40cd-8dc5-92ee9e52fb21",
    "state": "applied",
    "result": "Перевірено у грі: Фермер Петро; точна модель, завантаження та кліпи ходьби/бігу. CI 48309969186."
  },
  "grab3d-characters:female-knight:rigged": {
    "draftId": "23b0cf37-053a-4445-b586-26e157d1f3cc",
    "state": "partial",
    "result": "Додано Воїтелька до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48569817230: публікацію та 3D-перегляд Attack1H обох героїв підтверджено; повна ігрова перевірка ще не завершена. Назву уточнено на «Воїтелька в обладунках», щоб не плутати з окремою погодженою моделлю «Воїтелька»; ID і збереження не змінено."
  },
  "grab3d-characters:female-mechanic:rigged": {
    "draftId": "af0e1850-8f8b-480b-a50d-c2cbdbcfcaa4",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Механік Зоряна, точна модель та кліпи руху. Діалог підтверджено. CI 48313649185."
  },
  "grab3d-characters:female-pilot:rigged": {
    "draftId": "503d04c5-dfce-457d-b932-a5219a011cd3",
    "state": "applied",
    "result": "Аурелія Вельмонт (нове ім’я за останнім проханням), власниця NFoodia. Окрема штаб-квартира торгової гільдії у північно-східному торговому кварталі Сонцеграда біля Королівського базару; NPC біля входу, інтерактивна будівля та позначка на карті. Харизма 95/100, удача 98/100, репутація, щоденні торгові замовлення й пропозиції реалізовані.  За останнім проханням згадки про божественне благословення видалено з діалогів та інтерфейсу. CI 48661176410 / review-runtime: Підтверджено будівлю, точну модель, вільний вхід, покупку, репутацію, нагороду й захист від повторної здачі."
  },
  "grab3d-characters:female-soldier:rigged": {
    "draftId": "3891c29d-f62b-4a14-9136-e000948d7129",
    "state": "partial",
    "result": "Додано Воїн ЗСУ (жінка) до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система. Окремий синьо-жовтий прапорець на лівому плечі прив’язаний до кістки руки, із визначенням поверхні рукава; оригінальний GLB не змінено. Браузерна та візуальна перевірки очікуються. Збірку 1f52c997 опубліковано; повний review-runtime успішний, але окрема візуальна перевірка цього героя ще потрібна."
  },
  "grab3d-characters:firefighter:rigged": {
    "draftId": "c2295c63-cd34-4a9e-8c87-c498a58d2ce7",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Рятувальник Богдан, точна модель та кліпи руху. Діалог підтверджено. CI 48313649185."
  },
  "grab3d-characters:fisherman:rigged": {
    "draftId": "68d821d5-6672-4d90-9f81-ab1afeea939a",
    "state": "applied",
    "result": "Перевірено у грі: Дід Остап; точна модель, завантаження та кліпи ходьби/бігу. CI 48309969186."
  },
  "grab3d-characters:goblin:rigged": {
    "draftId": "f4ca3569-829c-48ec-bbc0-04b5afbe66cf",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-characters:guitarist:rigged": {
    "draftId": "cc8a21a7-e332-4747-8f9e-c63dc8c4c043",
    "state": "applied",
    "result": "Перевірено у грі: Бард Ярема; точна модель, завантаження та кліпи ходьби/бігу. CI 48309969186."
  },
  "grab3d-characters:hiker:rigged": {
    "draftId": "6d0dd4c9-5156-4181-8b1e-4f73495811f3",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Мандрівник Марко, точна модель та кліпи руху. CI 48313649185."
  },
  "grab3d-characters:hooded-rogue:rigged": {
    "draftId": "1465dfb3-60bd-484f-9a34-3ef48f9f0514",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Каптурник, точна модель та кліпи руху. CI 48313649185."
  },
  "grab3d-characters:ice-skater:original": {
    "draftId": "383b7d7c-56aa-4bf4-9b9c-5d54e6e7114e",
    "state": "pending",
    "result": ""
  },
  "grab3d-characters:judge:rigged": {
    "draftId": "eb050dfd-904f-4c90-befb-8bb6e6a7e3cc",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Магістрат, точна модель та кліпи руху. CI 48313649185."
  },
  "grab3d-characters:jungle-explorer:rigged": {
    "draftId": "7649dd0c-56a0-42f0-9a5e-d1ce120bdb71",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Дослідниця Лада, точна модель та кліпи руху. Діалог підтверджено. CI 48313649185."
  },
  "grab3d-characters:kid-in-snowsuit:rigged": {
    "draftId": "244f43b8-cefd-4a73-be51-a2e215f0b810",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-characters:king:rigged": {
    "draftId": "e1820298-fb75-4719-8c81-a0fbbaf9e229",
    "state": "partial",
    "result": "Король півночі Ейрік: оригінальна CC0 модель, готові Walk/Run, діалоги, пошук на карті та дипломатична роль. Тимчасово гостює біля Пантеону Богів у Сонцеграді до створення власних земель. Очікується тестування."
  },
  "grab3d-characters:kunoichi:rigged": {
    "draftId": "1472ecb9-b6a7-42a4-86e6-c2a2d380ad67",
    "state": "partial",
    "result": "Додано Куноіті до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48571898651: публікацію, ігрові Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджено; якість рухів та кріплення зброї ще потребують візуальної перевірки."
  },
  "grab3d-characters:leather-armor-warrior:rigged": {
    "draftId": "db4642a4-efce-4a49-815d-7d52d96d022b",
    "state": "partial",
    "result": "Додано Горець до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48575625521: публікація та браузерна перевірка Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджені; якість рухів і кріплення потребують візуальної перевірки."
  },
  "grab3d-characters:man-base-character:rigged": {
    "draftId": "c0b1731c-6f23-48da-8c58-1cb3eb44fcec",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Містянин Роман, точна модель, кліпи руху та діалоги. CI 48337065069."
  },
  "grab3d-characters:man-in-t-shirt:rigged": {
    "draftId": "30443820-67e0-414b-baed-7461b65da079",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Містянин Максим, точна модель, кліпи руху та діалоги. CI 48337065069."
  },
  "grab3d-characters:mechanic:rigged": {
    "draftId": "ee28a28b-513c-47af-ad91-68c38c19d3d9",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Коваль Назар, точна модель та кліпи руху. CI 48313649185."
  },
  "grab3d-characters:medieval-villager:rigged": {
    "draftId": "8fdfe100-2e8b-404a-b0ab-0b40162ef076",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Мандрівник Данило, точна модель та кліпи руху. Діалог підтверджено. CI 48313649185."
  },
  "grab3d-characters:mrs-claus:rigged": {
    "draftId": "0ddbbe2d-ccce-43c0-b429-7c8c5329e32a",
    "state": "applied",
    "result": "Інтегровано оригінальну CC0 модель з Walk/Run, діалогами та постійною появою в північному Залізному Кряжі як делегата Лапландії. Повноцінне королівство Лапландія ще не створене; очікується CI і перевірка користувачем. CI 48636783222: точна модель та Walk/Run, фактична поява і координати підтверджені. Додано групову позначку на карті; очікується перевірка доступності користувачем. Користувач підтвердив появу в грі. Створення окремого королівства залишається завданням розширення світу."
  },
  "grab3d-characters:ninja:rigged": {
    "draftId": "17932b5c-16e3-4c7f-bd15-7329a870b6d4",
    "state": "partial",
    "result": "Додано Ніндзя до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48571898651: публікацію, ігрові Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджено; якість рухів та кріплення зброї ще потребують візуальної перевірки."
  },
  "grab3d-characters:nurse:rigged": {
    "draftId": "4fc4ec06-e7e7-4896-8355-77f0a39ac7c9",
    "state": "applied",
    "result": "Додано NPC Медсестра Соломія у локацію Місто Шляху, оригінальну погоджену GLB модель без змін, діалог, незалежність від щільності NPC і відкладене завантаження. CI 48367662529 / review-runtime: точна модель, меші, Walk/Run та діалог підтверджені окремими PASS; візуальна оцінка лишається окремою."
  },
  "grab3d-characters:orc:rigged": {
    "draftId": "15a6f75d-0203-44cc-807c-221ab265961a",
    "state": "partial",
    "result": "Додано Воїн-орк до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48575625521: публікація та браузерна перевірка Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджені; якість рухів і кріплення потребують візуальної перевірки."
  },
  "grab3d-characters:pirate:rigged": {
    "draftId": "3be65d9a-dc13-4d06-8ef2-daae709a4adc",
    "state": "partial",
    "result": "Додано Капітан піратів до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). Збірку 1f52c997 опубліковано; повний review-runtime успішний, але окрема візуальна перевірка цього героя ще потрібна."
  },
  "grab3d-characters:plague-doctor:rigged": {
    "draftId": "65bbf48c-9b78-4d8c-b4af-e772a28388b6",
    "state": "partial",
    "result": "Додано Чумний лікар до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). Збірку 1f52c997 опубліковано; повний review-runtime успішний, але окрема візуальна перевірка цього героя ще потрібна."
  },
  "grab3d-characters:queen:rigged": {
    "draftId": "68e01a69-876a-434b-9c9c-153aee6f5be9",
    "state": "partial",
    "result": "Цариця пустелі Нефіра: оригінальна CC0 модель, готові Walk/Run, діалоги, пошук на карті та дипломатична роль. Тимчасово гостює біля Пантеону Богів у Сонцеграді до створення власних земель. Очікується тестування."
  },
  "grab3d-characters:samurai:rigged": {
    "draftId": "d69d8bed-3fb1-43d7-ab22-4e503b9f2c79",
    "state": "partial",
    "result": "Додано Самурай до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48571898651: публікацію, ігрові Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджено; якість рухів та кріплення зброї ще потребують візуальної перевірки."
  },
  "grab3d-characters:santa-claus-workshop:rigged": {
    "draftId": "d24f474b-b98c-4e6f-a82d-a0bc7233710e",
    "state": "applied",
    "result": "Точна модель Санти у сорочці як змінне вбрання одного NPC. Перемикання через діалог у Залізному Кряжі; святковий костюм можна повернути. Перевірка CI та візуальна перевірка очікуються. CI 48661176410 / review-runtime: Підтверджено зміну та повернення вбрання одного NPC."
  },
  "grab3d-characters:santa-claus:rigged": {
    "draftId": "b56b5a49-d79f-4a45-9e57-f0a2f64a6c6e",
    "state": "applied",
    "result": "Інтегровано оригінальну CC0 модель з Walk/Run, діалогами та постійною появою в північному Залізному Кряжі як делегата Лапландії. Повноцінне королівство Лапландія ще не створене; очікується CI і перевірка користувачем. CI 48636783222: точна модель та Walk/Run, фактична поява і координати підтверджені. Додано групову позначку на карті; очікується перевірка доступності користувачем. Користувач підтвердив появу в грі. Створення окремого королівства залишається завданням розширення світу."
  },
  "grab3d-characters:skeleton-warrior:rigged": {
    "draftId": "bdc4c1c8-a5f0-41e2-82a7-6f8aeca4a924",
    "state": "applied",
    "result": "Додано окремого монстра Скелет-воїн у наявну локацію Руїни мертвих. Оригінальна модель CC0 без редагування, власні Walk/Run, бойові рухи через наявну систему. CI 48407456426: підтверджено опубліковану збірку, точні GLB, Walk/Run, бойові кліпи та всі точки появи. Ручна візуальна оцінка окремо."
  },
  "grab3d-characters:soldier:rigged": {
    "draftId": "1b25fc45-2f41-4609-b378-27da2e8173e1",
    "state": "partial",
    "result": "Додано Воїн ЗСУ до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система. Окремий синьо-жовтий прапорець на лівому плечі прив’язаний до кістки руки, із визначенням поверхні рукава; оригінальний GLB не змінено. Браузерна та візуальна перевірки очікуються. Збірку 1f52c997 опубліковано; повний review-runtime успішний, але окрема візуальна перевірка цього героя ще потрібна."
  },
  "grab3d-characters:space-marine:rigged": {
    "draftId": "28a798f1-155e-45a8-a21b-e02052395c7d",
    "state": "applied",
    "result": "CI 48569817230: підтверджено оригінальну модель NPC у світі, Walk/Run, діалоги, безпечну точку порталу у Святилищі Велеса, появу та закриття події «Міжсвітовий розлом», доступність на карті лише під час події. Опубліковано."
  },
  "grab3d-characters:steampunk-inventor:rigged": {
    "draftId": "1cb206c9-e6cd-438a-bd64-df985f2b20ac",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Винахідник Северин, точна модель та кліпи руху. Діалог підтверджено. CI 48313649185."
  },
  "grab3d-characters:stylized-mannequin:rigged": {
    "draftId": "3a6e4b24-091e-4119-bd63-cbb3bc75318f",
    "state": "applied",
    "result": "Бойова маріонетка з оригінальної GLB CC0 як четверта навичка мага (клавіша 4): 26 мани, 25 секунд, 40 секунд базової перезарядки, атаки 0,55× сили героя, один союзник. Слідує за героєм, атакує його ціль або ворогів поруч, зникає після завершення/смерті. Браузерна перевірка очікується. CI 48591334571, review-runtime 149317738150: точна модель маріонетки в сцені, витрати мани/перезарядка, реальний удар (HP ворога 26→0) і видалення після завершення підтверджені. Опубліковано."
  },
  "grab3d-characters:teacher:rigged": {
    "draftId": "a5faf95a-15b9-4b93-a3ce-7d3a70d35bf3",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Професор Остап, точна модель та кліпи руху. Діалог підтверджено. CI 48313649185."
  },
  "grab3d-characters:teen-character:rigged": {
    "draftId": "136904f6-ea84-4edb-be3d-e30e14b35774",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Юнак Левко, точна модель, кліпи руху та діалоги. CI 48337065069."
  },
  "grab3d-characters:teen-girl:rigged": {
    "draftId": "31e8b11e-daad-49f7-99fc-c31739c3c150",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Юна Дарина, точна модель, кліпи руху та діалоги. CI 48337065069."
  },
  "grab3d-characters:troll:rigged": {
    "draftId": "e07e7834-535f-4365-b846-b19b3513b1db",
    "state": "applied",
    "result": "Додано окремого монстра Лісовий троль у наявну локацію Темний ліс. Оригінальна модель CC0 без редагування, власні Walk/Run, бойові рухи через наявну систему. CI 48407456426: підтверджено опубліковану збірку, точні GLB, Walk/Run, бойові кліпи та всі точки появи. Ручна візуальна оцінка окремо."
  },
  "grab3d-characters:viking:rigged": {
    "draftId": "8b28e91d-76a3-4e24-96fa-759cb1149943",
    "state": "partial",
    "result": "Додано Рудобородий вікінг до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). CI 48575625521: публікація та браузерна перевірка Walk/Run/Attack1H/Slash/Hit/Death у галереї підтверджені; якість рухів і кріплення потребують візуальної перевірки."
  },
  "grab3d-characters:witch:rigged": {
    "draftId": "2c429d56-b6c2-4b0d-b4ba-18ba57ba96aa",
    "state": "applied",
    "result": "Перевірено в ігровому середовищі: Травниця Мирослава, точна модель та кліпи руху. CI 48313649185."
  },
  "grab3d-characters:wizard:rigged": {
    "draftId": "4e7d030d-4e41-4d9f-a661-e6986303f0a0",
    "state": "applied",
    "result": "Старий чарівник — голова Академії магів. Підтверджено будівлю, доступний вхід, точну модель і діалоги. Навчальна система — окреме майбутнє завдання, не частина початкового зауваження. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "grab3d-characters:woman-base-character:rigged": {
    "draftId": "0cf6cdba-40e0-4525-8271-d8d9529d15d7",
    "state": "partial",
    "result": "Додано Воїтелька до створення ігрових героїв, точна GLB CC0, власні Walk/Run, ігрова бойова система та вибір класу. Потрібні браузерна перевірка бойових кліпів і візуальна оцінка (зокрема кріплення зброї). Збірку 1f52c997 опубліковано; повний review-runtime успішний, але окрема візуальна перевірка цього героя ще потрібна."
  },
  "grab3d-creatures:baby-dragon:original": {
    "draftId": "9808df06-9635-48cb-977c-8dea3b35919d",
    "state": "partial",
    "result": "Точна архівна CC0-модель малого дракона, мирна істота на східній галявині Лісової Гавані, окрема взаємодія. В оригіналі немає скелета й анімацій; рух та політ не реалізовані. Очікуються CI та подальший ріг/анімації. CI 48791988487: точне тіло, геометрію та взаємодію перевірено; збірку опубліковано. Анімації відсутні."
  },
  "grab3d-creatures:backrooms-entity:rigged": {
    "draftId": "460ff5f2-dfab-4ef7-913c-4082e451a1b5",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:basilisk:original": {
    "draftId": "01f852c5-d05f-49ae-b343-1c7d036fb36b",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:brachiosaurus:original": {
    "draftId": "bb098b84-b3de-45de-83df-a1fa61d0566e",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:cartoon-dragon:original": {
    "draftId": "5acd0099-53a4-44ba-adc7-d283515074f9",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:chinese-dragon:original": {
    "draftId": "e1dd17a6-59fc-4273-a6af-0970aab2b79e",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:crystal-dragon:original": {
    "draftId": "5630650d-943e-43eb-ab54-6c24ac7e0242",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:dragon-head:original": {
    "draftId": "db36a563-e984-4acb-9bbc-f0e9d45086bb",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:dragon:original": {
    "draftId": "e486c482-e0cf-4b10-8728-d917ccd78fc8",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:gargoyle:original": {
    "draftId": "fecd8002-db1e-4cd8-aa4d-785d0f11e1c9",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:griffin:original": {
    "draftId": "a4194ceb-bdfc-4b12-8d90-0d503f4aee43",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:horror-monster:original": {
    "draftId": "3b3d29a1-0423-4eaf-b659-01663f0a2afa",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:hydra:original": {
    "draftId": "933f7b0f-4af3-47db-ba7d-810bb0148a8e",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:kitsune-fox:original": {
    "draftId": "64ffff0c-05de-4b39-8801-045717732036",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:kraken:original": {
    "draftId": "89b63517-6b18-45d1-9747-0d8658874673",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:krampus:rigged": {
    "draftId": "8106b80e-0f1a-40f8-9385-4da359229c5b",
    "state": "applied",
    "result": "Перевірено у грі: Фавн, точна модель, наявні кліпи руху та атаки. CI 48309969186. Візуальна поліровка анімацій окрема."
  },
  "grab3d-creatures:low-poly-dragon-head:original": {
    "draftId": "9ae9ed45-98a2-4050-b521-581625f01243",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:low-poly-dragon:original": {
    "draftId": "3bc23ff1-73b8-4fb1-801c-e85209595d42",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:low-poly-t-rex:original": {
    "draftId": "bf3b8818-b2f6-43ca-8e34-dac338a80dc4",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:low-poly-unicorn:original": {
    "draftId": "8b61ba4d-c02f-4b19-8608-2c6964e8c704",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:mammoth:original": {
    "draftId": "ffed92cf-1f45-4451-b79f-3a743afb6b49",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:mimic-chest:original": {
    "draftId": "734753a6-845b-44f4-bc00-1a16622c9ed2",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:mothman:original": {
    "draftId": "cafa797a-8bf5-4e26-82d0-aeaee3f227be",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:mummy:rigged": {
    "draftId": "d100a954-0bd8-422c-8dd2-fb2c053a261d",
    "state": "applied",
    "result": "Перевірено у грі: Мумія, точна модель, наявні кліпи руху та атаки. CI 48309969186. Візуальна поліровка анімацій окрема."
  },
  "grab3d-creatures:owlbear:original": {
    "draftId": "7cd6924d-c14f-4607-9cf5-ee7b9f4f6685",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "grab3d-creatures:phoenix:original": {
    "draftId": "16644472-ceea-4095-99d3-1c0ae243203c",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:plesiosaur:original": {
    "draftId": "2f484475-4a9d-45bd-a524-93e5880ca233",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:pterodactyl:original": {
    "draftId": "d4155ddf-1f0e-4608-8605-d98a01829462",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:realistic-t-rex:original": {
    "draftId": "a27e2bf5-b9f3-4a2f-8d5a-5465d186c820",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:sabertooth-tiger:original": {
    "draftId": "bf3d1626-4a9d-463c-a324-0415f4706ded",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:slime:original": {
    "draftId": "0c0b33df-d9cc-4b17-8e8e-6da9d9c7d2eb",
    "state": "applied",
    "result": "Добривний слайм: оригінальну CC0-модель інтегровано як окрему істоту з відповідним місцем появи, процедурним рухом, реакцією на удар і відновленням після загибелі. CI 48852168191, job 150229277758: перевірка точної моделі, геометрії, руху та дії пройдена; збірка 1b30dc0 опублікована. Скелета у вихідній моделі немає; статус стосується запитаного додавання, а не повноцінного ригу."
  },
  "grab3d-creatures:spinosaurus:original": {
    "draftId": "03a37191-1fa2-4b38-b430-6c331e31ddfb",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:spirit-stag:original": {
    "draftId": "ce1d14c4-f7ce-4f19-8623-57caebc85f9c",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:stegosaurus:original": {
    "draftId": "559626a4-c62f-4171-b195-6778c2723f3a",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:stone-golem:rigged": {
    "draftId": "5c02c8f5-8a84-4c6a-a2f4-b6e5ab6942af",
    "state": "applied",
    "result": "Перевірено у грі: Кам'яний голем, точна модель, наявні кліпи руху та атаки. CI 48309969186. Візуальна поліровка анімацій окрема."
  },
  "grab3d-creatures:stylized-zombie:rigged": {
    "draftId": "83216510-730c-4a57-8e00-94587487a8b4",
    "state": "applied",
    "result": "Перевірено у грі: Зомбі, точна модель, наявні кліпи руху та атаки. CI 48309969186. Візуальна поліровка анімацій окрема."
  },
  "grab3d-creatures:t-rex:original": {
    "draftId": "f0150115-3a63-4e02-9b56-98ec60c3f1cb",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:triceratops:original": {
    "draftId": "f81c715b-0696-4bcd-8297-521bbda04a68",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:unicorn:original": {
    "draftId": "804d24db-be62-45cc-a1e5-67bb47f62625",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:velociraptor:original": {
    "draftId": "81e8ddcd-1e9b-48b0-a974-e664c676e79a",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:werewolf:rigged": {
    "draftId": "b84bf91e-3c71-4578-8b75-6112dfd5bc9f",
    "state": "applied",
    "result": "Перевірено у грі: Перевертень, точна модель, наявні кліпи руху та атаки. CI 48309969186. Візуальна поліровка анімацій окрема."
  },
  "grab3d-creatures:wyvern:original": {
    "draftId": "8e3a88b0-9c5b-49c1-a66d-ce90d35a9b14",
    "state": "pending",
    "result": ""
  },
  "grab3d-creatures:yeti:rigged": {
    "draftId": "780fa684-3bb4-4e7c-a68c-aba143dc2235",
    "state": "applied",
    "result": "Перевірено у грі: Єті, точна модель, наявні кліпи руху та атаки. CI 48309969186. Візуальна поліровка анімацій окрема."
  },
  "mint-animals:african-lion:model": {
    "draftId": "275525fe-0635-4eba-8933-6da83f6db286",
    "state": "pending",
    "result": ""
  },
  "mint-animals:african-lioness:model": {
    "draftId": "a7b76f39-9082-4d61-8e3f-451d475d26c4",
    "state": "pending",
    "result": ""
  },
  "mint-animals:alpaca:model": {
    "draftId": "c590125a-6efb-4021-b4fe-f68b79fb704e",
    "state": "pending",
    "result": ""
  },
  "mint-animals:american-kestrel:model": {
    "draftId": "dc2377e5-b294-446b-9156-33fc6de1368e",
    "state": "pending",
    "result": ""
  },
  "mint-animals:amur-leopard:model": {
    "draftId": "5365817c-2daa-4c1c-8046-d29760e09b98",
    "state": "pending",
    "result": ""
  },
  "mint-animals:andean-condor:model": {
    "draftId": "43fed245-6c4e-490a-a9c0-768722d57a13",
    "state": "pending",
    "result": ""
  },
  "mint-animals:angora-goat:model": {
    "draftId": "904410bf-1ecf-468c-a451-e84d7fbddb4b",
    "state": "pending",
    "result": ""
  },
  "mint-animals:ankole-watusi-cattle:model": {
    "draftId": "333ecd6d-c9c9-4eb4-8634-3e23ad2006e8",
    "state": "pending",
    "result": ""
  },
  "mint-animals:appaloosa-horse:model": {
    "draftId": "6a83397c-efaf-475b-ac08-75883d1ec0a2",
    "state": "pending",
    "result": ""
  },
  "mint-animals:arabian-horse:model": {
    "draftId": "e60b4f97-abae-4207-8f41-d94cefb320d4",
    "state": "pending",
    "result": ""
  },
  "mint-animals:arctic-fox:model": {
    "draftId": "ef0daa58-8962-466a-af18-ed5a72148ec2",
    "state": "pending",
    "result": ""
  },
  "mint-animals:arctic-wolf:model": {
    "draftId": "fee55071-7940-47f1-89ad-de57bf00fae8",
    "state": "pending",
    "result": ""
  },
  "mint-animals:asian-black-bear:model": {
    "draftId": "f8b45b3f-7f23-4062-9744-15795ebff7c2",
    "state": "pending",
    "result": ""
  },
  "mint-animals:asiatic-lion:model": {
    "draftId": "66e66db0-a8bf-407b-8a56-863038741a55",
    "state": "pending",
    "result": ""
  },
  "mint-animals:axis-deer:model": {
    "draftId": "730a0403-e421-4925-81c8-9709d599d847",
    "state": "pending",
    "result": ""
  },
  "mint-animals:baby-goat-kid:model": {
    "draftId": "df12306e-12ea-409b-99d0-4a7a2c843964",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bald-eagle:model": {
    "draftId": "7cb0d53e-4304-4aac-b17d-56acc47911aa",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bantam-chicken:model": {
    "draftId": "2d98c58a-4731-41f0-8f54-ec0e281922c7",
    "state": "pending",
    "result": ""
  },
  "mint-animals:barn-owl:model": {
    "draftId": "f6638362-20ca-4a7c-a2eb-ae49252e1fc6",
    "state": "pending",
    "result": ""
  },
  "mint-animals:barred-rock-chicken:model": {
    "draftId": "6391294e-9b46-4563-b33e-8081427bbdb2",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bat-eared-fox:model": {
    "draftId": "82463216-78f7-4507-8ca2-91e5f0d3d7fe",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bay-horse:model": {
    "draftId": "6c514600-283d-45cb-ba94-ccfabdf0afbf",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bearded-dragon-lizard:model": {
    "draftId": "14ed14ea-bb56-45a7-a1bb-2aaf5552ce8d",
    "state": "pending",
    "result": ""
  },
  "mint-animals:belted-galloway-cow:model": {
    "draftId": "fdef6e2a-4a14-46ed-9512-1e61d1ed0e62",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bengal-tiger:model": {
    "draftId": "53951f0f-9856-4bf6-81cd-6c1fafaefea5",
    "state": "pending",
    "result": ""
  },
  "mint-animals:berkshire-pig:model": {
    "draftId": "65e3d5a9-2158-4bde-93dd-a712ab1d819a",
    "state": "pending",
    "result": ""
  },
  "mint-animals:billy-goat:model": {
    "draftId": "194126b4-3514-47b9-858a-ed9caa81303c",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-angus-cow:model": {
    "draftId": "140b6f84-fc21-4475-8d48-6802cf81afd2",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-backed-jackal:model": {
    "draftId": "5c255cf3-eb18-4650-b884-37e95b83a22b",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-bear:model": {
    "draftId": "d39df9d3-7c1b-4034-8434-34054c6a38d9",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-goat:model": {
    "draftId": "084f9b28-3083-4235-ac40-e793a22f2c69",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-leopard:model": {
    "draftId": "8c6b42cc-415f-4763-9ee8-17df6b6eebe6",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-pig:model": {
    "draftId": "e7c337d1-cbb7-46f6-a86e-758b882b4a61",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-stallion-horse:model": {
    "draftId": "13fc9087-b095-4007-ab62-964d4c968e5c",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-tailed-deer:model": {
    "draftId": "aff9bec7-486d-4a15-9da5-6943bdbb67a9",
    "state": "pending",
    "result": ""
  },
  "mint-animals:black-wolf:model": {
    "draftId": "ac0be123-bc7a-4f9f-9672-af2d810b061c",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bongo-antelope:model": {
    "draftId": "44b103d5-f6d2-48d4-a71f-90bcba85a971",
    "state": "pending",
    "result": ""
  },
  "mint-animals:brahman-cow:model": {
    "draftId": "c9801076-e179-41ff-bb00-47fe7b75e170",
    "state": "pending",
    "result": ""
  },
  "mint-animals:brown-bear-cub:model": {
    "draftId": "b0abad6d-8b7b-4e90-b102-73db6f66ea4b",
    "state": "pending",
    "result": ""
  },
  "mint-animals:brown-pony:model": {
    "draftId": "2130be0c-3d2c-4c45-85c6-3627bf5fc158",
    "state": "pending",
    "result": ""
  },
  "mint-animals:bull-moose:model": {
    "draftId": "3fa273cb-7955-48b7-867c-f0c9c0b59fc6",
    "state": "pending",
    "result": ""
  },
  "mint-animals:burrowing-owl:model": {
    "draftId": "f5040ac2-2f47-4177-985c-0e86ab1292f6",
    "state": "pending",
    "result": ""
  },
  "mint-animals:caribou:model": {
    "draftId": "9d55e63c-fc93-422c-b69b-3eadd685a522",
    "state": "pending",
    "result": ""
  },
  "mint-animals:chinese-water-deer:model": {
    "draftId": "f95a50e9-496c-4552-8399-3cb850d7487a",
    "state": "pending",
    "result": ""
  },
  "mint-animals:farm-boar:model": {
    "draftId": "9eaf7a9a-03cf-41e9-8099-9714a0889520",
    "state": "pending",
    "result": ""
  },
  "mint-animals:farm-hen:model": {
    "draftId": "11344cd2-bd64-4a38-a8eb-486f52f1fe33",
    "state": "pending",
    "result": ""
  },
  "mint-animals:giant-panda-cub:model": {
    "draftId": "289d7d0d-8c3d-40c6-ac84-96a8065c5624",
    "state": "pending",
    "result": ""
  },
  "mint-animals:giant-panda:model": {
    "draftId": "f201358a-b0d9-45c0-97c3-e1bf69b93a4b",
    "state": "pending",
    "result": ""
  },
  "mint-animals:grizzly-bear:model": {
    "draftId": "ec6dfa89-ff31-4be6-a21f-f23106739052",
    "state": "pending",
    "result": ""
  },
  "mint-animals:hampshire-pig:model": {
    "draftId": "626d3314-8d29-4b77-b165-3fd54a67e6a5",
    "state": "pending",
    "result": ""
  },
  "mint-animals:kunekune-pig:model": {
    "draftId": "8707d265-7e4e-4a86-a0b2-fd4bdec4cf78",
    "state": "pending",
    "result": ""
  },
  "mint-animals:leopard-gecko:model": {
    "draftId": "d94408fa-c3c6-4d8c-8e64-e8ae0f3bc444",
    "state": "pending",
    "result": ""
  },
  "mint-animals:peacock:model": {
    "draftId": "c6b50f4e-9ee7-4de0-aba7-2a64419f5459",
    "state": "pending",
    "result": ""
  },
  "mint-animals:pet-axolotl:model": {
    "draftId": "06b89fef-36ef-46cd-a1f0-547dc5dac9f2",
    "state": "pending",
    "result": ""
  },
  "mint-animals:pet-ball-python-snake:model": {
    "draftId": "04efa42e-5c3e-4ee8-8c20-5293a19139db",
    "state": "pending",
    "result": ""
  },
  "mint-animals:pet-corn-snake:model": {
    "draftId": "b9e0a8ac-12ab-45df-8297-f86c6757f788",
    "state": "pending",
    "result": ""
  },
  "mint-animals:wild-turkey:model": {
    "draftId": "edfe84ab-ada7-4cde-9307-73b8b4533cd6",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:ancient-egyptian-pharaoh:model": {
    "draftId": "afe471ce-8d99-4e55-bccb-0b57316cea37",
    "state": "partial",
    "result": "Точна архівна CC0-модель: Фараон Аменхет. Сонцеград · Собор Сонця · дипломатичний гість. Окремі діалоги, унікальний NPC та роль правителя; без заміни наявних королів. Батьківщина ще не створена, у вихідному GLB немає скелета й анімацій. Очікується CI, анімації та розширення світу. CI 48823863126: підтверджено точне завантаження моделі, геометрію, розташування, діалог та публікацію; анімації відсутні."
  },
  "mint-creatures:ancient-roman-woman:model": {
    "draftId": "b564f4b9-f19a-4a28-96f0-d2eea7fbf85d",
    "state": "partial",
    "result": "Точна архівна CC0-модель Лівії Марцелли: мирний NPC біля Королівського базару Сонцеграда, окремі діалоги про торгівлю та батьківщину. В оригіналі немає скелета й анімацій; стоїть на посту. Очікуються CI та подальший ріг/анімації. CI 48791988487: точне тіло, геометрію та взаємодію перевірено; збірку опубліковано. Анімації відсутні."
  },
  "mint-creatures:armored-demon-lord:model": {
    "draftId": "15c6d5a4-50e3-4d46-a7d2-7564ee310810",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:basilisk-serpent:model": {
    "draftId": "874ec241-cca3-4381-86da-4096e22a2e30",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:bigfoot-sasquatch-creature:model": {
    "draftId": "3798d6ef-d75e-4ef7-b165-2802e33848d7",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:black-dragon:model": {
    "draftId": "739252a6-13f7-436f-9135-01a0826da775",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:blue-ice-dragon:model": {
    "draftId": "db0b7379-a90b-444d-8a21-68516b926753",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:cerberus-three-headed-dog:model": {
    "draftId": "042fca7d-8a0a-4572-9e3b-1cc979fa923b",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:chinese-dragon:model": {
    "draftId": "ccb430a4-7424-4b1c-8b64-10bfdaa0921b",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:crawling-zombie:model": {
    "draftId": "fdc9b9c1-db00-4c44-bd38-e3b5f9e15f2e",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:dark-elf-warrior:model": {
    "draftId": "702e0170-1236-47bf-9856-bf7b9b47bc30",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:dragon-head-bust:model": {
    "draftId": "b2fa456a-b1f1-4079-a833-2f50580cda29",
    "state": "applied",
    "result": "Додано точну статичну GLB CC0 як трофей на стенді у доступній оселі лицаря Дреяра в Сонцеграді; будинок має вхід, окремий інтер’єр, колізії, позначку пошуку на карті. Браузерна перевірка очікується. CI 48591334571, review-runtime 149317738150: будинок знайдено на карті, вхід доступний, справжня модель трофея (1 mesh, висота 2,1 м) на стенді, колізія працює. Опубліковано."
  },
  "mint-creatures:elf-hat:model": {
    "draftId": "a1fd1e2f-53d4-4c64-a7d4-bd3ff0201db0",
    "state": "partial",
    "result": "Купівля та 3D-перегляд точної моделі Ельфійський капелюх підтверджені у CI 48337065069. Екіпірування використовує стандартну геометрію; візуальне кріплення оригіналу ще не адаптовано."
  },
  "mint-creatures:elf-mage-character:model": {
    "draftId": "525ac3ad-03ed-443a-be89-dbc0c10e587c",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:fantasy-dwarf-king:model": {
    "draftId": "559b83a3-7c6e-4383-b12b-cf5f71c5e3c9",
    "state": "partial",
    "result": "Точна архівна CC0-модель: Король гномів Торгрим. Залізний Кряж · гість із другого гномського королівства. Окремі діалоги, унікальний NPC та роль правителя; без заміни наявних королів. Батьківщина ще не створена, у вихідному GLB немає скелета й анімацій. Очікується CI, анімації та розширення світу. CI 48823863126: підтверджено точне завантаження моделі, геометрію, розташування, діалог та публікацію; анімації відсутні."
  },
  "mint-creatures:fantasy-giant-with-club:model": {
    "draftId": "d8ee0862-8d78-4315-bc61-08eee09c63bb",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:female-elf-warrior:model": {
    "draftId": "c8fae8f0-f60f-4f00-aba4-5ae784f2009c",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:female-samurai-warrior:model": {
    "draftId": "acfed8b4-a18f-4cdc-b7f5-658d11f8e301",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:female-sorceress:model": {
    "draftId": "eb6fd3c1-b51c-43ab-994e-143fb330fa3d",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:female-vampire-character:model": {
    "draftId": "7d4d228f-b326-4c82-9464-b0981ef0d7dd",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:female-viking-warrior:model": {
    "draftId": "9374f4d1-2efb-4c09-a99c-df0ed434b15d",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:fire-phoenix-bird:model": {
    "draftId": "e818061e-12e1-4739-900d-0e18bb8cda93",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:flying-dragon:model": {
    "draftId": "f35f84fa-830c-47e8-9808-2c0dc3e552fa",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:forest-troll:model": {
    "draftId": "f9a86786-f1de-4af8-9106-5d8b25918793",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:giant-kaiju-monster:model": {
    "draftId": "dca9f934-a479-42f3-b388-4ae42063244d",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:goblin-shaman:model": {
    "draftId": "6feae1d6-9542-4be7-acca-863eb12d8e6e",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:golden-dragon:model": {
    "draftId": "4057401f-3742-4cd9-9c75-b4147346f6a9",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:green-dragon:model": {
    "draftId": "fc644932-ce7e-46c3-8daf-85bcdab19a35",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:griffin-creature:model": {
    "draftId": "1358b75c-e16b-4a1c-bbe1-71c93d4389bd",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:kraken-sea-monster:model": {
    "draftId": "58ac2e1c-81cc-4dd9-8697-10938b28bf61",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:manticore-creature:model": {
    "draftId": "1bd2cb67-056c-4a7c-9009-adbc1a666ed4",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-archer-character:model": {
    "draftId": "120df7f4-ef24-493f-a75f-8652d9c63461",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-knight-character:model": {
    "draftId": "2a994865-8f92-4e50-b3d5-c6280bdc675c",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-monk-in-brown-robe:model": {
    "draftId": "7b002077-a3b2-4c59-89fc-c2150294d1f7",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-peasant-woman:model": {
    "draftId": "bab6fe58-00c6-483e-96e2-d399ff7c7c02",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-queen-character:model": {
    "draftId": "840cd2ba-4057-4bdb-a052-a1896107dded",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-town-guard:model": {
    "draftId": "23a1cc71-73fb-4398-afa8-a8504eabf79e",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medieval-turkish-warrior:model": {
    "draftId": "79170e69-5dda-4c91-950b-538d1a933890",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:medusa-with-snake-hair:model": {
    "draftId": "39a2bf53-0cc4-4d23-816c-01fcc29c4066",
    "state": "partial",
    "result": "Точна CC0-модель Медузи-Горгони, мешканка власного палацу, окремий діалог про скам’янілого мінотавра. Вихідна модель без скелета, тому рухи та бойовий сценарій ще не реалізовані. Очікується CI."
  },
  "mint-creatures:minotaur-creature:model": {
    "draftId": "cfcf722d-cdf4-41bd-b530-b3641e879ea9",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:mother-pushing-stroller:model": {
    "draftId": "069693b8-75d0-4708-88bb-19a8fe7821c2",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:ogre-creature:model": {
    "draftId": "9b73e6b0-f632-4295-aac2-4fb6c4c4da58",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:old-wizard-with-staff:model": {
    "draftId": "3ddc583f-0e52-47b4-9713-6c3b3748841a",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:pegasus-winged-horse:model": {
    "draftId": "bdd61419-521c-495f-bf18-347f8c1b6f6e",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:realistic-zombie-man:model": {
    "draftId": "bdca0ede-296e-4fbf-85b9-20c3586e41c9",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:red-winged-dragon:model": {
    "draftId": "c6225caa-7933-49c0-a3de-b5c72f7e4330",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:roman-emperor-character:model": {
    "draftId": "08459f5c-9590-4460-8602-a107227d0db8",
    "state": "partial",
    "result": "Точна архівна CC0-модель: Король Марк Валерій. Сонцеград · Гільдія авантюристів · дипломатичний гість. Окремі діалоги, унікальний NPC та роль правителя; без заміни наявних королів. Батьківщина ще не створена, у вихідному GLB немає скелета й анімацій. Очікується CI, анімації та розширення світу. CI 48823863126: підтверджено точне завантаження моделі, геометрію, розташування, діалог та публікацію; анімації відсутні."
  },
  "mint-creatures:skeleton-mage-character:model": {
    "draftId": "76959544-1f72-43c5-8911-3c67d85761c4",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:stone-gargoyle-creature:model": {
    "draftId": "e38043cf-fed4-464e-85fc-6429e482730d",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:three-headed-hydra:model": {
    "draftId": "08f8fa17-7617-41da-8933-5ccfa20059e2",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:vampire-hunter:model": {
    "draftId": "2bcfffad-3d7c-49b1-9df4-233dad9c91bc",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:werewolf-creature:model": {
    "draftId": "ea983d1f-3dbe-4873-9ca9-30256c829bb4",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:white-unicorn:model": {
    "draftId": "ac2eb3ab-1d72-4eed-aceb-537bde3dd812",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:wizard-apprentice-character:model": {
    "draftId": "c3f5fbee-7efd-4e60-84c8-b017f8610286",
    "state": "pending",
    "result": ""
  },
  "mint-creatures:wyvern-creature:model": {
    "draftId": "8775e1df-4b3c-4031-9d61-0eb340aa01dd",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:03a1e9900d6749429be0ccc1a6239541:model": {
    "draftId": "aebafed1-1419-4516-917e-e11e6fe63f81",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:0a20e49ad5774d778567cb5c3f345786:model": {
    "draftId": "6699c094-07f7-42f4-b347-90473365c448",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "sketchfab-curated:1048d2d25f8e4dd2a0a6e04aa4eab618:model": {
    "draftId": "8602cc60-e05a-46c2-8796-be04571673b2",
    "state": "partial",
    "result": "Точна модель Minotaur (Mulberry_Bill, CC BY 4.0) як кам’яна статуя на окремому постаменті в залі скам’янілих нового палацу Медузи-Горгони. Палац має зовнішню споруду, окремий інтер’єр 28×24 м, доступний вхід/вихід, колізії постаменту та пошук на карті. Очікується перевірка CI."
  },
  "sketchfab-curated:20a50af723314c1dac04aad8c929aa1e:model": {
    "draftId": "7c24112d-9ca4-498d-89da-ae6e31f19cf7",
    "state": "hold",
    "result": "Потрібна перевірка джерела та прав. Не додавати автоматично."
  },
  "sketchfab-curated:2b753abc899648a5a16357be8a8db647:model": {
    "draftId": "8f8ad1c3-b46d-440f-b098-e551f7dea11d",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:2caf82bd829f483a8bab5bb8913fd285:model": {
    "draftId": "33b38da8-6c16-4f86-8c72-b0d15e23db77",
    "state": "applied",
    "result": "Яйце квіткового дракона додано як рідкісну реліквію у міняйла Фіри, Пухнасті Пагорби, 280 золота. Оригінальна GLB у 3D-перегляді інвентарю. Не іграшка; вилуплення не реалізовано. CI 48421703582 підтвердив купівлю, реальний GLB-перегляд та публікацію."
  },
  "sketchfab-curated:372d0f9c4da34675b54956d22e1da903:model": {
    "draftId": "46e180a6-c09b-4d84-8be9-cc8125f95188",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:39cbab6fbaf14ccc87444e06695a1a35:model": {
    "draftId": "7f97afd2-1886-4b13-84ca-eec037763244",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:481ca7b5403745708373aa497aa06473:model": {
    "draftId": "6738afce-039f-4200-9b74-577610689ce2",
    "state": "hold",
    "result": "Book of Vile Darkness — назва відомого артефакту D&D. Архів містить CC-BY 4.0 від автора моделі, але права на конкретний дизайн не підтверджено. Потрібна перевірка або незалежна оригінальна модель."
  },
  "sketchfab-curated:4c8be666fe584087bfd51b8c63b9487c:model": {
    "draftId": "4cbf97ac-f4ea-4af0-ae21-52c2acc5bcc0",
    "state": "partial",
    "result": "Купівля та 3D-перегляд точної моделі Залізний меч підтверджені у CI 48337065069. Екіпірування використовує стандартну геометрію; візуальне кріплення оригіналу ще не адаптовано."
  },
  "sketchfab-curated:4fec8a5871284a21a44c202ac97a433b:model": {
    "draftId": "9f93d8f7-9de1-459f-800c-a1b47dc786d5",
    "state": "applied",
    "result": "Перевірено у грі: статуя в сцені, коректний розмір, вільне місце біля будівлі. CI 48309969186."
  },
  "sketchfab-curated:595defc6c81e40ddbca435b78e0ae9f7:model": {
    "draftId": "73debd05-09a1-414d-a3e5-7ec57f760f31",
    "state": "applied",
    "result": "Крагл: точна погоджена архівна модель, мирна істота в локації Покинуті шахти · кам’яне передгір’я; наявні оригінальні анімації, без ретаргетингу людського скелета. CC BY 4.0, автор у титрах. Бойові анімації не наявні, бій не додано. Очікується CI та візуальна перевірка. CI 48650517045: точна модель, native clips, видимість, вільне розташування та взаємодія підтверджені. Пізніший тайм-аут іншого діалогу не стосується цих істот."
  },
  "sketchfab-curated:5ef4210b29434347b9d7e776eb36ff37:model": {
    "draftId": "f16a9d1b-c8cd-440f-ab66-d5e5a3ff5cb5",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:61318162f2ee422eae7a3689595754da:model": {
    "draftId": "f3e6c40a-a522-47f4-ab70-63575cbe3c71",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:63bb209abd70430dad8c2bab5caee9a3:model": {
    "draftId": "cf14a9b8-c97f-45aa-9468-70518f94aa5b",
    "state": "partial",
    "result": "Дві незалежні істоти з одного точного архівного GLB: синя водно-крижана (Skull, Material_83) біля Рибальського Поріччя та вогняна (Skull001, 01_-_Default) у передгір’ї Покинутих шахт. Окремі клоновані сцени, лише власні треки Hover, центроване розташування, авторство CC BY 4.0. Поки мирні; бойові анімації відсутні. Очікується CI та візуальна перевірка. CI 48661176410: завантаження, видимість, розташування та взаємодію перевірено; бойова роль залишається незавершеною."
  },
  "sketchfab-curated:6cdc0bdee2df457ebf9ac06a3a9910b8:model": {
    "draftId": "aaec21e3-518a-4e7f-a41b-d1a6533588d3",
    "state": "applied",
    "result": "Оригінальний фасад збережено; ділянку збільшено до 22×17 м, підведено бруковану доріжку від кільцевої дороги, додано зону натискання видимого фасаду, збережено окремий вхід і вихід. Очікується повторна перевірка CI та користувачем. CI 48791988487 / review-runtime: підтверджено розмір 21,4 × 8,94 × 15,07 м фактичної моделі, підхід, колізії, інтерактивний фасад, окремий вхід та вихід. Збірку опубліковано."
  },
  "sketchfab-curated:6f1e3be806074833a31cf34aa18b4d73:model": {
    "draftId": "b23a6c8d-0be5-4049-b598-44e30ebdf88a",
    "state": "applied",
    "result": "Додано Торговий візок як статичний об’єкт оточення, Місто Шляху · Крамниця Ореста. Оригінальна GLB, масштаб за габаритами, фізична колізія та оновлення навігаційної сітки. CI 48501116043: підтверджено точну модель у сцені, прив'язку до реальної будівлі, вільний вхід і відповідну колізію; опубліковано. Користувач підтвердив наявність."
  },
  "sketchfab-curated:75d19624c0d04b65975e011a04ae77a0:model": {
    "draftId": "0053d85b-927c-4f7b-a8c7-4baa533609f8",
    "state": "applied",
    "result": "Точна архівна модель орхідеї CC BY 4.0 розміщена біля штаб-квартири NFoodia як декор без блокування проходу; автор зазначений у титрах. CI 48661176410 / review-runtime: Підтверджено декор біля NFoodia, вільний вхід та відсутність колізії."
  },
  "sketchfab-curated:7b6000538d9843a69d9b98fb32e4d62b:model": {
    "draftId": "158cfd33-e432-4438-bfe6-118a7ddf92f3",
    "state": "hold",
    "result": "Потрібна перевірка джерела та прав. Не додавати автоматично."
  },
  "sketchfab-curated:7ee71aaf323d426bbbdf28d73d55bbd9:model": {
    "draftId": "96eccce7-a3a5-469c-805f-e2f2e8844603",
    "state": "applied",
    "result": "Дракон-мисливець: точна погоджена архівна модель, мирна істота в локації Лісова Гавань · околиця; наявні оригінальні анімації, без ретаргетингу людського скелета. CC BY 4.0, автор у титрах. Бойові анімації не наявні, бій не додано. Очікується CI та візуальна перевірка. CI 48650517045: точна модель, native clips, видимість, вільне розташування та взаємодія підтверджені. Пізніший тайм-аут іншого діалогу не стосується цих істот."
  },
  "sketchfab-curated:8b1cedc7cb114d3d8b995121cdf89d34:model": {
    "draftId": "8c1e2a76-fa13-4b92-8421-750c2fa642f1",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:92fefac5f4114b9580fce671db6c7080:model": {
    "draftId": "840ea229-1336-4d84-a043-2c27f3b96312",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:942948687b7b45a2a55b6591fa6270d0:model": {
    "draftId": "2669d3af-da8b-42c1-a347-8ef434d35350",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:96340255c7e94659bb97e8736f5907e2:model": {
    "draftId": "bb15673c-466e-46f6-bc9a-ea3eebcce5cf",
    "state": "applied",
    "result": "Маска Хання CC-BY — вісник вторгнення демонів. Браузерний тест підтвердив появу маски та п'ятьох супротивників, попередження, пошук на карті та коректне завершення події. CI 48624250327 / review-runtime; виконано початкову вимогу."
  },
  "sketchfab-curated:9be852ac3f15407f87b11d60cbcedc8e:model": {
    "draftId": "10c1a250-4b3c-496a-b950-86a9675b0040",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:9cdcdaa801a94acdb09ddcebb8bd3719:model": {
    "draftId": "95bc0e3a-3be3-43a5-b904-544fc971d52d",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:a2c034455cde48e685aed60d4abaa8ec:model": {
    "draftId": "fc2b7dce-7a4d-47d3-8763-37ccb4b188cb",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:a8852f113416426bb06e6bba49a525a9:model": {
    "draftId": "0b421390-0ae4-4b79-aba9-90b39ac9194f",
    "state": "applied",
    "result": "Перевірено у грі: купівля, інвентар та 3D-перегляд. CI 48309969186."
  },
  "sketchfab-curated:a8956b4006d54b9998a81aa4c9b1eb23:model": {
    "draftId": "e59670d3-7ab7-4ad7-944a-624738cbffa8",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:ad1288ecf1e54e86a39f487eed4b38f7:model": {
    "draftId": "9523dfee-ad10-47a9-992d-2d20d4ff88c4",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:b3cbec1332294a5f8d90754f8b8f18df:model": {
    "draftId": "c4ac75d4-86ab-470d-a449-1b197f52829d",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:b5de35069fd94e6eaf2309a38e6c6a8e:model": {
    "draftId": "7208101b-5972-4f69-840f-44c25bc3c218",
    "state": "partial",
    "result": "Голем давньої цивілізації: точна архівна модель CC BY 4.0, тимчасово неактивний вартовий без скелета/анімацій. Розташування Руїни мертвих · залишки давньої цивілізації, пошук на карті, огляд і збереження відкриття в профілі. Авторство збережено. Повноцінний бій відкладено до підготовки моделі. Очікується CI та візуальна перевірка. CI 48661176410: завантаження, видимість, розташування та взаємодію перевірено; бойова роль залишається незавершеною."
  },
  "sketchfab-curated:bd15340d839542169b8f4e33045e7d5f:model": {
    "draftId": "4db8b2e9-8739-4c2c-b44f-7a2aca8d8dee",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "sketchfab-curated:bf58703917b24a20bc091e6c1c14565c:model": {
    "draftId": "e0342998-f7e8-40bc-840a-ceee418556fa",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:c1c0acf2f8d94d08a73228bb8be7fe13:model": {
    "draftId": "8b85ca4d-dec5-48b4-b6d8-1b6df293f27d",
    "state": "partial",
    "result": "Кам’яний вартовий: точна архівна модель CC BY 4.0, тимчасово неактивний вартовий без скелета/анімацій. Розташування Покинуті шахти · передгір’я, пошук на карті, огляд і збереження відкриття в профілі. Авторство збережено. Повноцінний бій відкладено до підготовки моделі. Очікується CI та візуальна перевірка. CI 48661176410: завантаження, видимість, розташування та взаємодію перевірено; бойова роль залишається незавершеною."
  },
  "sketchfab-curated:c8ae11fe9aa44455ae1bc93f7744b3df:model": {
    "draftId": "19fc6287-daae-4d97-9aa1-c0d62b231380",
    "state": "hold",
    "result": "Потрібна перевірка джерела та прав. Не додавати автоматично."
  },
  "sketchfab-curated:d3f9aaecb7e94b12bc28256c85a40ce0:model": {
    "draftId": "9247f1a9-3a2b-469e-9f2b-9161d5d46205",
    "state": "applied",
    "result": "Після нового зауваження: архівний GLB має одну суцільну зв’язану сітку (4367 вершин, 7120 трикутників), постамент невіддільний без переробки. У світі показується вже погоджений ригований мінотавр-воїн із кам’яним матеріалом, у статичній позі, на окремому постаменті; оригінал збережено в архіві. Лабіринт наповнено монстрами й скринями. Очікується повторна візуальна перевірка."
  },
  "sketchfab-curated:d94638d6c6ad4119b868567cf8e9fe2b:model": {
    "draftId": "55b42d7f-a94b-4aa0-80ce-0f9d01412030",
    "state": "applied",
    "result": "Перевірено у грі: статуя в сцені, коректний розмір, вільне місце біля будівлі. CI 48309969186."
  },
  "sketchfab-curated:d9666d3f7005478d8fcbb65285ab0191:model": {
    "draftId": "f919f099-1278-460f-ad62-57796b7aca77",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "sketchfab-curated:e590e148d35e4e589c6aca7d5e87ab9e:model": {
    "draftId": "7ec62b9d-bbfd-461d-9bc8-39304d7a5f58",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:e662a834e5fb4b65ad4f8194f8af515b:model": {
    "draftId": "e0639b96-1ae6-4c32-bde3-13c67ed1bb93",
    "state": "applied",
    "result": "Залізничний модуль не потрібен поточному світу: залізниці та відповідного транспорту немає. Вилучено з активного відбору та галереї за дозволом користувача; архів збережено для можливого майбутнього використання."
  },
  "sketchfab-curated:e9eac2b701e646c5a549d72acc399962:model": {
    "draftId": "643196ab-6d13-47db-b8f5-bfb944f5d94f",
    "state": "pending",
    "result": ""
  },
  "sketchfab-curated:ed453cd6b12f4dfa8d4f3dcf68c97cf1:model": {
    "draftId": "013255cb-7c57-4a4d-9f99-a2cc059bc3b4",
    "state": "applied",
    "result": "Додано Орхідея як статичний об’єкт оточення, Місто Шляху · Ательє Миросі. Оригінальна GLB, масштаб за габаритами. CI 48501116043: підтверджено точну модель у сцені, прив'язку до реальної будівлі, вільний вхід і відповідну колізію; опубліковано. Користувач підтвердив наявність."
  },
  "sketchfab-curated:f3ec64abe2684145a328dbb13bf15434:model": {
    "draftId": "9c166563-17ca-4c28-8c08-1d39b30a6e2c",
    "state": "partial",
    "result": "Спартанський шолом додано у продаж коваля Назара, Місто Шляху, 330 золота. Звичайний слот шолома, характеристики та 3D-перегляд оригінальної GLB; точне кріплення геометрії на голову ще не адаптовано. CI 48421703582 підтвердив купівлю, 3D-перегляд і публікацію."
  },
  "sketchfab-curated:f4d777fd41d045fb8692f19f07b998fe:model": {
    "draftId": "895b9cbd-9323-4822-9961-ffd8f4446a3b",
    "state": "hold",
    "result": "Потрібна перевірка джерела та прав. Не додавати автоматично."
  },
  "sketchfab-curated:fcedc57affa34dba9870cefd9668e8fe:model": {
    "draftId": "e24b1b0d-d260-4c24-a65b-3aad6c90bce8",
    "state": "applied",
    "result": "Додано Вантажний візок як статичний об’єкт оточення, Сонцеград · Кузня «Сонячний молот». Оригінальна GLB, масштаб за габаритами, фізична колізія та оновлення навігаційної сітки. CI 48501116043: підтверджено точну модель у сцені, прив'язку до реальної будівлі, вільний вхід і відповідну колізію; опубліковано. Користувач підтвердив наявність."
  },
  "sketchfab-curated:fdb47e3496ef4cf5901313ea76ca23dd:model": {
    "draftId": "681cd2df-deff-4cbe-92df-baaa3c58d182",
    "state": "applied",
    "result": "Модель інтегровано як Мінотавр-воїн III ярусу підземелля. Джерело CC-BY-4.0 з атрибуцією Mads.Stenberg, чотири зв’язки рига виправлено, ігрові анімації ретаргетуються. Очікує перевірки поточної збірки. CI 48791988487: підтверджено модель, кістки, бойові кліпи й появу мінотавра-воїна у грі; збірку опубліковано."
  },
  "sketchfab-curated:ffcfbc6d0a3c479a97b928c47f4b861a:model": {
    "draftId": "f7aec12d-34a8-4306-84bb-b4b87cd4ec06",
    "state": "applied",
    "result": "Вилучено з активної галереї та відбору. Оригінальний архів збережено."
  },
  "sketchfab-selected:animated-goblin:model": {
    "draftId": "eca53773-238e-49b5-b8fb-461ea6f50fc9",
    "state": "pending",
    "result": ""
  },
  "sketchfab-selected:orc-warrior:model": {
    "draftId": "c277cb5c-74a9-4521-978a-f704b368043f",
    "state": "partial",
    "result": "Точна ліцензована модель Orc Warrior, орк-списник Гаррук, південний дозор Пухнастих Пагорбів, власний діалог та пошук на карті. Наявний цикл Take 001 (2 с, рухи спокою без поступального переміщення тазу) використовується як Idle без підміни іншими анімаціями. Модель не ремонтувалась; бій і пересування відкладені. Очікується CI."
  },
  "sketchfab-selected:strong-orc:model": {
    "draftId": "69e71258-654c-4e52-acac-7db511509e5c",
    "state": "hold",
    "result": "Потрібна перевірка джерела та прав. Не додавати автоматично."
  }
};
export const EXCLUDED_MODELS=new Set(["game:bones","game:gen_berserker","game:gen_berserker2","game:nm_anime_girl","game:nm_catboy","game:nm_catfig","game:nm_mx_ch09","grab3d-animals-1:low-poly-bear:original","grab3d-animals-1:low-poly-chicken:original","grab3d-animals-1:low-poly-crab:original","grab3d-animals-1:low-poly-elephant:original","grab3d-animals-1:low-poly-hippo:original","grab3d-animals-1:low-poly-lion:original","grab3d-animals-1:low-poly-parrot:original","grab3d-animals-1:low-poly-rabbit:original","grab3d-animals-1:low-poly-snake:original","grab3d-animals-2:cartoon-cat:original","grab3d-animals-2:low-poly-bird:original","grab3d-animals-2:low-poly-clownfish:original","grab3d-animals-2:low-poly-deer:original","grab3d-animals-2:low-poly-fox:original","grab3d-animals-2:low-poly-horse:original","grab3d-animals-2:low-poly-octopus:original","grab3d-animals-2:low-poly-penguin:original","grab3d-animals-2:low-poly-rhino:original","grab3d-animals-2:low-poly-wolf:original","grab3d-animals-3:cartoon-horse:original","grab3d-animals-3:low-poly-bull:original","grab3d-animals-3:low-poly-cow:original","grab3d-animals-3:low-poly-dolphin:original","grab3d-animals-3:low-poly-great-white-shark:original","grab3d-animals-3:low-poly-humpback-whale:original","grab3d-animals-3:low-poly-panda:original","grab3d-animals-3:low-poly-pig:original","grab3d-animals-3:low-poly-sheep:original","grab3d-characters:goblin:rigged","grab3d-characters:kid-in-snowsuit:rigged","grab3d-creatures:backrooms-entity:rigged","grab3d-creatures:cartoon-dragon:original","grab3d-creatures:dragon-head:original","grab3d-creatures:gargoyle:original","grab3d-creatures:horror-monster:original","grab3d-creatures:low-poly-dragon-head:original","grab3d-creatures:low-poly-dragon:original","grab3d-creatures:low-poly-t-rex:original","grab3d-creatures:low-poly-unicorn:original","grab3d-creatures:mimic-chest:original","grab3d-creatures:owlbear:original","sketchfab-curated:0a20e49ad5774d778567cb5c3f345786:model","sketchfab-curated:bd15340d839542169b8f4e33045e7d5f:model","sketchfab-curated:d9666d3f7005478d8fcbb65285ab0191:model","sketchfab-curated:ffcfbc6d0a3c479a97b928c47f4b861a:model","sketchfab-curated:e662a834e5fb4b65ad4f8194f8af515b:model"]);
export const EXCLUDED_NEW_HERO_BODIES=new Set(["bones","gen_berserker","gen_berserker2","nm_anime_girl","nm_catboy","nm_catfig","nm_mx_ch09"]);
export const REVIEW_RIGHTS_HOLD=new Set(["game:nm_urukhai","sketchfab-curated:20a50af723314c1dac04aad8c929aa1e:model","sketchfab-curated:7b6000538d9843a69d9b98fb32e4d62b:model","sketchfab-curated:c8ae11fe9aa44455ae1bc93f7744b3df:model","sketchfab-curated:f4d777fd41d045fb8692f19f07b998fe:model","sketchfab-selected:strong-orc:model"]);
export function excludedReviewModel(model){return [model.id,...(model.aliases||[])].some(id=>EXCLUDED_MODELS.has(id));}
export function decisionFor(modelId,draftId){const d=REVIEW_DECISIONS[modelId];return d&&d.draftId===draftId?d:null;}
