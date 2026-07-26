document.addEventListener('DOMContentLoaded', () => {

  const todoForm = document.getElementById('todoForm');
  const taskInput = document.getElementById('taskInput');
  const todoList = document.getElementById('todoList');

  let myTasks = [
    { id: 1, title: 'Read Chapter 4 of Web Programming', complete: false },
    { id: 2, title: 'Submit CSS Grid Lab exercise', complete: true }
  ];

  function displayTasks() {
    if (!todoList) return;

    todoList.innerHTML = '';

    myTasks.forEach(task => {
      const li = document.createElement('li');
      li.className = `task-item ${task.complete ? 'done' : ''}`;

      li.innerHTML = `
        <span>${task.title}</span>
        <div class="task-actions">
          <button class="btn-action btn-complete" onclick="toggleTaskStatus(${task.id})">
            ${task.complete ? 'Undo' : 'Done'}
          </button>
          <button class="btn-action btn-delete" onclick="removeTask(${task.id})">Delete</button>
        </div>
      `;

      todoList.appendChild(li);
    });
  }

  if (todoForm) {
    todoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const text = taskInput.value.trim();
      if (text !== '') {
        const newTask = {
          id: Date.now(),
          title: text,
          complete: false
        };
        
        myTasks.push(newTask);
        taskInput.value = '';
        displayTasks();
      }
    });
  }

  window.toggleTaskStatus = (id) => {
    myTasks = myTasks.map(task => {
      if (task.id === id) {
        return { ...task, complete: !task.complete };
      }
      return task;
    });
    displayTasks();
  };

  window.removeTask = (id) => {
    myTasks = myTasks.filter(task => task.id !== id);
    displayTasks();
  };

  displayTasks();


  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('userName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const phone = document.getElementById('userPhone').value.trim();
      const message = document.getElementById('userMessage').value.trim();

      const nameErr = document.getElementById('nameError');
      const emailErr = document.getElementById('emailError');
      const phoneErr = document.getElementById('phoneError');
      const msgErr = document.getElementById('msgError');
      const successBanner = document.getElementById('formSuccess');

      nameErr.textContent = '';
      emailErr.textContent = '';
      phoneErr.textContent = '';
      msgErr.textContent = '';
      successBanner.style.display = 'none';

      let hasErrors = false;

      if (name === '') {
        nameErr.textContent = 'Please enter your name.';
        hasErrors = true;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === '') {
        emailErr.textContent = 'Please provide an email address.';
        hasErrors = true;
      } else if (!emailPattern.test(email)) {
        emailErr.textContent = 'Enter a valid email address (e.g. name@domain.com).';
        hasErrors = true;
      }

      const phonePattern = /^\d+$/;
      if (phone === '') {
        phoneErr.textContent = 'Please enter your phone number.';
        hasErrors = true;
      } else if (!phonePattern.test(phone)) {
        phoneErr.textContent = 'Phone number should only contain numbers.';
        hasErrors = true;
      }

      if (message === '') {
        msgErr.textContent = 'Message field cannot be left blank.';
        hasErrors = true;
      }

      if (!hasErrors) {
        successBanner.style.display = 'block';
        contactForm.reset();
      }
    });
  }

});