import type { Course } from '../types'

export const courses: Course[] = [
  {
    id: 'course-1-1',
    title: 'Что такое деньги',
    description: 'Узнай зачем нужны деньги, как они работают и откуда берутся',
    emoji: '💰',
    color: '#58CC02',
    lessons: [
      {
        id: 'lesson-1-1-1',
        title: 'Зачем нужны деньги',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            type: 'single-choice',
            text: 'Почему бартер неудобен?',
            explanation: 'Это называется "двойное совпадение потребностей" — основная проблема бартера. Деньги решили её навсегда.',
            answers: [
              { id: 'a', text: 'Люди не любят торговаться', isCorrect: false },
              { id: 'b', text: 'Нужно найти человека, которому нужно именно то, что есть у тебя', isCorrect: true },
              { id: 'c', text: 'Товары быстро портятся', isCorrect: false },
              { id: 'd', text: 'Это запрещено законом', isCorrect: false },
            ],
          },
          {
            id: 'q2',
            type: 'true-false',
            text: 'Современные деньги имеют ценность сами по себе, потому что сделаны из золота.',
            explanation: 'Современные деньги — бумага и цифры. Их ценность в том, что все договорились их принимать. Это называется фиатные деньги.',
            answers: [
              { id: 'true', text: 'Верно', isCorrect: false },
              { id: 'false', text: 'Неверно', isCorrect: true },
            ],
          },
          {
            id: 'q3',
            type: 'fill-blank',
            text: 'Деньги — это универсальный посредник ___, который принимают все.',
            explanation: 'Деньги упрощают обмен между людьми, убирая необходимость бартера.',
            answers: [
              { id: 'a', text: 'долга', isCorrect: false },
              { id: 'b', text: 'обмена', isCorrect: true },
              { id: 'c', text: 'накопления', isCorrect: false },
              { id: 'd', text: 'инфляции', isCorrect: false },
            ],
          },
          {
            id: 'q4',
            type: 'scenario',
            text: 'Алия печёт торты. Ей нужен интернет. Провайдер хочет деньги, а не торты. Что это за проблема?',
            explanation: 'Провайдеру нужны деньги, Алие — интернет. Взаимного совпадения нет. Деньги решают это мгновенно.',
            answers: [
              { id: 'a', text: 'Алия плохо печёт торты', isCorrect: false },
              { id: 'b', text: 'Провайдер жадный', isCorrect: false },
              { id: 'c', text: 'Двойное совпадение потребностей не выполнено', isCorrect: true },
              { id: 'd', text: 'Нет проблемы — можно просто поменять', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'lesson-1-1-2',
        title: 'Три функции денег',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            type: 'single-choice',
            text: 'Ты сравниваешь цены на телефоны в магазине. Какую функцию денег ты используешь?',
            explanation: 'Мера стоимости позволяет сравнивать разные товары по единой шкале — цене в деньгах.',
            answers: [
              { id: 'a', text: 'Средство обмена', isCorrect: false },
              { id: 'b', text: 'Мера стоимости', isCorrect: true },
              { id: 'c', text: 'Средство накопления', isCorrect: false },
              { id: 'd', text: 'Средство платежа', isCorrect: false },
            ],
          },
          {
            id: 'q2',
            type: 'single-choice',
            text: 'В Зимбабве в 2008 году цены удваивались каждые сутки. Какую функцию деньги потеряли в первую очередь?',
            explanation: 'Когда деньги обесцениваются так быстро — их невозможно откладывать. Люди тратили зарплату в тот же день.',
            answers: [
              { id: 'a', text: 'Средство обмена', isCorrect: false },
              { id: 'b', text: 'Средство накопления', isCorrect: true },
              { id: 'c', text: 'Мера стоимости', isCorrect: false },
              { id: 'd', text: 'Все три сразу', isCorrect: false },
            ],
          },
          {
            id: 'q3',
            type: 'true-false',
            text: 'Золото — хорошее средство накопления, потому что его нельзя напечатать.',
            explanation: 'Да. Именно поэтому золото тысячи лет было деньгами — его количество ограничено природой.',
            answers: [
              { id: 'true', text: 'Верно', isCorrect: true },
              { id: 'false', text: 'Неверно', isCorrect: false },
            ],
          },
          {
            id: 'q4',
            type: 'scenario',
            text: 'Ты продал ноутбук за 150 000 тенге и убрал под матрас на год. Через год купил на них меньше, чем планировал. Что произошло?',
            explanation: 'Инфляция "съедает" покупательную способность денег. Деньги под матрасом теряют ценность каждый год.',
            answers: [
              { id: 'a', text: 'Тебя обокрали', isCorrect: false },
              { id: 'b', text: 'Инфляция снизила покупательную способность денег', isCorrect: true },
              { id: 'c', text: 'Цены упали', isCorrect: false },
              { id: 'd', text: 'Ты неправильно считал', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'lesson-1-1-3',
        title: 'Откуда берутся деньги',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            type: 'single-choice',
            text: 'Кто в стране решает сколько денег в экономике?',
            explanation: 'Центральный банк контролирует денежную массу через процентные ставки и другие инструменты.',
            answers: [
              { id: 'a', text: 'Президент', isCorrect: false },
              { id: 'b', text: 'Министерство финансов', isCorrect: false },
              { id: 'c', text: 'Центральный банк', isCorrect: true },
              { id: 'd', text: 'Крупнейшие коммерческие банки', isCorrect: false },
            ],
          },
          {
            id: 'q2',
            type: 'true-false',
            text: 'Когда банк выдаёт тебе кредит — он отдаёт деньги других вкладчиков.',
            explanation: 'Банки создают новые деньги в момент выдачи кредита. Это называется кредитная эмиссия — одно из самых удивительных открытий в экономике.',
            answers: [
              { id: 'true', text: 'Верно', isCorrect: false },
              { id: 'false', text: 'Неверно', isCorrect: true },
            ],
          },
          {
            id: 'q3',
            type: 'single-choice',
            text: 'Правительство напечатало много денег чтобы заплатить долги. Что скорее всего произойдёт?',
            explanation: 'Больше денег при том же количестве товаров — цены растут. Именно так работает инфляция.',
            answers: [
              { id: 'a', text: 'Все станут богаче', isCorrect: false },
              { id: 'b', text: 'Цены вырастут, деньги обесценятся', isCorrect: true },
              { id: 'c', text: 'Ничего не изменится', isCorrect: false },
              { id: 'd', text: 'Экономика замедлится из-за дефляции', isCorrect: false },
            ],
          },
          {
            id: 'q4',
            type: 'scenario',
            text: 'В январе буханка хлеба стоила 200 тенге. В декабре та же буханка стоит 240 тенге. На сколько процентов выросла цена?',
            explanation: '(240 - 200) / 200 × 100 = 20%. Это и есть инфляция — рост цен на товары и услуги.',
            answers: [
              { id: 'a', text: '10%', isCorrect: false },
              { id: 'b', text: '20%', isCorrect: true },
              { id: 'c', text: '40%', isCorrect: false },
              { id: 'd', text: '24%', isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'course-1-2',
    title: 'Личный бюджет',
    description: 'Научись считать доходы и расходы, найди утечки денег',
    emoji: '📊',
    color: '#1CB0F6',
    lessons: [],
  },
  {
    id: 'course-1-3',
    title: 'Подушка безопасности',
    description: 'Зачем нужна и как её создать с любым доходом',
    emoji: '🛡️',
    color: '#FF9600',
    lessons: [],
  },
]
