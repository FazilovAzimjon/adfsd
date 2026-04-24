import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        contact: "Contact",
        about: "About",
        signup: "Sign Up",
        search: "What are you looking for?"
      },
      footer: {
        subscribe: "Subscribe",
        offer: "Get 10% off your first order",
        email: "Enter your email",
        support: "Support",
        account: "Account",
        myAccount: "My Account",
        cart: "Cart",
        wishlist: "Wishlist",
        shop: "Shop",
        quickLink: "Quick Link",
        privacy: "Privacy Policy",
        terms: "Terms Of Use",
        faq: "FAQ",
        social: "Social",
        copyright: "© Copyright Rimel 2022. All right reserved"
      },
      // Иловаи бахши About
      about: {
        home: "Home",
        breadcrumb: "About",
        title: "Our Story",
        p1: "Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an active presence in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 millions customers across the region.",
        p2: "Exclusive has more than 1 Million products to offer, growing at a very fast rate. Exclusive offers a diverse assortment in categories ranging from consumer electronics to household goods, beauty, fashion, sports equipment, and groceries.",
        stats: {
          sellers: "Sellers active our site",
          sales: "Monthly Product Sale",
          customers: "Customer active in our site",
          annual: "Anual gross sale in our site"
        },
        features: {
          delivery: {
            title: "FREE AND FAST DELIVERY",
            desc: "Free delivery for all orders over $140"
          },
          service: {
            title: "24/7 CUSTOMER SERVICE",
            desc: "Friendly 24/7 customer support"
          },
          guarantee: {
            title: "MONEY BACK GUARANTEE",
            desc: "We return money within 30 days"
          }
        }
      },
      home: {
        browseByCategory: "Browse By Category",
        categories: {
          womansFashion: "Woman’s Fashion",
          mensFashion: "Men’s Fashion",
          electronics: "Electronics",
          homeLifestyle: "Home & Lifestyle",
          medicine: "Medicine",
          sportsOutdoor: "Sports & Outdoor",
          babysToys: "Baby’s & Toys",
          groceriesPets: "Groceries & Pets",
          healthBeauty: "Health & Beauty"
        },
        hero: {
          iphone: "iPhone 14 Series",
          discount: "Up to 10% off Voucher",
          shopNow: "Shop Now"
        }
      },
      bestSelling: {
        subtitle: "This Month",
        title: "Best Selling Products",
        viewAll: "View All"
      },
      explore: {
        subtitle: "Our Products",
        title: "Explore Our Products",
        viewAll: "View All Products"
      },
      promo: {
        categories: "Categories",
        title: "Enhance Your Music Experience",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
        buyNow: "Buy Now!"
      },
      featured: {
        subtitle: "Featured",
        title: "New Arrival",
        ps5: {
          title: "PlayStation 5",
          desc: "Black and White version of the PS5 coming out on sale."
        },
        womens: {
          title: "Women's Collections",
          desc: "Featured woman collections that give you another vibe."
        },
        speakers: {
          title: "Speakers",
          desc: "Amazon wireless speakers"
        },
        perfume: {
          title: "Perfume",
          desc: "GUCCI INTENSE OUD EDP"
        },
        shopNow: "Shop Now"
      },
      services: {
        delivery: {
          title: "FREE AND FAST DELIVERY",
          desc: "Free delivery for all orders over $140"
        },
        customerService: {
          title: "24/7 CUSTOMER SERVICE",
          desc: "Friendly 24/7 customer support"
        },
        guarantee: {
          title: "MONEY BACK GUARANTEE",
          desc: "We return money within 30 days"
        }
      },
      flashSales: {
        subtitle: "Today's",
        title: "Flash Sales",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
        addToCart: "Add To Cart",
        viewAll: "View All Products",
        loading: "Loading..."
      },
      auth: {
        loginTitle: "Log in to Exclusive",
        details: "Enter your details below",
        emailOrPhone: "Email or phone number",
        password: "Password",
        register: "Register",
        loginBtn: "Log In",
        forgotPassword: "Forgot Password?"
      },
      signup: {
        title: "Create an account",
        details: "Enter your details below",
        name: "Name",
        phone: "Phone number",
        email: "Email",
        password: "Password",
        confirmPassword: "Confirm Password",
        createBtn: "Create Account",
        loginLink: "Log in"
      },
      contact: {
        breadcrumb: "Home / Contact",
        callToUs: "Call To Us",
        callStatus: "We are available 24/7, 7 days a week.",
        phone: "Phone",
        writeToUs: "Write To US",
        writeStatus: "Fill out our form and we will contact you within 24 hours.",
        emails: "Emails",
        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        phonePlaceholder: "Your Phone",
        messagePlaceholder: "Your Message",
        sendBtn: "Send Message"
      }
    }
  },
  ru: {
    translation: {
      nav: {
        home: "Главная",
        contact: "Контакты",
        about: "О нас",
        signup: "Регистрация",
        search: "Что вы ищете?"
      },
      footer: {
        subscribe: "Подписаться",
        offer: "Скидка 10% на первый заказ",
        email: "Введите ваш email",
        support: "Поддержка",
        account: "Аккаунт",
        myAccount: "Мой аккаунт",
        cart: "Корзина",
        wishlist: "Список желаний",
        shop: "Магазин",
        quickLink: "Ссылки",
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        faq: "FAQ",
        social: "Соцсети",
        copyright: "© Copyright Rimel 2022. Все права защищены"
      },
      // Иловаи бахши About
      about: {
        home: "Главная",
        breadcrumb: "О нас",
        title: "Наша история",
        p1: "Основанный в 2015 году, Exclusive является ведущим онлайн-маркетплейсом в Южной Азии с активным присутствием в Бангладеш. Благодаря широкому спектру маркетинговых, информационных и сервисных решений, Exclusive объединяет 10 500 продавцов и 300 брендов, обслуживая 3 миллиона клиентов по всему региону.",
        p2: "Exclusive предлагает более 1 миллиона товаров и продолжает стремительно расти. Мы предлагаем разнообразный ассортимент в категориях от бытовой электроники до товаров для дома, красоты, моды, спортивного инвентаря и продуктов питания.",
        stats: {
          sellers: "Активных продавцов",
          sales: "Ежемесячные продажи",
          customers: "Активных покупателей",
          annual: "Годовой валовой оборот"
        },
        features: {
          delivery: {
            title: "БЕСПЛАТНАЯ И БЫСТРАЯ ДОСТАВКА",
            desc: "Бесплатная доставка для всех заказов свыше $140"
          },
          service: {
            title: "СЛУЖБА ПОДДЕРЖКИ 24/7",
            desc: "Дружелюбная поддержка клиентов 24/7"
          },
          guarantee: {
            title: "ГАРАНТИЯ ВОЗВРАТА ДЕНЕГ",
            desc: "Мы возвращаем деньги в течение 30 дней"
          }
        }
      },
      home: {
        browseByCategory: "Просмотр по категориям",
        categories: {
          womansFashion: "Женская мода",
          mensFashion: "Мужская мода",
          electronics: "Электроника",
          homeLifestyle: "Дом и образ жизни",
          medicine: "Медицина",
          sportsOutdoor: "Спорт и отдых",
          babysToys: "Малыши и игрушки",
          groceriesPets: "Продукты и животные",
          healthBeauty: "Здоровье и красота"
        },
        hero: {
          iphone: "Серия iPhone 14",
          discount: "Ваучер на скидку до 10%",
          shopNow: "Купить сейчас"
        }
      },
      bestSelling: {
        subtitle: "Этот месяц",
        title: "Бестселлеры",
        viewAll: "Показать все"
      },
      explore: {
        subtitle: "Наши товары",
        title: "Посмотрите наши товары",
        viewAll: "Посмотреть все товары"
      },
      promo: {
        categories: "Категории",
        title: "Улучшите свой музыкальный опыт",
        days: "Дней",
        hours: "Часов",
        minutes: "Минут",
        seconds: "Секунд",
        buyNow: "Купить сейчас!"
      },
      featured: {
        subtitle: "Рекомендуемое",
        title: "Новинки",
        ps5: {
          title: "PlayStation 5",
          desc: "Черно-белая версия PS5 уже в продаже."
        },
        womens: {
          title: "Женские коллекции",
          desc: "Коллекции, которые подарят вам особое настроение."
        },
        speakers: {
          title: "Колонки",
          desc: "Беспроводные колонки Amazon"
        },
        perfume: {
          title: "Парфюмерия",
          desc: "GUCCI INTENSE OUD EDP"
        },
        shopNow: "Купить сейчас"
      },
      services: {
        delivery: {
          title: "БЕСПЛАТНАЯ И БЫСТРАЯ ДОСТАВКА",
          desc: "Бесплатная доставка для всех заказов свыше $140"
        },
        customerService: {
          title: "СЛУЖБА ПОДДЕРЖКИ 24/7",
          desc: "Дружелюбная поддержка клиентов 24/7"
        },
        guarantee: {
          title: "ГАРАНТИЯ ВОЗВРАТА ДЕНЕГ",
          desc: "Мы возвращаем деньги в течение 30 дней"
        }
      },
      flashSales: {
        subtitle: "Сегодня",
        title: "Флеш-распродажа",
        days: "Дней",
        hours: "Часов",
        minutes: "Минут",
        seconds: "Секунд",
        addToCart: "В корзину",
        viewAll: "Посмотреть все товары",
        loading: "Загрузка..."
      },
      auth: {
        loginTitle: "Войти в Exclusive",
        details: "Введите свои данные ниже",
        emailOrPhone: "Email или номер телефона",
        password: "Пароль",
        register: "Регистрация",
        loginBtn: "Войти",
        forgotPassword: "Забыли пароль?"
      },
      signup: {
        title: "Создать аккаунт",
        details: "Введите свои данные ниже",
        name: "Имя",
        phone: "Номер телефона",
        email: "Email",
        password: "Пароль",
        confirmPassword: "Подтвердите пароль",
        createBtn: "Создать аккаунт",
        loginLink: "Войти"
      },
      contact: {
        breadcrumb: "Главная / Контакты",
        callToUs: "Позвоните нам",
        callStatus: "Мы доступны 24/7, без выходных.",
        phone: "Телефон",
        writeToUs: "Напишите нам",
        writeStatus: "Заполните форму, и мы свяжемся с вами в течение 24 часов.",
        emails: "Электронная почта",
        namePlaceholder: "Ваше имя",
        emailPlaceholder: "Ваш Email",
        phonePlaceholder: "Ваш телефон",
        messagePlaceholder: "Ваше сообщение",
        sendBtn: "Отправить сообщение"
      }
    }
  },
  tg: {
    translation: {
      nav: {
        home: "Асосӣ",
        contact: "Тамос",
        about: "Дар бораи мо",
        signup: "Рӯйхатгирӣ",
        search: "Шумо чӣ меҷӯед?"
      },
      footer: {
        subscribe: "Обуна шудан",
        offer: "10% тахфиф барои фармоиши аввал",
        email: "Почтаи худро ворид кунед",
        support: "Дастгирӣ",
        account: "Ҳисоб",
        myAccount: "Ҳисоби ман",
        cart: "Сабад",
        wishlist: "Рӯйхати хоҳишҳо",
        shop: "Мағоза",
        quickLink: "Пайвандҳои зуд",
        privacy: "Сиёсати махфият",
        terms: "Шартҳои истифода",
        faq: "Саволҳои зуд-зуд",
        social: "Шабакаҳои иҷтимоӣ",
        copyright: "© Copyright Rimel 2022. Ҳамаи ҳуқуқҳо ҳифз шудаанд"
      },
      // Иловаи бахши About
      about: {
        home: "Асосӣ",
        breadcrumb: "Дар бораи мо",
        title: "Қиссаи мо",
        p1: "Exclusive соли 2015 таъсис ёфта, бозори пешбари онлайни Осиёи Ҷанубӣ мебошад ва дар Бангладеш фаъолияти густурда дорад. Бо дастгирии доираи васеи қарорҳои маркетингиву технологӣ, Exclusive 10,500 фурӯшанда ва 300 брендро муттаҳид намуда, ба 3 миллион муштарӣ дар минтақа хидмат мерасонад.",
        p2: "Exclusive зиёда аз 1 миллион маҳсулот дорад ва ин шумора бо суръати тез меафзояд. Мо намудҳои гуногуни маҳсулотро пешниҳод менамоем: аз электроника ва лавозимоти рӯзгор то маҳсулоти зебоӣ, муд, таҷҳизоти варзишӣ ва хӯрокворӣ.",
        stats: {
          sellers: "Фурӯшандагони фаъол",
          sales: "Фурӯши моҳонаи маҳсулот",
          customers: "Мизоҷони фаъоли сомона",
          annual: "Фурӯши умумии солона"
        },
        features: {
          delivery: {
            title: "ИНТИҚОЛИ РОЙГОН ВА ТЕЗ",
            desc: "Интиқоли ройгон барои ҳамаи фармоишҳо аз $140 боло"
          },
          service: {
            title: "ХИЗМАТРАСОНИИ МИЗОҶОН 24/7",
            desc: "Дастгирии дӯстонаи мизоҷон 24/7"
          },
          guarantee: {
            title: "КАФОЛАТИ БАРГАРДОНИДАНИ ПУЛ",
            desc: "Мо пулро дар давоми 30 рӯз бармегардонем"
          }
        }
      },
      home: {
        browseByCategory: "Ҷустуҷӯ аз рӯи категория",
        categories: {
          womansFashion: "Муди занона",
          mensFashion: "Муди мардона",
          electronics: "Электроника",
          homeLifestyle: "Хона ва тарзи ҳаёт",
          medicine: "Тиббиёт",
          sportsOutdoor: "Варзиш ва берун аз хона",
          babysToys: "Кӯдакон ва бозичаҳо",
          groceriesPets: "Маҳсулоти хӯрокворӣ ва ҳайвонот",
          healthBeauty: "Тандурустӣ ва зебоӣ"
        },
        hero: {
          iphone: "Силсилаи iPhone 14",
          discount: "То 10% тахфиф бо ваучер",
          shopNow: "Ҳозир харед"
        }
      },
      bestSelling: {
        subtitle: "Ин моҳ",
        title: "Маҳсулоти серфурӯш",
        viewAll: "Ҳамаашро дидан"
      },
      explore: {
        subtitle: "Маҳсулоти мо",
        title: "Маҳсулоти моро бинед",
        viewAll: "Дидани ҳамаи маҳсулот"
      },
      promo: {
        categories: "Категорияҳо",
        title: "Таҷрибаи мусиқии худро такмил диҳед",
        days: "Рӯз",
        hours: "Соат",
        minutes: "Дақиқа",
        seconds: "Сония",
        buyNow: "Ҳозир харед!"
      },
      featured: {
        subtitle: "Тавсияҳо",
        title: "Навмаҳсулот",
        ps5: {
          title: "PlayStation 5",
          desc: "Нусхаи сиёҳу сафеди PS5 аллакай дар фурӯш аст."
        },
        womens: {
          title: "Маҷмӯаҳои занона",
          desc: "Маҷмӯаҳои занонае, ки ба шумо услуби нав мебахшанд."
        },
        speakers: {
          title: "Карнайҳо",
          desc: "Карнайҳои бесими Amazon"
        },
        perfume: {
          title: "Атриёт",
          desc: "GUCCI INTENSE OUD EDP"
        },
        shopNow: "Ҳозир харед"
      },
      services: {
        delivery: {
          title: "ИНТИҚОЛИ РОЙГОН ВА ТЕЗ",
          desc: "Интиқоли ройгон барои ҳамаи фармоишҳо аз $140 боло"
        },
        customerService: {
          title: "ХИЗМАТРАСОНИИ МИЗОҶОН 24/7",
          desc: "Дастгирии дӯстонаи мизоҷон 24/7"
        },
        guarantee: {
          title: "КАФОЛАТИ БАРГАРДОНИДАНИ ПУЛ",
          desc: "Мо пулро дар давоми 30 рӯз бармегардонем"
        }
      },
      flashSales: {
        subtitle: "Имрӯз",
        title: "Фурӯши фаврӣ",
        days: "Рӯз",
        hours: "Соат",
        minutes: "Дақиқа",
        seconds: "Сония",
        addToCart: "Ба сабад",
        viewAll: "Ҳамаи маҳсулот",
        loading: "Боргирӣ..."
      },
      auth: {
        loginTitle: "Ворид шудан ба Exclusive",
        details: "Маълумоти худро дар зер ворид кунед",
        emailOrPhone: "Email ё рақами телефон",
        password: "Рамз",
        register: "Рӯйхатгирӣ",
        loginBtn: "Ворид шудан",
        forgotPassword: "Рамзро фаромӯш кардед?"
      },
      signup: {
        title: "Эҷоди ҳисоб",
        details: "Маълумоти худро дар зер ворид кунед",
        name: "Ном",
        phone: "Рақами телефон",
        email: "Email",
        password: "Рамз",
        confirmPassword: "Тасдиқи рамз",
        createBtn: "Эҷоди ҳисоб",
        loginLink: "Ворид шудан"
      },
      contact: {
        breadcrumb: "Асосӣ / Тамос",
        callToUs: "Ба мо занг занед",
        callStatus: "Мо 24/7, 7 рӯзи ҳафта дастрас ҳастем.",
        phone: "Телефон",
        writeToUs: "Ба мо нависед",
        writeStatus: "Шаклро пур кунед ва мо дар давоми 24 соат бо шумо тамос мегирем.",
        emails: "Почтаи электронӣ",
        namePlaceholder: "Номи шумо",
        emailPlaceholder: "Email-и шумо",
        phonePlaceholder: "Телефони шумо",
        messagePlaceholder: "Паёми шумо",
        sendBtn: "Фиристодани паём"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "ru",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;