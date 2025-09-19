// TodoList logic
class TodoList {
  constructor() {
    this.tasks = [];
  }

  add(task) {
    this.tasks.push({ text: task, done: false });
  }

  complete(index) {
    if (this.tasks[index]) {
      this.tasks[index].done = true;
    }
  }

  get pending() {
    return this.tasks.filter(task => !task.done);
  }

  get completed() {
    return this.tasks.filter(task => task.done);
  }
}

const myTodos = new TodoList();
myTodos.add('Belajar JavaScript');
myTodos.add('Ngopi dulu');
myTodos.add('Bikin proyek keren');
myTodos.complete(1);

const completedEl = document.getElementById('completed');
const pendingEl = document.getElementById('pending');

myTodos.completed.forEach((t, i) => {
  completedEl.innerHTML += `<li>${i + 1}. ${t.text}</li>`;
});

myTodos.pending.forEach((t, i) => {
  pendingEl.innerHTML += `<li>${i + 1}. ${t.text}</li>`;
});

// Mystery logic
const mystery = (() => {
  const secret = Symbol('secret');
  const data = {
    [secret]: '🧠 The answer is 42',
    values: [1, 2, 3, 4]
  };

  const handler = {
    get(target, prop) {
      if (prop === 'reveal') {
        return () => target[secret];
      }
      if (typeof prop === 'string' && !isNaN(prop)) {
        return target.values[prop];
      }
      return Reflect.get(...arguments);
    }
  };

  const proxy = new Proxy(data, handler);

  async function* recursiveGen(arr, i = 0) {
    if (i >= arr.length) return;
    yield await new Promise(res => setTimeout(() => res(arr[i] * 2), 100));
    yield* recursiveGen(arr, i + 1);
  }

  return async () => {
    const output = [];
    for await (const val of recursiveGen(proxy.values)) {
      output.push(val);
    }
    return {
      doubled: output,
      secret: proxy.reveal()
    };
  };
})();

mystery().then(result => {
  const doubledEl = document.getElementById('doubled');
  const secretEl = document.getElementById('secret');

  result.doubled.forEach((val, i) => {
    doubledEl.innerHTML += `<li>${i + 1}. ${val}</li>`;
  });

  secretEl.textContent = result.secret;
});
