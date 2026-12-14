const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoTemplate = document.getElementById('todo-template');

const STORAGE_KEY = 'todos';

// ====================
// 데이터 관련 함수
// ====================

// 로컬스토리지 데이터 불러오기
const getTodos = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

// 로컬스토리지 데이터 저장하기
const saveTodos = (todos) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

// 새로운 할 일 데이터 생성하기
const createTodoData = (title) => {
  return {
    id: crypto.randomUUID(),
    title,
    isCompleted: false
  };
};

// 새로운 데이터 추가하기
const addTodoData = (todo) => {
  const todos = getTodos().concat(todo);

  saveTodos(todos);
};

// 기존 데이터 업데이트하기
const updateTodoData = (id, changes) => {
  const todos = getTodos();

  const targetIndex = todos.findIndex(
    (todo) => todo.id === id
  );

  if (targetIndex === -1) return false;

  todos[targetIndex] = {
    ...todos[targetIndex],
    ...changes
  };

  saveTodos(todos);

  return true;
};

// 기존 데이터 삭제하기
const deleteTodoData = (id) => {
  const todos = getTodos();

  const updatedTodos = todos.filter(
    (todo) => todo.id !== id
  );

  saveTodos(updatedTodos);
};

// ====================
// 화면 관련 함수
// ====================

// 할 일 HTML 요소 생성하기
const createTodoItem = (todo) => {
  const todoItem = todoTemplate.content
    .cloneNode(true)
    .querySelector('.todo-item');

  todoItem.querySelector('.item-title').textContent = todo.title;
  todoItem.querySelector('.item-checkbox').checked = todo.isCompleted;
  todoItem.setAttribute('id', todo.id);

  return todoItem;
};

// 화면에 아이템 추가하기
const addTodoItem = (todo) => {
  const todoItem = createTodoItem(todo);

  todoList.appendChild(todoItem);
};

// 저장된 아이템 불러오기
const loadTodoItems = () => {
  getTodos().forEach((todo) => {
    addTodoItem(todo);
  });
};

// 할 일 입력창 초기화
const clearTodoInput = () => {
  todoInput.value = '';
};

// [MODIFIED] 타이틀 수정 모드 시작
const startEditTodo = (todoItem) => {
  const title = todoItem.querySelector('.item-title');
  const input = todoItem.querySelector('.item-edit-input');
  const button = todoItem.querySelector('.edit-btn');

  input.value = title.textContent;

  title.hidden = true;
  input.hidden = false;

  button.textContent = '💾';
  button.title = '저장';
  button.setAttribute('aria-label', '수정 내용 저장');

  input.focus();
};

// [NEW] 타이틀 수정 모드 종료
const endEditTodo = (todoItem) => {
  const title = todoItem.querySelector('.item-title');
  const input = todoItem.querySelector('.item-edit-input');
  const button = todoItem.querySelector('.edit-btn');
  const checkbox = todoItem.querySelector('.item-checkbox');

  title.hidden = false;
  input.hidden = true;

  button.textContent = '✏️';
  button.title = '수정';
  button.setAttribute('aria-label', '할 일 수정');

  // 수정 종료 후 같은 아이템의 체크박스로 포커스 이동
  checkbox.focus({ preventScroll: true });
};

// ====================
// 사용자 동작 처리 함수
// ====================

// [MODIFIED] 수정한 타이틀 저장
const saveEditedTodo = (todoItem) => {
  const title = todoItem.querySelector('.item-title');
  const input = todoItem.querySelector('.item-edit-input');

  const newTitle = input.value.trim();

  if (newTitle === '') {
    input.focus();
    return;
  }

  const itemId = todoItem.getAttribute('id');

  const isUpdated = updateTodoData(itemId, {
    title: newTitle
  });

  if (!isUpdated) return;

  title.textContent = newTitle;

  endEditTodo(todoItem);
};

// 아이템 삭제하기
const deleteTodoItem = (todoItem) => {
  const itemId = todoItem.getAttribute('id');

  deleteTodoData(itemId);
  todoItem.remove();
};

// 할 일 생성 이벤트 핸들러
const handleFormSubmit = (event) => {
  event.preventDefault();

  const inputValue = todoInput.value.trim();

  if (inputValue === '') return;

  const newTodo = createTodoData(inputValue);

  addTodoData(newTodo);
  addTodoItem(newTodo);

  clearTodoInput();
};

// 체크박스 이벤트 핸들러
const handleTodoListChange = (event) => {
  const checkbox = event.target;

  if (!checkbox.classList.contains('item-checkbox')) return;

  const todoItem = checkbox.closest('.todo-item');

  if (!todoItem) return;

  const itemId = todoItem.getAttribute('id');

  updateTodoData(itemId, {
    isCompleted: checkbox.checked
  });
};

// 리스트 클릭 이벤트 핸들러
const handleTodoListClick = (event) => {
  const button = event.target.closest('.edit-btn, .delete-btn');

  if (!button || !todoList.contains(button)) return;

  const todoItem = button.closest('.todo-item');

  if (!todoItem) return;

  if (button.classList.contains('edit-btn')) {
    const input = todoItem.querySelector('.item-edit-input');

    if (input.hidden) {
      startEditTodo(todoItem);
    } else {
      saveEditedTodo(todoItem);
    }

    return;
  }

  deleteTodoItem(todoItem);
};

// [NEW] 리스트 키보드 이벤트 핸들러
const handleTodoListKeyDown = (event) => {
  const input = event.target;

  if (!input.classList.contains('item-edit-input') || input.hidden) {
    return;
  }

  if (event.isComposing || event.keyCode === 229) return;

  const todoItem = input.closest('.todo-item');

  if (!todoItem) return;

  if (event.key === 'Enter') {
    event.preventDefault();
    saveEditedTodo(todoItem);
  } else if (event.key === 'Escape') {
    event.preventDefault();
    endEditTodo(todoItem);
  }
};

// ====================
// 초기화
// ====================

// [MODIFIED] 투두리스트 초기화
const initTodoApp = () => {
  todoForm.addEventListener('submit', handleFormSubmit);
  todoList.addEventListener('change', handleTodoListChange);
  todoList.addEventListener('click', handleTodoListClick);
  todoList.addEventListener('keydown', handleTodoListKeyDown);

  loadTodoItems();
  clearTodoInput();
};

document.addEventListener('DOMContentLoaded', initTodoApp);