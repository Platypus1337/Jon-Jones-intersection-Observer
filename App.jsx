// Сбоку висит виджет-оглавление со списком всех глав. Вам нужно подсвечивать тот пункт оглавления,
// главу которого пользователь читает в данный момент, и плавно менять подсветку при скролле.
// Страница разделена на две колонки (можно через CSS Flexbox):
// Левая колонка (Фиксированная сайдбар-панель): Меню-оглавление со списком ссылок или кнопок
// (например: «Введение», «Установка», «Основные концепции», «Заключение»).
// Правая колонка (Скроллируемый контент): Длинный текст статьи, разбитый на соответствующие разделы
// (теги <section> или <div>), каждый из которых имеет свой уникальный id.
// Высота каждого раздела должна быть большой (например, min-height: 80vh), чтобы страница хорошо скроллилась.
// Создайте один IntersectionObserver, который следит за всеми разделами статьи.
// Настройте rootMargin так, чтобы обсервер фиксировал элемент, когда тот пересекает верхнюю часть экрана
// (например, там, где у сайтов обычно находится шапка/хедер). Для этого хорошо подойдет rootMargin: "-20% 0px -60% 0px"
// В левой панели для каждого пункта меню проверяйте, совпадает ли его id со стейтом activeId.
// Если пункт активен — меняйте его inline-стиль (например, делайте текст жирным, красьте в яркий цвет или добавляйте цветную рамку:
// color: activeId === item.id ? "#00ff88" : "#888").
// Обсервер при скролле может выдавать несколько пересекающихся элементов одновременно.
// Вам нужно научить код подсвечивать только один, самый верхний и актуальный раздел, чтобы подсветка в меню не прыгала хаотично.

import { useEffect, useRef, useState } from "react";

const App = () => {
  const [activeId, setActiveId] = useState("1");
  const sectRef = useRef([]);
  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    sectRef.current.forEach((sect) => {
      if (sect) sectionObserver.observe(sect);
    });
    return () => {
      sectRef.current.forEach((sect) => {
        if (sect) sectionObserver.unobserve(sect);
      });
    };
  }, []);

  return (
    <>
      <style>
        {`
         .main {
          background-color: red;
          color: #fff;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start
        }
        .left-sidebar {
          background-color: yellow;
          color: #fff;
          width: 250px;
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 20px;
          padding: 20px;
          border-radius: 8px;
        }
          .right-scroll-content {
          background-color: blue;
          color: #fff;
          width: 500px

          }
          .sectionito {
          min-height: 80vh;
          color: black;
          padding: 25px;
          gap: 25px
          }
          .noname {
          color: #888;
          text-decoration: none;
          font-size: 18px;
          transition: all 0.3s ease;
         }
        `}
      </style>
      <div className="main">
        <div className="left-sidebar">
          <a
            href="#1"
            className="noname"
            style={{
              color: activeId === "1" ? "#00ff88" : "#888",
              fontWeight: activeId === "1" ? "bold" : "",
            }}
          >
            Введение
          </a>
          <a
            href="#2"
            className="noname"
            style={{
              color: activeId === "2" ? "#00ff88" : "#888",
              fontWeight: activeId === "2" ? "bold" : "",
            }}
          >
            Установка
          </a>
          <a
            href="#3"
            className="noname"
            style={{
              color: activeId === "3" ? "#00ff88" : "#888",
              fontWeight: activeId === "3" ? "bold" : "",
            }}
          >
            Основные концепции
          </a>
          <a
            href="#4"
            className="noname"
            style={{
              color: activeId === "4" ? "#00ff88" : "#888",
              fontWeight: activeId === "4" ? "bold" : "",
            }}
          >
            Нюансы
          </a>
          <a
            href="#5"
            className="noname"
            style={{
              color: activeId === "5" ? "#00ff88" : "#888",
              fontWeight: activeId === "5" ? "bold" : "",
            }}
          >
            Заключение
          </a>
        </div>
        <div className="right-scroll-content">
          <section
            className="sectionito"
            id="1"
            ref={(el) => (sectRef.current[0] = el)}
          >
            Джонатан Джонс родился 19 июля 1987 года в городе Рочестер, штат
            Нью-Йорк, США. Вырос в городе Эндикотт, штат Нью-Йорк.
          </section>
          <section
            className="sectionito"
            id="2"
            ref={(el) => (sectRef.current[1] = el)}
          >
            Джонс дебютировал в профессиональном MMA в апреле 2008 года. Он
            одержал 6 побед в течение трёх месяцев, не получив ни одного
            поражения.
          </section>
          <section
            className="sectionito"
            id="3"
            ref={(el) => (sectRef.current[2] = el)}
          >
            Дебютный бой Джонса в UFC состоялся 9 августа 2008 года. Он вышел
            против Андре Гусмао, мастера капоэйры, на UFC 87.
          </section>
          <section
            className="sectionito"
            id="4"
            ref={(el) => (sectRef.current[3] = el)}
          >
            {" "}
            ноября 2015 года официально восстановлен в качестве бойца UFC и
            добавлен в рейтинг pound-for-pound. Джонс не раз заявлял о том, что
            Дэйна Уайт предлагал ему провести бой, но он отказался из-за того,
            что имел «большие неприятности»
          </section>
          <section
            className="sectionito"
            id="5"
            ref={(el) => (sectRef.current[4] = el)}
          >
            В августе 2020 года Джонс официально отказался от титула чемпиона в
            полутяжёлом весе и заявил о своём желании подняться в тяжёлый
            дивизион и бороться за титул чемпиона UFC в тяжёлом весе[17].
          </section>
        </div>
      </div>
    </>
  );
};
export default App;
