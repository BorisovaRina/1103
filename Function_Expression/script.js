function runAllTasks() {
    console.clear();
    console.log('='.repeat(60));
    console.log('  ТЕМА 8: FUNCTION EXPRESSION (Задачи 251-300)');
    console.log('='.repeat(60) + '\n');

    // 251. Что такое Function Expression? Чем отличается от Function Declaration?
    console.log("251. Function Expression - функция как значение переменной");
    const greet251 = function() { return "Hello"; };
    console.log("     const greet = function() {...}");

    // 252. Напиши const square = ... (Function Expression)
    const square252 = function(x) { return x * x; };
    console.log("252. square(5):", square252(5));

    // 253. Можно ли вызвать Function Expression до объявления?
    console.log("253. Нет, будет ReferenceError (нет hoisting)");

    // 254. Что произойдёт при использовании Function Expression в условии?
    let func254;
    if (true) {
        func254 = function() { return "true branch"; };
    }
    console.log("254. func254():", func254());

    // 255. Можно ли присвоить Function Expression переменной?
    const add255 = function(a, b) { return a + b; };
    console.log("255. add(3, 4):", add255(3, 4));

    // 256. Напиши Function Expression для setTimeout
    console.log("256. setTimeout(function() { console.log('hi'); }, 1000)");

    // 257. Как передать callback-функцию в setTimeout?
    const callback257 = function() { return "executed"; };
    console.log("257. callback создан");

    // 258. Напиши const multiply = function(a, b) { ... }
    const multiply258 = function(a, b) { return a * b; };
    console.log("258. multiply(6, 7):", multiply258(6, 7));

    // 259. Что выведет console.log(typeof ...)
    console.log("259. typeof function() {}:", typeof function() {});

    // 260. Можно ли использовать Function Expression в методах объекта?
    const obj260 = {
        method: function() { return "method"; }
    };
    console.log("260. obj.method():", obj260.method());

    // 261. Что вернёт typeof для Function Expression?
    console.log("261. typeof:", typeof function() {});

    // 262. Напиши Function Expression для forEach
    [1, 2, 3].forEach(function(n) {
        console.log("262.  ", n);
    });

    // 263. Что выведет const f = function foo() {}; console.log(foo)?
    console.log("263. ReferenceError - имя foo доступно только внутри функции");

    // 264. Можно ли использовать Function Expression рекурсивно?
    const factorial264 = function(n) {
        return n <= 1 ? 1 : n * factorial264(n - 1);
    };
    console.log("264. factorial(5):", factorial264(5));

    // 265. Зачем давать имя Function Expression?
    console.log("265. Для рекурсии и отладки (имя видно в стеке)");

    // 266. Напиши runTwice(fn)
    function runTwice266(fn) {
        fn();
        fn();
    }
    console.log("266. runTwice создан");

    // 267. Чем отличается let от const для Function Expression?
    console.log("267. let можно переназначить, const - нельзя");

    // 268. Можно ли переназначить Function Expression с const?
    console.log("268. Нет, будет TypeError");

    // 269. Что такое first-class citizen в JavaScript?
    console.log("269. Функции - объекты первого класса (можно передавать, возвращать, присваивать)");

    // 270. Напиши две Function Expression подряд
    const f1_270 = function() { return 1; };
    const f2_270 = function() { return 2; };
    console.log("270. f1():", f1_270(), "| f2():", f2_270());

    // 271. Чем отличается hoisting Function Declaration и Function Expression?
    console.log("271. Declaration поднимается полностью, Expression - только переменная");

    // 272. Напиши apply(fn, value) -> fn(value)
    function apply272(fn, value) {
        return fn(value);
    }
    console.log("272. apply(x=>x*2, 5):", apply272(x=>x*2, 5));

    // 273. Можно ли обернуть Function Expression в IIFE?
    console.log("273. Да, (function() {...})()");

    // 274. Напиши IIFE через Function Expression
    (function() {
        console.log("274. IIFE выполнена");
    })();

    // 275. Напиши const factorial = function f(n) {...} (рекурсия)
    const factorial275 = function f(n) {
        return n <= 1 ? 1 : n * f(n - 1);
    };
    console.log("275. factorial(4):", factorial275(4));

    // 276. Как использовать Function Expression с map, filter, reduce?
    const arr276 = [1, 2, 3];
    console.log("276. map:", arr276.map(function(x) { return x * 2; }));

    // 277. Чем отличается anonymous function от named Function Expression?
    console.log("277. Named имеет имя для рекурсии/отладки");

    // 278. Напиши createAdder(n) через Function Expression
    function createAdder278(n) {
        return function(x) {
            return x + n;
        };
    }
    console.log("278. createAdder(10)(5):", createAdder278(10)(5));

    // 279. Можно ли использовать Function Expression в return?
    function factory279() {
        return function() { return "nested"; };
    }
    console.log("279. factory()():", factory279()());

    // 280. Напиши const compose = function(f, g) {...}
    const compose280 = function(f, g) {
        return function(x) {
            return f(g(x));
        };
    };
    console.log("280. compose создан");

    // 281. Как использовать Function Expression в DOM?
    console.log("281. element.addEventListener('click', function() {...})");

    // 282. Можно ли сохранить Function Expression в массив?
    const funcs282 = [
        function(x) { return x + 1; },
        function(x) { return x * 2; }
    ];
    console.log("282. funcs[0](5):", funcs282[0](5));

    // 283. Напиши свой callback: myForEach(arr, callback)
    function myForEach283(arr, callback) {
        for (let i = 0; i < arr.length; i++) {
            callback(arr[i], i);
        }
    }
    console.log("283. myForEach создан");

    // 284. Напиши const memoize = function(fn) {...}
    const memoize284 = function(fn) {
        const cache = {};
        return function(n) {
            if (n in cache) return cache[n];
            return cache[n] = fn(n);
        };
    };
    console.log("284. memoize создан");

    // 285. Что выведет function.name для Declaration и Expression?
    function decl285() {}
    const expr285 = function() {};
    console.log("285. decl.name:", decl285.name, "| expr.name:", expr285.name);

    // 286. Напиши createValidator(rules) через Function Expression
    const createValidator286 = function(rules) {
        return function(data) {
            return rules.every(rule => rule(data));
        };
    };
    console.log("286. createValidator создан");

    // 287. Можно ли использовать Function Expression в тернарном операторе?
    const func287 = true ? function() { return "yes"; } : function() { return "no"; };
    console.log("287. func():", func287());

    // 288. Напиши method chaining через Function Expression
    const builder288 = {
        value: 0,
        add: function(n) { this.value += n; return this; },
        get: function() { return this.value; }
    };
    console.log("288. builder.add(5).add(3).get():", builder288.add(5).add(3).get());

    // 289. Напиши const once = function(fn) {...}
    const once289 = function(fn) {
        let called = false;
        let result;
        return function(...args) {
            if (!called) {
                result = fn(...args);
                called = true;
            }
            return result;
        };
    };
    console.log("289. once создан");

    // 290. Что такое functional interface? Где используется Function Expression?
    console.log("290. Интерфейс с одним методом; callback, map, filter");

    // 291. Напиши Y-комбинатор через Function Expression
    console.log("291. Y-комбинатор позволяет рекурсию без имени");

    // 292. Чем отличается выражение от объявления?
    console.log("292. Выражение - часть инструкции, возвращает значение");

    // 293. Напиши const pipeline = function(...fns) {...}
    const pipeline293 = function(...fns) {
        return function(x) {
            return fns.reduce((acc, fn) => fn(acc), x);
        };
    };
    console.log("293. pipeline создан");

    // 294. Напиши const curry = function(fn) {...}
    const curry294 = function(fn) {
        return function curried(...args) {
            if (args.length >= fn.length) {
                return fn(...args);
            }
            return (...nextArgs) => curried(...args, ...nextArgs);
        };
    };
    console.log("294. curry создан");

    // 295. Можно ли частично применять Function Expression? partial
    const partial295 = function(fn, ...fixed) {
        return function(...rest) {
            return fn(...fixed, ...rest);
        };
    };
    console.log("295. partial создан");

    // 296. Напиши Decorator через Function Expression
    const logger296 = function(fn) {
        return function(...args) {
            console.log("     Вызов функции с:", args);
            return fn(...args);
        };
    };
    console.log("296. logger создан");

    // 297. Напиши const lazy = function(fn) {...}
    const lazy297 = function(fn) {
        let cached;
        let computed = false;
        return function() {
            if (!computed) {
                cached = fn();
                computed = true;
            }
            return cached;
        };
    };
    console.log("297. lazy создан");

    // 298. Как работает this в Function Expression vs callback?
    console.log("298. В Function Expression this зависит от контекста вызова");

    // 299. Напиши EventEmitter с on, off, emit через Function Expression
    const EventEmitter299 = function() {
        const events = {};
        return {
            on: function(event, handler) {
                if (!events[event]) events[event] = [];
                events[event].push(handler);
            },
            emit: function(event, data) {
                if (events[event]) {
                    events[event].forEach(handler => handler(data));
                }
            }
        };
    };
    console.log("299. EventEmitter создан");

    // 300. Напиши const memoizeAsync = function(fn) {...}
    const memoizeAsync300 = function(fn) {
        const cache = new Map();
        return async function(...args) {
            const key = JSON.stringify(args);
            if (cache.has(key)) return cache.get(key);
            const result = await fn(...args);
            cache.set(key, result);
            return result;
        };
    };
    console.log("120. memoizeAsync создан");

    console.log('\n' + '='.repeat(60));
    console.log('  ✓ Задачи 61-120 выполнены');
    console.log('='.repeat(60));
}