function runAllTasks() {
    console.clear();
    console.log('='.repeat(60));
    console.log('  ТЕМА 7: ФУНКЦИИ (Задачи 201-250)');
    console.log('='.repeat(60) + '\n');

    // 201. Напиши функцию greet(name), которая выводит "Hello, name!"
    function greet201(name) {
        return `Hello, ${name}!`;
    }
    console.log("201. greet('World'):", greet201('World'));

    // 202. Напиши функцию sum(a, b), которая возвращает их сумму
    function sum202(a, b) {
        return a + b;
    }
    console.log("202. sum(5, 3):", sum202(5, 3));

    // 203. Чем отличается return от console.log?
    console.log("203. return возвращает значение из функции, console.log только выводит в консоль");

    // 204. Что будет, если не написать return?
    function noReturn() {
        5 + 3;
    }
    console.log("204. noReturn():", noReturn()); // undefined

    // 205. Напиши функцию isEven(n), которая возвращает true, если n чётное
    function isEven205(n) {
        return n % 2 === 0;
    }
    console.log("205. isEven(4):", isEven205(4), "| isEven(5):", isEven205(5));

    // 206. Что такое параметры функции?
    console.log("206. Параметры - это переменные в определении функции (function sum(a, b))");

    // 207. Что такое аргументы функции?
    console.log("207. Аргументы - это значения, передаваемые при вызове (sum(5, 3))");

    // 208. Что такое default parameters?
    function greet208(name = "Guest") {
        return `Hello, ${name}!`;
    }
    console.log("208. greet():", greet208(), "| greet('Alice'):", greet208('Alice'));

    // 209. Напиши функцию power(base, exp = 2), которая возводит base в степень exp
    function power209(base, exp = 2) {
        return base ** exp;
    }
    console.log("209. power(3):", power209(3), "| power(3, 3):", power209(3, 3));

    // 210. Что такое arguments?
    function testArgs210() {
        return arguments.length;
    }
    console.log("210. testArgs(1, 2, 3):", testArgs210(1, 2, 3));

    // 211. Напиши функцию max(a, b, c), которая возвращает максимум
    function max211(a, b, c) {
        return Math.max(a, b, c);
    }
    console.log("211. max(5, 10, 3):", max211(5, 10, 3));

    // 212. Что такое rest-параметры (...args)?
    function sumAll212(...nums) {
        return nums.reduce((sum, n) => sum + n, 0);
    }
    console.log("212. sumAll(1, 2, 3, 4, 5):", sumAll212(1, 2, 3, 4, 5));

    // 213. Напиши функцию repeat(str, n), которая повторяет str n раз
    function repeat213(str, n) {
        return str.repeat(n);
    }
    console.log("213. repeat('Hi', 3):", repeat213('Hi', 3));

    // 214. Что такое hoisting для function?
    console.log("214. Function declarations поднимаются наверх, можно вызвать до объявления");
    console.log("     test214():", test214());
    function test214() { return "works"; }

    // 215. Что такое область видимости (scope)?
    console.log("215. Scope - область, где переменная доступна (global, function, block)");

    // 216. Напиши функцию celsiusToFahrenheit(c)
    function celsiusToFahrenheit216(c) {
        return c * 9/5 + 32;
    }
    console.log("216. celsiusToFahrenheit(0):", celsiusToFahrenheit216(0));

    // 217. Напиши функцию getFullName(firstName, lastName)
    function getFullName217(firstName, lastName) {
        return `${firstName} ${lastName}`;
    }
    console.log("217. getFullName('John', 'Doe'):", getFullName217('John', 'Doe'));

    // 218. Можно ли не писать return?
    console.log("218. Да, функция вернёт undefined");

    // 219. Напиши функцию absolute(n) без Math.abs
    function absolute219(n) {
        return n < 0 ? -n : n;
    }
    console.log("219. absolute(-5):", absolute219(-5));

    // 220. Что такое рекурсия?
    console.log("220. Рекурсия - когда функция вызывает сама себя");

    // 221. Напиши рекурсивную countdown(n), выводящую n..0
    function countdown221(n) {
        if (n < 0) return;
        console.log("     ", n);
        countdown221(n - 1);
    }
    console.log("221. countdown(3):");
    countdown221(3);

    // 222. Напиши функцию clamp(val, min, max)
    function clamp222(val, min, max) {
        return Math.min(Math.max(val, min), max);
    }
    console.log("222. clamp(15, 0, 10):", clamp222(15, 0, 10));

    // 223. Что такое function scope?
    console.log("223. Переменные внутри функции доступны только внутри неё");

    // 224. Что такое closure?
    function createCounter224() {
        let count = 0;
        return function() {
            return ++count;
        };
    }
    const counter224 = createCounter224();
    console.log("224. counter():", counter224(), counter224(), counter224());

    // 225. Напиши функцию makeMultiplier(factor)
    function makeMultiplier225(factor) {
        return function(n) {
            return n * factor;
        };
    }
    const double225 = makeMultiplier225(2);
    console.log("225. double(5):", double225(5));

    // 226. Что такое pure function?
    console.log("226. Функция без побочных эффектов, всегда возвращает одинаковый результат для одинаковых аргументов");

    // 227. Напиши функцию factorial(n)
    function factorial227(n) {
        if (n <= 1) return 1;
        return n * factorial227(n - 1);
    }
    console.log("227. factorial(5):", factorial227(5));

    // 228. Что такое higher-order function?
    console.log("228. Функция, принимающая другие функции как аргументы или возвращающая функцию");

    // 229. Напиши функцию compose(f, g), чтобы compose(f, g)(x) = f(g(x))
    function compose229(f, g) {
        return function(x) {
            return f(g(x));
        };
    }
    const add1 = x => x + 1;
    const mult2 = x => x * 2;
    console.log("229. compose(add1, mult2)(5):", compose229(add1, mult2)(5));

    // 230. Что такое currying?
    function sum230(a) {
        return function(b) {
            return a + b;
        };
    }
    console.log("230. sum(5)(3):", sum230(5)(3));

    // 231. Что такое call, apply, bind?
    console.log("231. Методы для явного указания this в функции");

    // 232. Что такое this в функции?
    console.log("232. this - контекст выполнения функции");

    // 233. Напиши функцию memoize(fn)
    function memoize233(fn) {
        const cache = {};
        return function(n) {
            if (n in cache) return cache[n];
            return cache[n] = fn(n);
        };
    }
    const slowFib = n => n <= 1 ? n : slowFib(n-1) + slowFib(n-2);
    const fastFib = memoize233(slowFib);
    console.log("233. fastFib(10):", fastFib(10));

    // 234. Что такое IIFE?
    console.log("234. Immediately Invoked Function Expression - функция, вызываемая сразу");
    (function() {
        console.log("     IIFE выполнена");
    })();

    // 235. Напиши функцию pipe(...fns)
    function pipe235(...fns) {
        return function(x) {
            return fns.reduce((acc, fn) => fn(acc), x);
        };
    }
    console.log("235. pipe(x=>x+1, x=>x*2)(5):", pipe235(x=>x+1, x=>x*2)(5));

    // 236. Что такое side effects?
    console.log("236. Изменение состояния вне функции (глобальные переменные, console.log, DOM)");

    // 237. Напиши функцию once(fn)
    function once237(fn) {
        let called = false;
        let result;
        return function(...args) {
            if (!called) {
                result = fn(...args);
                called = true;
            }
            return result;
        };
    }
    const init = once237(() => console.log("     Инициализация"));
    console.log("237. init() - вызов:");
    init();
    init();

    // 238. Чем отличается рекурсия от итерации?
    console.log("238. Рекурсия - функция вызывает себя, итерация - цикл");

    // 239. Что такое stack overflow?
    console.log("239. Ошибка переполнения стека при слишком глубокой рекурсии");

    // 240. Напиши функцию debounce(fn, delay)
    function debounce240(fn, delay) {
        let timer;
        return function(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }
    console.log("240. debounce создан");

    // 241. Что такое partial application?
    function partial241(fn, ...fixedArgs) {
        return function(...restArgs) {
            return fn(...fixedArgs, ...restArgs);
        };
    }
    const add10 = partial241((a, b) => a + b, 10);
    console.log("241. add10(5):", add10(5));

    // 242. Напиши функцию deepClone(obj)
    function deepClone242(obj) {
        return JSON.parse(JSON.stringify(obj));
    }
    console.log("242. deepClone({a:1}):", deepClone242({a:1}));

    // 243. Чем отличается параметр от аргумента?
    console.log("243. Параметр - в определении, аргумент - при вызове");

    // 244. Что происходит при рекурсии без базового случая?
    console.log("244. Stack overflow - бесконечная рекурсия");

    // 245. Напиши функцию curry(fn)
    function curry245(fn) {
        return function curried(...args) {
            if (args.length >= fn.length) {
                return fn(...args);
            }
            return function(...nextArgs) {
                return curried(...args, ...nextArgs);
            };
        };
    }
    const curriedSum = curry245((a, b, c) => a + b + c);
    console.log("245. curriedSum(1)(2)(3):", curriedSum(1)(2)(3));

    // 246. Напиши функцию trampoline(fn) для избежания stack overflow
    function trampoline246(fn) {
        return function(...args) {
            let result = fn(...args);
            while (typeof result === 'function') {
                result = result();
            }
            return result;
        };
    }
    console.log("246. trampoline создан");

    // 247. Напиши функцию throttle(fn, limit)
    function throttle247(fn, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                fn(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    console.log("247. throttle создан");

    // 248. Что такое Maybe?
    console.log("248. Maybe - функциональный паттерн для работы с null/undefined");

    // 249. Напиши функцию memoizeDeep(fn)
    function memoizeDeep249(fn) {
        const cache = new Map();
        return function(...args) {
            const key = JSON.stringify(args);
            if (cache.has(key)) return cache.get(key);
            const result = fn(...args);
            cache.set(key, result);
            return result;
        };
    }
    console.log("249. memoizeDeep создан");

    // 250. Напиши asyncCompose(...fns) для Promise
    function asyncCompose250(...fns) {
        return function(x) {
            return fns.reduceRight((acc, fn) => acc.then(fn), Promise.resolve(x));
        };
    }
    console.log("250. asyncCompose создан");

    console.log('\n' + '='.repeat(60));
    console.log('  ✓ Задачи 201-250 выполнены');
    console.log('='.repeat(60));
}