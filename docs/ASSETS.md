# Реєстр кандидатів на ресурси

Перевірено 29.11.2026. **Кандидат не означає завантажений і прийнятий ігровий ресурс.**
Усі архіви перед інтеграцією мають пройти перевірку тексту ліцензії, структури,
скелетів, матеріалів, LOD і походження. Покупок не здійснювали.

| Ресурс і точне джерело | Ліцензія в джерелі | Призначення та стан |
|---|---|---|
| [Lowpoly PBR Knight Armour — soidev](https://sketchfab.com/3d-models/lowpoly-pbr-knight-armour-7e8485a272784e6cb3b5bda68ff319fa) | CC BY 4.0 | Основний кандидат броні. API й авторське прев’ю перевірено; початковий архів ще не імпортовано. Опис: 39 455 трикутників; API показує 118 365 для сцени. Геометрію окремого варіанта звірити в Blender |
| [The Forgotten Knight — dark_igorek](https://sketchfab.com/3d-models/the-forgotten-knight-d14eb14d83bd4e7ba7cbe443d76a10fd) | CC BY 4.0 | Запасний кандидат/матеріальний орієнтир. 223 719 трикутників за API, 0 кліпів; rig заявлений автором, не перевірений у файлі |
| [Skeleton animated — danielmclogan](https://sketchfab.com/3d-models/skeleton-animated-9210377c7a514cf6b48a31b9d3991ff3) | CC BY 4.0 | Основа ворога: 6 821 трикутник, 1 кліп у API. Прев’ю переглянуто; не готовий комплект бойових анімацій |
| [Universal Animation Library — Quaternius](https://quaternius.com/packs/universalanimationlibrary.html) | CC0 | Ретаргетинг рухів і бою. Є безкоштовна Standard і платні варіанти; склад конкретного архіву потрібно перевірити. Згадка 120+ стосується бібліотеки загалом |
| [Forest Floor — Poly Haven](https://polyhaven.com/a/forest_floor) | CC0 | PBR-ґрунт із листям; сторінку та доступні карти перевірено, карти не імпортовані |
| [Mossy Rock — Poly Haven](https://polyhaven.com/a/mossy_rock) | CC0 | Матеріал каміння, PBR-карти; перевірено сторінку |
| [Rock Face 01 — Poly Haven](https://polyhaven.com/a/rock_face_01) | CC0 | Справжня модель скель; сторінка вказує 20K трикутників. Перевірити LOD та collision proxy |
| [Fir Tree 01 — Poly Haven](https://polyhaven.com/a/fir_tree_01) | CC0 | Хвойна рослинність; потрібні відбір LOD, alpha-test листя та контроль overdraw |
| [Tree Small 02 — Poly Haven](https://polyhaven.com/a/tree_small_02) | CC0 | Невеликі дерева для заповнення краю стежки; потрібна оптимізація |
| [Tree Stump 01 — Poly Haven](https://polyhaven.com/a/tree_stump_01) | CC0 | Пні й коріння біля проходів; перевірити масштаб і колізію |
| [Autumn Forest 01 — Poly Haven](https://polyhaven.com/a/autumn_forest_01) | CC0 | HDRI для освітлення/відбиттів; не замінює 3D-ліс |
| [Impact Sounds — Kenney](https://kenney.nl/assets/impact-sounds) | CC0 | Звуки матеріалів, ударів, кроків; сторінка вказує 130 файлів. Потрібне прослуховування й відбір |

Poly Haven прямо дозволяє комерційне використання та повторне поширення своїх
ресурсів за [CC0](https://polyhaven.com/license). Для CC BY потрібно зберігати
автора, назву, джерело, посилання на ліцензію та опис змін. На кожну модель
діють її власні умови; статус безкоштовного завантаження не замінює ліцензію.

## Що вже включено в цю гілку

Три незмінені авторські прев’ю в `docs/media/` для оцінки кандидатів:

| Файл | Автор / модель | Ліцензія | Зміни |
|---|---|---|---|
| `knight-armour-soidev.jpg` | soidev / Lowpoly PBR Knight Armour | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Немає; локальне перейменування |
| `forgotten-knight-dark-igorek.jpg` | dark_igorek / The Forgotten Knight | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Немає; локальне перейменування |
| `skeleton-danielmclogan.jpg` | danielmclogan / Skeleton animated | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Немає; локальне перейменування |

Посилання на оригінальні роботи — у таблиці вище. Технічні параметри персонажів
та джерела прев’ю збережені у [машинному реєстрі](../research/asset-candidates.json).

Окремий CesiumMan використано лише в діагностиці імпорту й анімації. Джерело,
CC BY 4.0, повідомлення про знак Cesium і SHA-256 вказані в
[README перевірок](../research/spikes/README.md). Файл моделі завантажується
відтворюваним скриптом; він не є персонажем FANTES.

## Відхилені / обмежені ресурси

- Templar Knight / everlasting17th: ліцензія придатна, але переглянуте прев’ю
  не відповідає бажаній деталізації головного героя.
- Skeleton Elite / Monhoo: у переглянутому прев’ю стилізовані пропорції та
  матеріали, що не узгоджуються з референсами.
- Автоматично згенерований Knight with Cape / HI3D: автор прямо описує
  неправильні ваги плаща й меча. Не підходить як готовий герой.
- Моделі з відомих чужих ігор або набори з обмеженням конкретного рушія не
  приймаються без окремих прав. Доступність файлу не доводить ці права.

Жодного персонажа ще не схвалено як остаточний. Безкоштовні кандидати дають
основу для художньої перевірки, але не гарантують відтворення зображень власника.
