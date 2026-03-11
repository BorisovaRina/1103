function runAllTasks() {
    console.clear();
    console.log('='.repeat(60));
    console.log('  ТЕМА 9: СТРЕЛОЧНЫЕ ФУНКЦИИ (Задачи 301-350)');
    console.log('='.repeat(60) + '\n');

    // 301. Что такое стрелочная функция?
    console.log("301. Краткий синтаксис: (a, b) => a + b");
    const add301 = (a, b) => a + b;
    console.log("     add(2, 3):", add301(2, 3));

    // 302. Чем отличается стрелочная функция от обычной?
    console.log("302. Нет своего this, arguments, не может быть конструктором");

    // 303. Что такое return в стрелочной функции? implicit return?
    console.log("303. Если без {}, выражение возвращается автоматически");
    const square303 = x => x * x;
    console.log("     square(5):", square303(5));

    // 304. Когда нужен implicit return?
    console.log("304. Когда тело - одно выражение");

    // 305. Напиши double через стрелочную функцию
    const double305 = x => x * 2;
    console.log("305. double(7):", double305(7));

    // 306. Перепиши const greet = function(name) { return `Hi ${name}`; }
    const greet306 = name => `Hi ${name}`;
    console.log("306. greet('Alice'):", greet306('Alice'));

    // 307. Перепиши [1,2,3].map(...) через стрелку
    const arr307 = [1, 2, 3].map(x => x * 2);
    console.log("307. map:", arr307);

    // 308. Перепиши [1,2,3,4,5].filter(...) (чётные)
    const arr308 = [1, 2, 3, 4, 5].filter(x => x % 2 === 0);
    console.log("308. filter:", arr308);

    // 309. Перепиши [1,2,3,4,5].reduce(...) (сумма)
    const sum309 = [1, 2, 3, 4, 5].reduce((acc, x) => acc + x, 0);
    console.log("309. reduce:", sum309);

    // 310. Можно ли писать стрелки без скобок?
    console.log("310. Да, если один параметр: x => x * 2");

    // 311. Чем отличается стрелка от Function Expression?
    console.log("311. Короче, нет своего this");

    // 312. Напиши isPositive через стрелку (> 0)
    const isPositive312 = x => x > 0;
    console.log("312. isPositive(5):", isPositive312(5), "| isPositive(-3):", isPositive312(-3));

    // 313. Перепиши setTimeout через стрелку
    console.log("313. setTimeout(() => console.log('hi'), 1000)");

    // 314. Можно ли использовать стрелки в объектах?
    const obj314 = {
        name: "Alice",
        greet: () => "Hello"
    };
    console.log("314. obj.greet():", obj314.greet());

    // 315. Напиши const greet = (name = "World") => ...
    const greet315 = (name = "World") => `Hello, ${name}`;
    console.log("315. greet():", greet315(), "| greet('Bob'):", greet315('Bob'));

    // 316. Напиши rest-параметры: const sumAll = (...nums) => ...
    const sumAll316 = (...nums) => nums.reduce((s, n) => s + n, 0);
    console.log("316. sumAll(1, 2, 3, 4):", sumAll316(1, 2, 3, 4));

    // 317. Перепиши callback через стрелку
    console.log("317. [1,2,3].forEach(n => console.log(n))");

    // 318. Напиши getLength через стрелку
    const getLength318 = arr => arr.length;
    console.log("318. getLength([1, 2, 3]):", getLength318([1, 2, 3]));

    // 319. Перепиши array.sort через стрелку
    const sorted319 = [3, 1, 4, 2].sort((a, b) => a - b);
    console.log("319. sorted:", sorted319);

    // 320. Можно ли писать стрелки в стрелках?
    const curry320 = a => b => a + b;
    console.log("320. curry(5)(3):", curry320(5)(3));

    // 321. Чем отличается this в стрелочной функции?
    console.log("321. this берётся из окружающего контекста");

    // 322. Что выведет this в стрелочной функции внутри объекта?
    console.log("322. this будет глобальным (не объект)");

    // 323. Как работает this в setTimeout со стрелкой?
    console.log("323. this сохраняется из внешнего контекста");

    // 324. Можно ли использовать arguments в стрелочной функции?
    console.log("324. Нет, используй rest-параметры");

    // 325. Можно ли вызвать стрелку с new?
    console.log("325. Нет, будет TypeError");

    // 326. Есть ли у стрелочной функции prototype?
    console.log("326. Нет");

    // 327. Напиши callback для map со стрелкой и this
    console.log("327. this в стрелке не меняется при передаче как callback");

    // 328. Перепиши const add = (a) => (b) => a + b
    const add328 = a => b => a + b;
    console.log("328. add(10)(5):", add328(10)(5));

    // 329. Напиши compose через стрелки
    const compose329 = (f, g) => x => f(g(x));
    console.log("329. compose(x=>x+1, x=>x*2)(5):", compose329(x=>x+1, x=>x*2)(5));

    // 330. Можно ли писать стрелку в несколько строк?
    const multi330 = x => {
        const doubled = x * 2;
        return doubled + 1;
    };
    console.log("330. multi(5):", multi330(5));

    // 331. Напиши class field со стрелкой
    console.log("331. class { method = () => {} } - привязка this");

    // 332. Перепиши .map().filter().reduce() через стрелки
    const result332 = [1, 2, 3, 4, 5]
        .map(x => x * 2)
        .filter(x => x > 5)
        .reduce((acc, x) => acc + x, 0);
    console.log("332. result:", result332);

    // 333. Чем отличается () => {} от () => ({})
    console.log("333. () => {} - функция, () => ({}) - возврат объекта");
    const getObj333 = () => ({ name: "Alice" });
    console.log("     getObj():", getObj333());

    // 334. Можно ли писать стрелки в деструктуризации?
    const getFirst334 = ([first]) => first;
    console.log("334. getFirst([1, 2, 3]):", getFirst334([1, 2, 3]));

    // 335. Что выведет this внутри стрелки в setTimeout?
    console.log("335. this из внешнего контекста");

    // 336. Чем отличается стрелка от Function Expression с bind?
    console.log("336. Стрелка автоматически захватывает this, bind нужно явно");

    // 337. Напиши свой every через стрелки
    const every337 = (arr, fn) => arr.reduce((acc, x) => acc && fn(x), true);
    console.log("337. every([2,4,6], x=>x%2===0):", every337([2,4,6], x=>x%2===0));

    // 338. Напиши pipe через стрелки
    const pipe338 = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);
    console.log("338. pipe(x=>x+1, x=>x*2)(5):", pipe338(x=>x+1, x=>x*2)(5));

    // 339. Можно ли использовать .call/.apply на стрелке с this?
    console.log("339. Можно, но this не изменится");

    // 340. Напиши декоратор через стрелки
    const logger340 = fn => (...args) => {
        console.log("     Вызов:", args);
        return fn(...args);
    };
    console.log("340. logger создан");

    // 341. Перепиши function на стрелку
    const func341 = x => x + 1;
    console.log("341. func(10):", func341(10));

    // 342. Напиши Y-комбинатор через стрелки
    console.log("342. Y = f => (x => f(y => x(x)(y)))(x => f(y => x(x)(y)))");

    // 343. Напиши const memoize = fn => ... через WeakMap
    const memoize343 = fn => {
        const cache = new WeakMap();
        return obj => {
            if (cache.has(obj)) return cache.get(obj);
            const result = fn(obj);
            cache.set(obj, result);
            return result;
        };
    };
    console.log("343. memoize создан");

    // 344. Чем отличается this в стрелке vs методе класса?
    console.log("344. Стрелка в class field привязывает this к экземпляру");

    // 345. Напиши curry через стрелки
    const curry345 = fn => {
        const curried = (...args) =>
            args.length >= fn.length
                ? fn(...args)
                : (...nextArgs) => curried(...args, ...nextArgs);
        return curried;
    };
    console.log("345. curry создан");

    // 346. Напиши Builder через стрелки
    const createBuilder346 = () => {
        let obj = {};
        return {
            set: (key, val) => (obj[key] = val, createBuilder346()),
            build: () => obj
        };
    };
    console.log("346. Builder создан");

    // 347. Почему arrow function не имеет prototype?
    console.log("347. Не может быть конструктором");

    // 348. Напиши const trampoline = fn => (...args) => ...
    const trampoline348 = fn => (...args) => {
        let result = fn(...args);
        while (typeof result === 'function') {
            result = result();
        }
        return result;
    };
    console.log("348. trampoline создан");

    // 349. Что такое point-free style?
    console.log("349. Стиль без явных аргументов: const sum = arr => arr.reduce(add)");

    // 350. Напиши const asyncPipe = (...fns) => x => ...
    const asyncPipe350 = (...fns) => x =>
        fns.reduce((acc, fn) => acc.then(fn), Promise.resolve(x));
    console.log("350. asyncPipe создан");
}