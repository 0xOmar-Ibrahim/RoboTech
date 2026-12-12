const robots = [
  {
    name: 'Robotic Arm',
    category: 'Industrial',
    description: 'A programmable arm with joints that welds, paints and assembles parts in factories with high speed and accuracy.',
    image: 'images/robotic-arm.svg'
  },
  {
    name: 'Warehouse Robot',
    category: 'Industrial',
    description: 'A wheeled robot that carries packages inside warehouses, so orders are prepared faster.',
    image: 'images/warehouse-robot.svg'
  },
  {
    name: 'Surgical Robot',
    category: 'Medical',
    description: 'Helps surgeons perform delicate operations through small cuts with steady and precise movements.',
    image: 'images/surgical-robot.svg'
  },
  {
    name: 'Exoskeleton',
    category: 'Medical',
    description: 'A wearable frame with motors that supports the legs and helps patients walk again.',
    image: 'images/exoskeleton.svg'
  },
  {
    name: 'Line Follower',
    category: 'Educational',
    description: 'A small robot with sensors that follows a black line. A classic project to learn sensors and programming.',
    image: 'images/line-follower.svg'
  },
  {
    name: 'Student Rover',
    category: 'Educational',
    description: 'A programmable robot kit where students connect motors and sensors and control them with code.',
    image: 'images/student-rover.svg'
  }
];

const robotList = document.querySelector('#robot-list');
const robotCount = document.querySelector('#robot-count');
const likeCount = document.querySelector('#like-count');
const filterButtons = document.querySelectorAll('.filter-button');
const themeButton = document.querySelector('#theme-button');
const sendButton = document.querySelector('#send-button');
const formMessage = document.querySelector('#form-message');
const formFields = document.querySelectorAll('#contact-form input, #contact-form select, #contact-form textarea');

let totalLikes = 0;
let isDark = false;

function onLike(event) {
  const button = event.currentTarget;
  button.textContent = 'Liked';
  button.classList.add('liked');
  button.removeEventListener('click', onLike);
  totalLikes = totalLikes + 1;
  likeCount.textContent = 'Total likes: ' + totalLikes;
}

function createCard(robot) {
  const card = document.createElement('div');
  card.classList.add('card');

  const image = document.createElement('img');
  image.src = robot.image;
  image.alt = robot.name;

  const title = document.createElement('h3');
  title.textContent = robot.name;

  const tag = document.createElement('span');
  tag.classList.add('tag');
  tag.textContent = robot.category;

  const text = document.createElement('p');
  text.textContent = robot.description;

  const likeButton = document.createElement('button');
  likeButton.classList.add('like-button');
  likeButton.textContent = 'Like';
  likeButton.addEventListener('click', onLike);

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(tag);
  card.appendChild(text);
  card.appendChild(likeButton);

  return card;
}

function showRobots(category) {
  robotList.innerHTML = '';
  let count = 0;

  for (let robot of robots) {
    if (category === 'All' || robot.category === category) {
      robotList.appendChild(createCard(robot));
      count = count + 1;
    }
  }

  robotCount.textContent = 'Showing ' + count + ' robots';
}

function onFilterClick(event) {
  const clicked = event.currentTarget;

  for (let button of filterButtons) {
    button.classList.remove('active');
  }

  clicked.classList.add('active');
  showRobots(clicked.textContent);
}

function toggleTheme() {
  const body = document.querySelector('body');

  if (isDark) {
    body.classList.remove('dark');
    themeButton.textContent = 'Dark Mode';
    isDark = false;
  } else {
    body.classList.add('dark');
    themeButton.textContent = 'Light Mode';
    isDark = true;
  }
}

function onFocus(event) {
  event.currentTarget.classList.add('focused');
}

function onBlur(event) {
  event.currentTarget.classList.remove('focused');
}

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.classList.remove('error');
  formMessage.classList.remove('success');
  formMessage.classList.add(type);
}

function onSend() {
  const name = document.querySelector('#name');
  const email = document.querySelector('#email');
  const message = document.querySelector('#message');

  if (name.value === '' || email.value === '' || message.value === '') {
    showMessage('Please fill in all fields.', 'error');
  } else if (!email.value.includes('@')) {
    showMessage('Please enter a valid email address.', 'error');
  } else {
    showMessage('Thank you, ' + name.value + '! Your message was sent.', 'success');
    name.value = '';
    email.value = '';
    message.value = '';
  }
}

for (let button of filterButtons) {
  button.addEventListener('click', onFilterClick);
}

for (let field of formFields) {
  field.addEventListener('focus', onFocus);
  field.addEventListener('blur', onBlur);
}

themeButton.onclick = toggleTheme;
sendButton.addEventListener('click', onSend);

showRobots('All');
likeCount.textContent = 'Total likes: ' + totalLikes;
