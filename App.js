
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    addBtn.addEventListener('click', () => {
      const taskText = taskInput.value.trim();
      if(taskText !== '') {
        const li = document.createElement('li');
        li.innerHTML = `<span>${taskText}</span><button>Delete</button>`;

        li.querySelector('span').addEventListener('click', () => {
          li.classList.toggle('done');
        });

        li.querySelector('button').addEventListener('click', () => {
          li.remove();
        });

        taskList.appendChild(li);
        taskInput.value = '';
      }
    });

    taskInput.addEventListener('keypress', (e) => {
      if(e.key === 'Enter') addBtn.click();
    });
  