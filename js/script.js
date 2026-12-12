// 1. Robot data: an array of objects (one object for each robot)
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

// 2. Select the HTML elements we need (DOM selectors)
const robotList = document.getElementById('robot-list');
const robotCount = document.querySelector('#robot-count');
const likeCount = document.querySelector('#like-count');
const filterButtons = document.querySelectorAll('.filter-button');
const themeButton = document.querySelector('#theme-button');
const contactForm = document.getElementById('contact-form');
const formMessage = document.querySelector('#form-message');
const formFields = document.querySelectorAll('#contact-form input, #contact-form select, #contact-form textarea');

// 3. Variables that change while the page is open
let totalLikes = 0;
let isDark = false;
let likedRobots = [];

// 4. Functions

// Runs when a Like button is clicked: like or unlike (toggle)
function onLike(event) {
  const button = event.currentTarget;
  const name = button.dataset.name;

  if (likedRobots.includes(name)) {
    // Already liked: remove the like
    const index = likedRobots.indexOf(name);
    likedRobots.splice(index, 1);
    button.textContent = 'Like';
    button.classList.remove('liked');
  } else {
    // Not liked yet: add the like
    likedRobots.push(name);
    button.textContent = 'Liked';
    button.classList.add('liked');
  }

  totalLikes = likedRobots.length;
  likeCount.textContent = 'Total likes: ' + totalLikes;
}

// Builds one robot card and returns it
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
  likeButton.type = 'button';
  likeButton.classList.add('like-button');
  likeButton.dataset.name = robot.name;

  // Show the right state: keep a robot liked after the filter changes
  if (likedRobots.includes(robot.name)) {
    likeButton.textContent = 'Liked';
    likeButton.classList.add('liked');
  } else {
    likeButton.textContent = 'Like';
  }
  likeButton.addEventListener('click', onLike);

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(tag);
  card.appendChild(text);
  card.appendChild(likeButton);

  return card;
}

// Shows only the robots of the chosen category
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

// Runs when a filter button is clicked
function onFilterClick(event) {
  const clicked = event.currentTarget;

  for (let button of filterButtons) {
    button.classList.remove('active');
  }

  clicked.classList.add('active');
  showRobots(clicked.textContent);
}

// Switches between light mode and dark mode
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

// Highlights a form field while the user is typing in it
function onFocus(event) {
  event.currentTarget.classList.add('focused');
}

function onBlur(event) {
  event.currentTarget.classList.remove('focused');
}

// Shows a red (error) or green (success) message under the form
function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.classList.remove('error');
  formMessage.classList.remove('success');
  formMessage.classList.add(type);
}

// Checks the contact form when it is submitted (Send Message button or Enter key)
function onSend(event) {
  event.preventDefault();   // stop the page from reloading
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

// 5. Connect the events to the functions (event listeners and handlers)
for (let button of filterButtons) {
  button.addEventListener('click', onFilterClick);
}

for (let field of formFields) {
  field.addEventListener('focus', onFocus);
  field.addEventListener('blur', onBlur);
}

themeButton.onclick = toggleTheme;
contactForm.addEventListener('submit', onSend);

// 6. Start: show all robots when the page opens
showRobots('All');
likeCount.textContent = 'Total likes: ' + totalLikes;
