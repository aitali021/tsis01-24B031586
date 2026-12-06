---
id: 1
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: planning
---
## Prompt summary

I gave the AI the three course files (Lesson 14 TSIS 01 slides, the Submission Guide, the course template zip) and screenshots of the MS Forms submission form, and asked it to read the whole assignment first and to ask me questions about myself before building anything.

## Exact prompt

Attached files: `tsis01-template 1.zip`, `TSIS #01 Submission Guide 1.pdf`, `Lesson 14 - Software Engineering - TSIS 01.pdf`, three screenshots of the MS Form (fields 1–9).

```
You must complete the form provided via the MS Forms link. This is MANDATORY.
Failure to do so will result in a score of 0.
All assignments are graded exclusively based on this form.
First, complete the assignment as described in "Lesson 14 - Software Engineering - TSIS 01.pdf," then format it according to the "TSIS #01 Submission Guide.pdf" for submission and grading.
Read the instructions in the file "TSIS #01 Submission Guide.pdf 1" carefully.

осы тапсырмаеы толық лқып ал алдымен сосын орындау керек, орындап жатқанда қандай да бір сұрақтар болса жаз жауап беремін өзім жайлы
```

## Complete response

(The AI first read both PDFs and listed the template files, then answered in Kazakh.)

> Тапсырманы толық оқып шықтым (Lesson 14, Submission Guide және шаблон). Қысқаша не керек екенін айтайын, сосын сұрақтарым.
>
> **Не тапсыру керек:**
> - Үш тілдегі (қазақ, орыс, ағылшын) жеке сайт. Ол InfinityFree хостингінде HTTPS арқылы ашылуы керек. Мазмұны: KBTU, мамандығың, бұрынғы мектебің, оқыған пәндерің, хоббилерің, жетістіктерің, жобаларың, жоспарларың, байланыс және құпиялық туралы қысқа мәлімдеме.
> - Сайтта автоматты тексеруге арналған белгілер болуы шарт: `data-testid="lang-kk/ru/en"` және `data-section="intro/education/..."`. 375px экранда көлденең скролл болмауы керек.
> - Public GitHub репозиторийі `tsis01-<StudentID>`. Онда шаблондағы барлық құжат болады: docs/01–08, requirements.csv (8 FR, 6 NFR, 6 US+AC), tests.csv (12+ тест), диаграммалар, ai/exchange-01…06. Бұған қоса submission/ ішінде 5 файл: Report.pdf, AI_Evidence.pdf, Demo.txt, Source.txt, presentation.pptx.
> - `v1.0` тегі, оның 40 таңбалы SHA-сы MS Forms-қа жазылады.
>
> ⚠️ **Дедлайн бүгін, 23:59.** Қазір 20:36, яғни шамамен 3 сағат 20 минут қалды. Сондықтан тез жүруіміз керек.
>
> **Сенің өзің істейтін нәрселер** (мен істей алмаймын немесе ережеге қайшы):
> 1. InfinityFree-де аккаунт пен субдомен ашу. Тіркелу мен құпия сөз сенде.
> 2. GitHub-та public репо ашу. Компьютерде `gh` жоқ, сондықтан push үшін саған GitHub логині керек болады.
> 3. Кем дегенде бір адаммен (досың, туысың) сайтты нақты тексеру. Ереже бойынша тек шын болған тесттерді жазуға болады.
> 4. MS Forms-ты толтырып жіберу.
>
> **Сұрақтар (өзің туралы):**
> 1. Student ID, толық аты-жөнің (сайтта қалай жазылсын: латынша ма, кириллица ма?), тобың: `Tue 13-16`, `Tue 16-19` әлде `Thu 14-17`?
> 2. KBTU-дағы факультетің мен мамандығың, қай курстасың?
> 3. Бұрынғы мектебің (атауы, қаласы) және оны бітірген жылың.
> 4. Аяқталған пәндерің (3–6 пән) және әрқайсысынан не үйрендің. Бағаларды жазбаймыз.
> 5. Хоббилерің, жетістіктерің (олимпиада, сертификат, т.б.), сабақтан тыс істерің (клуб, волонтерлік, спорт).
> 6. Жобаларың: GitHub-тағы немесе басқа жобалар, сілтемесімен.
> 7. Болашақ жоспарларың: оқу және мансап.
> 8. Байланыс: сайтқа қай email және қандай кәсіби сілтемелер (GitHub, LinkedIn, Telegram) қоямыз? Телефон мен мекенжай қойылмайды.
> 9. Сайтқа өз фотоңды қоясың ба? Қойсаң, файл қай жерде тұр?
> 10. Дизайн бойынша қалауың бар ма (түс, стиль)? Болмаса, Karpathy сияқты таза, минималды стильмен өзім жасаймын.
> 11. Vibe-coding платформасы ретінде осы сессияны (Claude) көрсетеміз. Бұл келісімді ме? AI exchange-тер нақты болуы керек болғандықтан, осы чаттағы промпттарды exchange ретінде сақтаймын.
> 12. Мұғаліммен checkpoint-тер нақты өтті ме? Өтсе, қашан және қандай пікір айтты? Өтпесе, «өтпеді» деп шынын жазамыз.
>
> Жауап бергенде қысқаша жаза бер, бәрін өзім реттеймін. Жауабыңды күтіп отырып, шаблон құрылымын, сайт қаңқасын және құжаттарды дайындай бастаймын.

## Output used

- The checklist of deliverables and the list of things I must do myself (InfinityFree account, GitHub repository, a real tester, the form).
- The 12 questions became my content brief (my answers are exchange 02).

## Problems found

- The AI first tried a PDF-to-text tool that is not installed and then read the PDFs directly – no effect on the result.
- It correctly refused to invent tests or checkpoints and asked me for real data instead.

## Changes made

None to code; this exchange produced the plan and the questions only.

## Verification sources

- Compared the AI's summary with the Submission Guide (repository structure, file formats, website rules for automated checks) and the Lesson 14 slides (tasks T1–T8, required content). All points matched.
